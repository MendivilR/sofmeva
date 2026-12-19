import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/supabase/types";

const url = process.env.SUPABASE_TEST_URL;
const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const db = url && key ? createClient<Database>(url, key) : null;
const slug = "e2e-admin-" + randomUUID();
const name = "E2E " + randomUUID();
let original: { id: string; value: string } | undefined;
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
});

test.afterAll(async () => {
  if (!db) return;
  try {
    await db.from("messages").delete().eq("name", name).throwOnError();
  } finally {
    try {
      if (original) await db.from("stats").update({ value: original.value }).eq("id", original.id).throwOnError();
    } finally {
      if (userId) {
        const { error } = await db.auth.admin.deleteUser(userId);
        if (error) throw error;
      }
    }
  }
});

async function login(page: Page) {
  await page.goto("/admin/login");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill(password);
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard", level: 1 })).toBeVisible();
}

test("opening a new inquiry marks it read", async ({ page }) => {
  if (!db) return;
  const client = db;
  const { data } = await client.from("messages").insert({
    name, email: "e2e@example.com", inquiry_type: "project", status: "new",
    message: "I would like to discuss a new project.",
  }).select("id").single().throwOnError();
  await login(page);
  await page.goto("/admin/messages?status=new");
  await page.getByRole("link", { name }).click();
  await expect.poll(async () => {
    const result = await client.from("messages").select("status").eq("id", data.id).single().throwOnError();
    return result.data.status;
  }).toBe("read");
});

test("saving a published stat updates the home page", async ({ page }) => {
  if (!db) return;
  const { data } = await db.from("stats").select("id,value").eq("published", true)
    .order("sort_order").order("id").limit(1).single().throwOnError();
  original = data;
  await login(page);
  await page.goto("/admin/stats");
  const form = page.locator('form[data-id="' + data.id + '"]');
  await form.getByLabel("Value", { exact: true }).fill("Edited stat");
  await form.getByRole("button", { name: "Save", exact: true }).click();
  await expect(page.getByRole("status").filter({ hasText: "Saved" })).toBeVisible();
  await page.goto("/");
  await expect(page.getByText("Edited stat", { exact: true }).first()).toBeVisible();
});
