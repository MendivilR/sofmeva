import { expect, test } from "@playwright/test";

test("/ is English with lang=en", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("the scroll");
});

test("/es is Spanish with lang=es", async ({ page }) => {
  await page.goto("/es");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("el scroll");
});

test("language switcher keeps the current page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page).toHaveURL(/\/$/);
});

test("language switcher keeps the query string", async ({ page }) => {
  await page.goto("/?ref=test");
  await page.getByRole("button", { name: "Español" }).click();
  await expect(page).toHaveURL(/\/es\?ref=test$/);
});
