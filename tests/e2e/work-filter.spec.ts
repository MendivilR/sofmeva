import { randomUUID } from "node:crypto";
import { expect, test } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/supabase/types";
import en from "../../messages/en.json";

const url = process.env.SUPABASE_TEST_URL;
const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const db = url && key ? createClient<Database>(url, key) : null;
const photo = `e2e-photo-${randomUUID()}`;
const design = `e2e-design-${randomUUID()}`;

test.skip(!db, "Work filter requires SUPABASE_TEST_URL and SUPABASE_TEST_SERVICE_ROLE_KEY.");
test.use({ javaScriptEnabled: false });

test.beforeAll(async () => {
  if (!db) return;
  const { data: categories } = await db
    .from("categories")
    .select("id, slug")
    .in("slug", ["photography", "graphic-design"])
    .throwOnError();

  const photography = categories.find((row) => row.slug === "photography");
  const graphics = categories.find((row) => row.slug === "graphic-design");
  if (!photography || !graphics) throw new Error("Missing seeded work categories");

  const fields = {
    published: true,
    summary_en: "Work filter fixture",
    cover_image_path: "/placeholders/hero-poster.jpg",
  };
  await db.from("projects").insert([
    { ...fields, slug: photo, title_en: photo, category_id: photography.id },
    { ...fields, slug: design, title_en: design, category_id: graphics.id },
  ]).throwOnError();
});

test.afterAll(async () => {
  if (db) await db.from("projects").delete().in("slug", [photo, design]).throwOnError();
});

test("filters work by photography without JavaScript", async ({ page }) => {
  await page.goto("/work");
  const main = page.getByRole("main");
  const filter = main.getByRole("navigation", { name: en.work.filterLabel });
  const chip = filter.getByRole("link", { name: "Photography", exact: true });
  const cards = main.locator("article[data-card]");

  await expect(cards.getByText(photo)).toBeVisible();
  await expect(cards.getByText(design)).toBeVisible();
  await chip.click();
  await expect(page).toHaveURL(/\/work\?category=photography$/);
  await expect(chip).toHaveAttribute("aria-current", "page");
  await expect(filter.locator("[aria-current]")).toHaveCount(1);
  await expect(cards.getByText(photo)).toBeVisible();
  await expect(cards.getByText(design)).toHaveCount(0);
  await expect(cards.filter({ hasNotText: "Photography" })).toHaveCount(0);

  const response = await page.goto(`/work?category=e2e-missing-${randomUUID()}`);
  expect(response?.status()).toBe(200);
  await expect(main.getByText(en.work.empty)).toBeVisible();
  await expect(cards).toHaveCount(0);
});
