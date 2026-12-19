"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import messages from "@/messages/en.json";
import { slug, required, type Result } from "@/lib/admin/project";
import { collections, folders, type Collection } from "@/lib/admin/content";
import { run, nextOrder, type DB } from "@/lib/admin/run";

const id = z.guid();
const optional = z.string().trim().transform(s => s || null);
const flag = z.literal("on").optional().transform(s => s === "on");
const published = z.enum(["on", "off"]).optional().transform(value => value === "on");
const placeholder = { published, is_placeholder: flag };
const caption = { caption_en: optional, caption_es: optional };
const lines = z.string().transform(s => s.split("\n").map(line => line.trim()).filter(Boolean));
const url = z.string().trim().pipe(z.union([z.literal(""), z.url({ protocol: /^https$/ })])).transform(s => s || null);

function file(folder: string, extension = /\.(jpg|jpeg|png|svg|avif|webp)$/i) {
  return required.refine(path => {
    const local = path.startsWith("/placeholders/");
    const name = path.slice(folder.length + 1);
    return extension.test(path) && !path.includes("..") &&
      (local || (path.startsWith(folder + "/") && /^[\w.-]+$/.test(name)));
  }, "Choose a valid file.");
}
const nullable = (schema: z.ZodType<string>) => z.union([z.literal("").transform(() => null), schema]);
const video = (folder: string) => file(folder, /\.mp4$/i);
const schemas = {
  services: z.object({
    slug, published, title_en: required, title_es: optional, description_en: required, description_es: optional,
    deliverables_en: lines, deliverables_es: lines,
    preview_video_path: nullable(video(folders.services)), preview_poster_path: nullable(file(folders.services)),
  }),
  stats: z.object({ value: required, label_en: required, label_es: optional, published }),
  categories: z.object({ slug, name_en: required, name_es: optional }),
  testimonials: z.object({
    ...placeholder, quote_en: required, quote_es: optional, author_name: required,
    author_role: optional, company: optional, avatar_path: nullable(file(folders.testimonials)),
  }),
  brand_logos: z.object({ ...placeholder, name: required, url, logo_path: file(folders.brand_logos, /\.(png|svg)$/i) }),
  about_photos: z.object({ ...placeholder, ...caption, image_path: file(folders.about_photos), alt_en: required, alt_es: required }),
  reels: z.object({
    ...placeholder, ...caption, video_path: video(folders.reels), poster_path: file(folders.reels),
    platform: z.enum(["tiktok", "instagram", "youtube"]), views: optional, post_url: url, in_hero: flag,
  }),
};

async function removeFiles(db: DB, old: object, current: object = {}) {
  const paths = Object.entries(old).flatMap(([key, path]) =>
    key.endsWith("_path") && typeof path === "string" && path && !path.startsWith("/") &&
    !Object.values(current).includes(path) ? [path] : []);
  if (paths.length) {
    try {
      await db.storage.from("media").remove(paths);
    } catch {
      // Storage cleanup is best effort after the database write.
    }
  }
}

const content = z.discriminatedUnion("table", [
  z.object({ table: z.literal("services"), id: id.nullable(), fields: schemas.services }),
  z.object({ table: z.literal("stats"), id: id.nullable(), fields: schemas.stats }),
  z.object({ table: z.literal("testimonials"), id: id.nullable(), fields: schemas.testimonials }),
  z.object({ table: z.literal("brand_logos"), id: id.nullable(), fields: schemas.brand_logos }),
  z.object({ table: z.literal("categories"), id: id.nullable(), fields: schemas.categories }),
  z.object({ table: z.literal("reels"), id: id.nullable(), fields: schemas.reels }),
  z.object({ table: z.literal("about_photos"), id: id.nullable(), fields: schemas.about_photos }),
]);

// Keep the table name and the corresponding generated Insert/Update types paired.
function writeContent(db: DB, value: z.infer<typeof content>, sort_order: number) {
  const { id } = value;
  switch (value.table) {
    case "services":
      return (id ? db.from("services").update(value.fields).eq("id", id)
        : db.from("services").insert({ ...value.fields, sort_order })).select("id").single();
    case "stats":
      return (id ? db.from("stats").update(value.fields).eq("id", id)
        : db.from("stats").insert({ ...value.fields, sort_order })).select("id").single();
    case "testimonials":
      return (id ? db.from("testimonials").update(value.fields).eq("id", id)
        : db.from("testimonials").insert({ ...value.fields, sort_order })).select("id").single();
    case "brand_logos":
      return (id ? db.from("brand_logos").update(value.fields).eq("id", id)
        : db.from("brand_logos").insert({ ...value.fields, sort_order })).select("id").single();
    case "categories":
      return (id ? db.from("categories").update(value.fields).eq("id", id)
        : db.from("categories").insert({ ...value.fields, sort_order })).select("id").single();
    case "reels":
      return (id ? db.from("reels").update(value.fields).eq("id", id)
        : db.from("reels").insert({ ...value.fields, sort_order })).select("id").single();
    case "about_photos":
      return (id ? db.from("about_photos").update(value.fields).eq("id", id)
        : db.from("about_photos").insert({ ...value.fields, sort_order })).select("id").single();
  }
}

export async function saveContent(table: Collection, rowId: string | null, input: unknown) {
  const fields = rowId === null && table !== "categories" && input && typeof input === "object"
    ? { published: "on", ...input } : input;
  return run(content, { table, id: rowId, fields }, async (db, value): Promise<Result | void> => {
    const { id, table: collection, fields } = value;
    if (value.table === "reels" && value.fields.in_hero) {
      const query = db.from("reels").select("id", { count: "exact", head: true }).eq("in_hero", true);
      if (id) query.neq("id", id);
      const { count } = await query.throwOnError();
      if ((count ?? 0) >= 3) return { ok: false, fieldErrors: { in_hero: "Only 3 reels can be in the hero." } };
    }
    const old = id ? (await db.from(collection).select("*").eq("id", id).single().throwOnError()).data : null;
    const order = old ? old.sort_order : await nextOrder(db, undefined, collection);
    const { error } = await writeContent(db, value, order);
    if (error?.code === "23505") return { ok: false, fieldErrors: { slug: "This slug is already used." } };
    if (error) throw error;
    if (old) await removeFiles(db, old, fields);
  });
}

export async function deleteContent(table: Collection, rowId: string) {
  return run(z.object({ table: z.enum(collections), id }), { table, id: rowId }, async (db, value) => {
    const { data } = await db.from(value.table).delete().eq("id", value.id).select("*").single().throwOnError();
    await removeFiles(db, data);
  });
}

export async function reorderContent(table: Collection, ids: string[]) {
  return run(z.object({ table: z.enum(collections), ids: z.array(id).refine(a => new Set(a).size === a.length) }),
    { table, ids }, async (db, value) => {
      for (const [sort_order, key] of value.ids.entries()) {
        await db.from(value.table).update({ sort_order }).eq("id", key).throwOnError();
      }
    });
}

const settings = z.object({
  contact_email: required.pipe(z.email()), whatsapp_number: z.string().trim().regex(/^\d*$/, "Use digits only.").pipe(optional),
  sms_number: optional.refine(value => value === null || /^\+[1-9]\d{7,14}$/.test(value), messages.admin.sms),
  cal_link: z.string().trim().transform(s => s.replace(/^https:\/\/cal\.com\//i, "") || null),
  instagram_url: url, tiktok_url: url, youtube_url: url, linkedin_url: url,
  available_for_work: flag, available_for_projects: flag, resume_path: nullable(file("site", /\.pdf$/i)),
  hero_video_path: nullable(video("site")), hero_poster_path: nullable(file("site")),
  about_photo_path: nullable(file("site")), intro_video_path: nullable(video("site")), intro_poster_path: nullable(file("site")),
});

export async function saveSettings(input: unknown) {
  return run(settings, input, async (db, fields) => {
    const { data } = await db.from("site_settings").select("*").eq("id", 1).single().throwOnError();
    await db.from("site_settings").update(fields).eq("id", 1).select("id").single().throwOnError();
    await removeFiles(db, data, fields);
  });
}

export async function changeMessage(rowId: string, action: "read" | "replied" | "archived" | "delete") {
  return run(z.object({ id, action: z.enum(["read", "replied", "archived", "delete"]) }),
    { id: rowId, action }, async (db, value) => {
      if (value.action === "delete") {
        await db.from("messages").delete().eq("id", value.id).throwOnError();
      } else {
        const query = db.from("messages").update({ status: value.action }).eq("id", value.id);
        if (value.action === "read") query.eq("status", "new");
        await query.throwOnError();
      }
      revalidatePath("/admin", "layout");
    });
}
