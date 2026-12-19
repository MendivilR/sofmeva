import { describe, expect, it } from "vitest";
import { parseEmbed } from "@/lib/embed";

describe("parseEmbed", () => {
  it.each([
    "https://www.youtube.com/watch?v=AbC_123-xyz&t=3",
    "https://youtu.be/AbC_123-xyz?si=test",
    "https://youtube.com/shorts/AbC_123-xyz",
  ])("parses %s", (url) => {
    expect(parseEmbed(url)).toEqual({
      provider: "youtube",
      id: "AbC_123-xyz",
      src: "https://www.youtube-nocookie.com/embed/AbC_123-xyz",
    });
  });

  it("parses TikTok without losing numeric precision", () => {
    expect(parseEmbed("https://www.tiktok.com/@x/video/7351234567890123456")).toEqual({
      provider: "tiktok",
      id: "7351234567890123456",
      src: "https://www.tiktok.com/player/v1/7351234567890123456",
    });
  });

  it.each(["invalid", "https://youtube.com.example.org/watch?v=AbC_123-xyz"])("rejects %s", (url) => {
    expect(parseEmbed(url)).toBeNull();
  });
});
