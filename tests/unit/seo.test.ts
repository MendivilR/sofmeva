import { afterEach, beforeEach, expect, it, vi } from "vitest";
import robots from "@/app/robots";
import sitemap from "@/app/sitemap";
import { getProjects } from "@/lib/queries";
import { alternates } from "@/lib/seo";

vi.mock("@/lib/fonts", () => ({ fontVariables: "" }));
vi.mock("@/lib/queries", () => ({
  getProjects: vi.fn(async () => [
    { slug: "one", published: true, updated_at: "2026-01-01T00:00:00Z" },
    { slug: "two", published: true, updated_at: "2026-02-01T00:00:00Z" },
  ]),
}));

const base = "https://portfolio.example";
const pages = ["/", "/es", "/work", "/es/work"];

beforeEach(() => {
  vi.stubEnv("NEXT_PUBLIC_SITE_URL", base + "/");
});

afterEach(() => {
  vi.unstubAllEnvs();
});

it("includes the default Open Graph image in the layout metadata", async () => {
  const { metadata } = await import("@/app/[locale]/layout");
  expect(metadata.openGraph?.images).toContainEqual(
    expect.objectContaining({ url: "/opengraph-image" }),
  );
});

it("lists Home, Work and published projects in both languages", async () => {
  const entries = await sitemap();
  const paths = [...pages, "/work/one", "/es/work/one", "/work/two", "/es/work/two"];
  expect(entries.map(({ url }) => url).sort()).toEqual(paths.map((path) => base + path).sort());
  expect(entries.find(({ url }) => url === base + "/work/one")).toMatchObject({
    lastModified: "2026-01-01T00:00:00Z",
    alternates: { languages: { en: base + "/work/one", es: base + "/es/work/one" } },
  });
});

it("keeps both translations of Home and Work when projects are unavailable", async () => {
  vi.mocked(getProjects).mockRejectedValueOnce(new Error("offline"));
  const entries = await sitemap();
  expect(entries.map(({ url }) => url).sort()).toEqual(pages.map((path) => base + path).sort());
});

it("disallows admin and points crawlers to the sitemap", () => {
  expect(robots()).toEqual({
    rules: { userAgent: "*", allow: "/", disallow: "/admin" },
    sitemap: base + "/sitemap.xml",
  });
});

it("uses the Spanish canonical and English default for Spanish Work", () => {
  expect(alternates("es", "/work")).toEqual({
    canonical: base + "/es/work",
    languages: { en: base + "/work", es: base + "/es/work", "x-default": base + "/work" },
  });
});
