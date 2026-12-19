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
