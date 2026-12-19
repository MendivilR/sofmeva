import { z } from "zod";

export const platforms = ["tiktok", "youtube", "instagram", "print", "web"] as const;
export const aspects = ["9:16", "4:5", "1:1", "16:9"] as const;
export const required = z.string().trim().min(1, "Required.");
export const metric = z.object({ value: required, label_en: required, label_es: z.string().trim() });
export const failure = "Couldn't save. Try again.";
export type Result = { ok: true; id?: string } | { ok: false; fieldErrors?: Record<string, string>; message?: string };

export function slugify(title: string) {
  return title.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export { parseEmbed } from "@/lib/embed";

export const slug = required.regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Use lowercase letters, digits and hyphens.");

export function ownsPath(id: string, path: string) {
  const prefix = "projects/" + id + "/";
  return path.startsWith(prefix) && path.slice(prefix.length).split("/").every(part =>
    !!part && part !== "." && part !== ".." && !/[\\%?#]/.test(part));
}

export function hasRealCover(path: string) {
  return !!path.trim() && !path.trim().startsWith("/placeholders/");
}

export function validAlt(kind: string, en: string | null, es: string | null) {
  return kind === "embed" || !!(en?.trim() && es?.trim());
}
