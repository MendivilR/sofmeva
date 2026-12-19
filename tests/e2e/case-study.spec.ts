import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/supabase/types";
import en from "../../messages/en.json";

test("an unknown project returns 404", async ({ page }) => {
  const response = await page.goto(`/work/e2e-missing-${randomUUID()}`);
  expect(response?.status()).toBe(404);
});

test.describe("case gallery", () => {
  const url = process.env.SUPABASE_TEST_URL;
  const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
  const db = url && key ? createClient<Database>(url, key) : null;
  const slug = `e2e-case-${randomUUID()}`;
  const draftSlug = `e2e-draft-${randomUUID()}`;

  test.beforeAll(async () => {
    if (!db) return;
    const { data } = await db.from("projects").insert({
      slug,
      title_en: slug,
      summary_en: slug,
      published: true,
      cover_image_path: "/placeholders/hero-poster.jpg",
    }).select("id").single().throwOnError();

    await db.from("projects").insert({
      slug: draftSlug,
      title_en: draftSlug,
      summary_en: draftSlug,
      published: false,
      cover_image_path: "/placeholders/hero-poster.jpg",
    }).throwOnError();

    await db.from("project_media").insert({
      project_id: data.id,
      kind: "image",
      storage_path: "/placeholders/about-1.jpg",
    }).throwOnError();
  });

  test.afterAll(async () => {
    if (db) await db.from("projects").delete().in("slug", [slug, draftSlug]).throwOnError();
  });

  test("an unpublished project returns 404", async ({ page }) => {
    test.skip(!db, "Requires SUPABASE_TEST_URL and SUPABASE_TEST_SERVICE_ROLE_KEY.");
    expect((await page.goto(`/work/${draftSlug}`))?.status()).toBe(404);
  });

  test("Escape closes the lightbox and restores thumbnail focus", async ({ page }) => {
    test.skip(!db, "Requires SUPABASE_TEST_URL and SUPABASE_TEST_SERVICE_ROLE_KEY.");
    await page.goto(`/work/${slug}`);
    const thumbnail = page.getByRole("button", { name: `${en.case.openImage} — ${slug}` });
    const dialog = page.getByRole("dialog", { name: slug });
    await thumbnail.click();
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveJSProperty("open", true);
    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(thumbnail).toBeFocused();
  });
});
