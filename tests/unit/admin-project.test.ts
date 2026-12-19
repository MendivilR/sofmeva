import { describe, expect, it } from "vitest";
import { metric, slugify, hasRealCover, ownsPath, parseEmbed, slug, validAlt } from "@/lib/admin/project";

describe("slugify", () => {
  it.each([
    ["Glow Campaña 2024!", "glow-campana-2024"],
    ["  --Hola__Mundo--  ", "hola-mundo"],
    ["¡¡!!", ""],
  ])("converts %j to %j", (title, expected) => {
    expect(slugify(title)).toBe(expected);
  });
});

describe("metric", () => {
  it.each([
    { input: { value: "7M+", label_en: "Views", label_es: "" }, valid: true },
    { input: { value: "", label_en: "Views", label_es: "" }, valid: false },
    { input: { value: "1M", label_en: " ", label_es: "x" }, valid: false },
  ])("validates $input as $valid", ({ input, valid }) => {
    expect(metric.safeParse(input).success).toBe(valid);
  });
});

it("slugs use lowercase alphanumeric segments", () => {
  expect(slug.safeParse("campaign-2026").success).toBe(true);
  for (const value of ["", "Hello", "a--b", "a-", "-a", "a b"]) {
    expect(slug.safeParse(value).success).toBe(false);
  }
});

it("embeds accept supported video links only", () => {
  expect(parseEmbed("https://youtu.be/a-b")?.id).toBe("a-b");
  expect(parseEmbed("https://www.tiktok.com/@abc/video/123")?.provider).toBe("tiktok");
  expect(parseEmbed("https://youtube.com.example/watch?v=123")).toBeNull();
  expect(parseEmbed("invalid")).toBeNull();
});

it("media must belong to the exact project folder", () => {
  expect(ownsPath("a", "projects/a/file.jpg")).toBe(true);
  for (const path of ["projects/ab/file.jpg", "projects/a/", "projects/a/../b/file.jpg", "/placeholders/a.jpg"]) {
    expect(ownsPath("a", path)).toBe(false);
  }
});

it("publishing requires a non-placeholder cover", () => {
  expect(hasRealCover("projects/a/cover.jpg")).toBe(true);
  expect(hasRealCover("/placeholders/hero-poster.jpg")).toBe(false);
  expect(hasRealCover(" ")).toBe(false);
});

it("uploads require both alt texts while embeds allow neither", () => {
  expect(validAlt("image", "Photo", "Foto")).toBe(true);
  expect(validAlt("embed", null, null)).toBe(true);
  expect(validAlt("image", " ", "Foto")).toBe(false);
  expect(validAlt("video", "Clip", null)).toBe(false);
});
