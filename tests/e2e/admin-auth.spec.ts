import { randomUUID } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "../../lib/supabase/types";

test("anonymous visitors reach the noindex login page", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByLabel("Email")).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
});

const url = process.env.SUPABASE_TEST_URL;
const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const db = url && key ? createClient<Database>(url, key) : null;

function withAccount(role: "admin" | "nonadmin", verify: (page: Page) => Promise<void>) {
  test.describe(role, () => {
    const email = `e2e-${role}-${randomUUID()}@example.com`;
    const password = randomUUID();
    let userId: string | undefined;

    test.beforeAll(async () => {
      if (!db) return;
      const { data, error } = await db.auth.admin.createUser({
        email,
        password,
        email_confirm: true,
      });
      if (error) throw error;
      userId = data.user.id;
      if (role === "admin") {
        await db.from("admins").insert({ user_id: userId }).throwOnError();
      }
    });

    test.afterAll(async () => {
      if (!db || !userId) return;
      const { error } = await db.auth.admin.deleteUser(userId);
      if (error) throw error;
    });

    test("login and session cleanup", async ({ page }) => {
      test.skip(!db, "Requires SUPABASE_TEST_URL and SUPABASE_TEST_SERVICE_ROLE_KEY.");
      await page.goto("/admin/login");
      await page.getByLabel("Email").fill(email);
      await page.getByLabel("Password").fill(password);
      await page.getByRole("button", { name: "Log in" }).click();
      await verify(page);
      await page.goto("/admin");
      await expect(page).toHaveURL(/\/admin\/login$/);
    });
  });
}

withAccount("nonadmin", async (page) => {
  await expect(page.getByRole("heading", { name: "Not authorized", level: 1 })).toBeVisible();
});

withAccount("admin", async (page) => {
  await expect(page.getByRole("heading", { name: "Dashboard", level: 1 })).toBeVisible();
  const nav = page.getByRole("navigation", { name: "Admin" });
  await expect(nav).toBeVisible();
  await expect(nav.getByRole("link", { name: "Dashboard" })).toHaveAttribute("aria-current", "page");
  await page.getByRole("button", { name: "Log out" }).click();
  await expect(page).toHaveURL(/\/admin\/login$/);
});
