import { describe, expect, it } from "vitest";
import { pick } from "@/lib/localize";

describe("pick (i18n localize)", () => {
  const row = { title_en: "Glow campaign", title_es: "Campaña Glow", summary_en: "Short", summary_es: "" };

  it("returns the requested locale", () => {
    expect(pick(row, "title", "es")).toBe("Campaña Glow");
    expect(pick(row, "title", "en")).toBe("Glow campaign");
  });

  it("falls back to English when the Spanish value is empty or missing", () => {
    expect(pick(row, "summary", "es")).toBe("Short");
    expect(pick({ title_en: "Only EN", title_es: null }, "title", "es")).toBe("Only EN");
  });

  it("returns an empty string when both are missing", () => {
    expect(pick({ title_en: null }, "title", "es")).toBe("");
  });
});
