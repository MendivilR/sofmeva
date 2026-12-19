import { expect, test } from "@playwright/test";

test.describe("mobile layout", () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true });

  test("the Book a call bar appears after scrolling past the hero", async ({ page }) => {
    await page.goto("/");
    const bar = page.getByTestId("mobile-cta-bar");
    await expect(bar).toHaveAttribute("aria-hidden", "true");

    await page.evaluate(() => {
      const hero = document.getElementById("hero")!;
      window.scrollTo(0, hero.offsetTop + hero.offsetHeight + 10);
    });

    await expect(bar).not.toHaveAttribute("aria-hidden", "true");
    await expect(bar.getByRole("button", { name: "Book a call" }).or(bar.getByRole("link", { name: "Book a call" }))).toBeVisible();
  });

  test("the menu button opens the navigation", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: "Open menu" }).click();
    await expect(page.getByRole("link", { name: "Services" }).last()).toBeVisible();
  });
});

test("Tab from the top focuses Skip to content first", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeVisible();
});

test("unknown pages show the localized 404", async ({ page }) => {
  const response = await page.goto("/es/esta-no-existe");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Esta página se salió del guion.");
  await expect(page.locator("html")).toHaveAttribute("lang", "es");
});
