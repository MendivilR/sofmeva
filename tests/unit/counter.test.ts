import { afterEach, describe, expect, it, vi } from "vitest";
import { formatStatValue, parseStatValue } from "@/lib/counter";
import { mediaUrl } from "@/lib/media";

describe("parseStatValue (Counter)", () => {
  it("parses suffixes and decimals", () => {
    expect(parseStatValue("7M+")).toEqual({ prefix: "", number: 7, decimals: 0, suffix: "M+" });
    expect(parseStatValue("1.1M+")).toEqual({ prefix: "", number: 1.1, decimals: 1, suffix: "M+" });
    expect(parseStatValue("5")).toEqual({ prefix: "", number: 5, decimals: 0, suffix: "" });
  });

  it("returns null for non-numeric values", () => {
    expect(parseStatValue("many")).toBeNull();
  });

  it("formats intermediate values", () => {
    expect(formatStatValue({ prefix: "", decimals: 1, suffix: "M+" }, 0.54)).toBe("0.5M+");
  });
});

describe("mediaUrl", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("keeps local placeholder paths and falls back when empty", () => {
    expect(mediaUrl("/placeholders/a.jpg")).toBe("/placeholders/a.jpg");
    expect(mediaUrl(null, "/fallback.jpg")).toBe("/fallback.jpg");
  });

  it("builds public Storage URLs", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://abc.supabase.co");
    expect(mediaUrl("site/hero poster.jpg")).toBe(
      "https://abc.supabase.co/storage/v1/object/public/media/site/hero%20poster.jpg",
    );
  });
});
