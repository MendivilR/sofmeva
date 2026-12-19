"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/access";
import { aspects, platforms, slugify, required, metric, failure, type Result } from "@/lib/admin/project";
import { parseEmbed } from "@/lib/embed";
import { PLACEHOLDERS } from "@/lib/media";

type DB = Awaited<ReturnType<typeof createSupabaseServerClient>>;
const uuid = z.guid();
const idsSchema = z.array(uuid).refine(ids => new Set(ids).size === ids.length);
const optional = z.string().trim().transform(value => value || null);
const draft = z.object({ title_en: required, summary_en: required });
const slugError = { ok: false, fieldErrors: { slug: "This slug is already used." } } as const;

async function run<T>(schema: z.ZodType<T>, input: unknown,
  write: (db: DB, value: T) => Promise<Result | void>): Promise<Result> {
  const db = await createSupabaseServerClient();
  await requireAdmin(db);
  const parsed = schema.safeParse(input);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) fieldErrors[issue.path.join(".")] ??= issue.message;
    return { ok: false, fieldErrors };
  }
  try {
    const result = await write(db, parsed.data);
    if (result && !result.ok) return result;
    revalidatePath("/", "layout");
    return result ?? { ok: true };
  } catch {
    return { ok: false, message: failure };
  }
}

async function nextOrder(db: DB, projectId?: string) {
  const query = projectId
    ? db.from("project_media").select("sort_order").eq("project_id", projectId)
    : db.from("projects").select("sort_order");
  const { data } = await query.order("sort_order", { ascending: false }).limit(1).throwOnError();
  return (data[0]?.sort_order ?? -1) + 1;
}

export async function createProject(input: unknown) {
  return run(draft, input, async (db, row) => {
    const slug = slugify(row.title_en);
    if (!slug) return { ok: false, fieldErrors: { title_en: "Include a letter or number." } };
    const { data, error } = await db.from("projects").insert({
      ...row, slug, published: false, cover_image_path: PLACEHOLDERS.heroPoster, sort_order: await nextOrder(db)
    }).select("id").single();
    if (error?.code === "23505") return slugError;
    if (error) throw error;
    return { ok: true, id: data.id };
  });
}

const project = draft.extend({
  id: uuid, slug: required.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, digits and hyphens."),
  title_es: optional, summary_es: optional, role_en: optional, role_es: optional,
  challenge_en: optional, challenge_es: optional, approach_en: optional, approach_es: optional,
  results_en: optional, results_es: optional, seo_description_en: optional, seo_description_es: optional,
  client: optional, category_id: z.union([uuid, z.literal("").transform(() => null)]),
  year: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(1).max(9999)]),
  platforms: z.array(z.enum(platforms)), tools: z.string().transform(s => s.split(",").map(t => t.trim()).filter(Boolean)),
  metrics: z.array(metric), cover_image_path: required, cover_video_path: optional,
  cover_aspect: z.enum(aspects), featured: z.boolean(), published: z.boolean()
});

export async function updateProject(input: unknown) {
  return run(project, input, async (db, { id, ...row }) => {
    if (row.published && row.cover_image_path.startsWith("/placeholders/"))
      return { ok: false, fieldErrors: { cover_image_path: "Upload a cover image before publishing." } };
    const { error } = await db.from("projects").update(row).eq("id", id).select("id").single();
    if (error?.code === "23505") return slugError;
    if (error) throw error;
  });
}

async function clean(db: DB, id: string) {
  const bucket = db.storage.from("media");
  const prefix = "projects/" + id;
  try {
    for (; ;) {
      const { data, error } = await bucket.list(prefix, { limit: 100 });
      if (error || !data.length) break;
      const removed = await bucket.remove(data.map(file => prefix + "/" + file.name));
      if (removed.error || !removed.data.length || data.length < 100) break;
    }
  } catch {
    // Storage outages must not prevent deletion of the database row.
  }
}

export async function duplicateProject(id: string) {
  return run(uuid, id, async (db, source) => {
    const { data: row } = await db.from("projects").select("*").eq("id", source).single().throwOnError();
    const { data: media } = await db.from("project_media").select("*").eq("project_id", source).throwOnError();
    const copyId = crypto.randomUUID();
    const bucket = db.storage.from("media");
    const paths = new Map<string, string>();
    async function copy(path: string) {
      if (!path.startsWith("projects/" + source + "/")) return path;
      const cached = paths.get(path);
      if (cached) return cached;
      const target = path.replace(source, copyId);
      const { error } = await bucket.copy(path, target);
      if (error) throw error;
      paths.set(path, target);
      return target;
    }
    let inserted = false;
    try {
      const now = new Date().toISOString();
      const clone = {
        ...row, id: copyId, published: false, created_at: now, updated_at: now,
        sort_order: await nextOrder(db), cover_image_path: await copy(row.cover_image_path),
        cover_video_path: row.cover_video_path && await copy(row.cover_video_path)
      };
      for (let n = 1; !inserted; n++) {
        const slug = row.slug + "-copy" + (n === 1 ? "" : "-" + n);
        const { error } = await db.from("projects").insert({ ...clone, slug });
        if (error?.code === "23505") continue;
        if (error) throw error;
        inserted = true;
      }
      const items = [];
      for (const item of media) items.push({
        ...item, id: crypto.randomUUID(), project_id: copyId,
        storage_path: item.storage_path && await copy(item.storage_path),
        poster_path: item.poster_path && await copy(item.poster_path)
      });
      if (items.length) await db.from("project_media").insert(items).throwOnError();
    } catch (error) {
      if (inserted) await db.from("projects").delete().eq("id", copyId);
      await clean(db, copyId);
      throw error;
    }
  });
}

export async function deleteProject(id: string) {
  return run(uuid, id, async (db, key) => {
    await db.from("projects").delete().eq("id", key).select("id").single().throwOnError();
    await clean(db, key);
  });
}

async function reorder(db: DB, ids: string[], projectId?: string) {
  for (const [sort_order, id] of ids.entries()) {
    const query = projectId
      ? db.from("project_media").update({ sort_order }).eq("project_id", projectId)
      : db.from("projects").update({ sort_order });
    await query.eq("id", id).select("id").single().throwOnError();
  }
}

export async function reorderProjects(ids: string[]) {
  return run(idsSchema, ids, (db, keys) => reorder(db, keys));
}

export async function reorderMedia(projectId: string, ids: string[]) {
  return run(z.object({ projectId: uuid, ids: idsSchema }), { projectId, ids },
    (db, row) => reorder(db, row.ids, row.projectId));
}

const alt = { alt_en: required, alt_es: required };
const addition = z.union([
  z.object({
    project_id: uuid, kind: z.literal("embed"), embed_url: z.string().trim().refine(
      url => !!parseEmbed(url), "Use a YouTube or TikTok URL.")
  }),
  z.object({ project_id: uuid, kind: z.enum(["image", "video"]), storage_path: required, ...alt })
]);

export async function addMedia(input: unknown) {
  return run(addition, input, async (db, row) => {
    if (row.kind !== "embed" && !row.storage_path.startsWith("projects/" + row.project_id + "/")) throw Error();
    await db.from("project_media").insert({ ...row, sort_order: await nextOrder(db, row.project_id) }).throwOnError();
  });
}

export async function updateMedia(input: unknown) {
  return run(z.object({
    id: uuid, aspect: z.union([z.enum(aspects), z.literal("").transform(() => null)]), caption_en: optional, caption_es: optional,
    alt_en: optional, alt_es: optional
  }), input, async (db, { id, ...row }) => {
    const { data } = await db.from("project_media").select("kind").eq("id", id).single().throwOnError();
    if (data.kind !== "embed" && (!row.alt_en || !row.alt_es)) {
      const fieldErrors: Record<string, string> = {};
      if (!row.alt_en) fieldErrors.alt_en = "Required.";
      if (!row.alt_es) fieldErrors.alt_es = "Required.";
      return { ok: false, fieldErrors };
    }
    await db.from("project_media").update(row).eq("id", id).throwOnError();
  });
}

export async function deleteMedia(id: string) {
  return run(uuid, id, async (db, key) => {
    await db.from("project_media").delete().eq("id", key).throwOnError();
  });
}
