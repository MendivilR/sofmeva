import { describe, expect, it } from "vitest";
import { metric, slugify } from "@/lib/admin/project";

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
