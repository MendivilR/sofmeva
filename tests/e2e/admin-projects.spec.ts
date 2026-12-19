import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/supabase/types";

const url = process.env.SUPABASE_TEST_URL;
const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const db = url && key ? createClient<Database>(url, key) : null;
const slug = "e2e-admin-" + randomUUID();
const second = "e2e-new-" + randomUUID();
const email = slug + "@example.com";
const password = randomUUID();
let userId: string | undefined;

test.skip(!db, "Requires SUPABASE_TEST_URL and SUPABASE_TEST_SERVICE_ROLE_KEY.");

test.beforeAll(async () => {
  if (!db) return;
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  userId = data.user.id;
  await db.from("admins").insert({ user_id: userId }).throwOnError();
  await db.from("projects").insert({
    slug, title_en: slug, summary_en: "Publication test",
    published: false, cover_image_path: "projects/e2e/cover.jpg",
  }).throwOnError();
});

test.afterAll(async () => {
  if (!db) return;
  try {
    await db.from("projects").delete().in("slug", [slug, second]).throwOnError();
  } finally {
    if (userId) {
      const { error } = await db.auth.admin.deleteUser(userId);
      if (error) throw error;
    }
  }
});

async function openProjects(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard", level: 1 })).toBeVisible();
  await page.goto("/admin/projects");
}

test("publishing makes the project visible on the next work page load", async ({ page }) => {
  await page.goto("/work");
  const title = page.getByRole("heading", { name: slug, exact: true });
  await expect(title).toHaveCount(0);
  await openProjects(page);
  await page.getByRole("listitem").filter({ hasText: slug }).getByRole("link", { name: "Edit" }).click();
  await page.getByRole("switch", { name: "Published" }).click();
  await page.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByText("Saved", { exact: true })).toBeVisible();
  await page.goto("/work");
  await expect(title).toBeVisible();
});

test("creating a draft opens its editor with a generated slug", async ({ page }) => {
  await openProjects(page);
  await page.getByRole("link", { name: "New project" }).click();
  await page.getByLabel("Title EN").fill(second.replace("e2e-new-", "E2E New "));
  await page.getByLabel("Summary EN").fill("New draft");
  await page.getByRole("button", { name: "Save" }).click();
  await expect(page).toHaveURL(/\/admin\/projects\/[\da-f-]{36}$/);
  await expect(page.getByLabel("Slug", { exact: true })).toHaveValue(second);
});
