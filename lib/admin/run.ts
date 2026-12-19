import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { requireAdmin } from "@/lib/admin/access";
import { failure, type Result } from "./project";
import type { Collection } from "./content";

export type DB = Awaited<ReturnType<typeof createSupabaseServerClient>>;
export async function run<T>(schema: z.ZodType<T>, input: unknown,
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

export async function nextOrder(db: DB, projectId?: string, table: "projects" | Collection = "projects") {
  const query = projectId
    ? db.from("project_media").select("sort_order").eq("project_id", projectId)
    : db.from(table).select("sort_order");
  const { data } = await query.order("sort_order", { ascending: false }).limit(1).throwOnError();
  return (data[0]?.sort_order ?? -1) + 1;
}
