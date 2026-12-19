import { expect, test } from "@playwright/test";

test("See my work has a different color from the hero background", async ({ page }) => {
  await page.goto("/");
  const hero = page.locator("#hero");
  const link = hero.getByRole("link", { name: /^see my work$/i });
  await expect(link).toBeVisible();
  const background = await hero.evaluate(element => getComputedStyle(element).backgroundColor);
  await expect(link).not.toHaveCSS("color", background);
  await link.focus();
  await expect(link).not.toHaveCSS("outline-color", background);
});

test("reduced motion reveals the About portrait on scroll", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const about = page.locator("#about");
  await about.evaluate(element => element.scrollIntoView({ block: "start" }));
  await expect(about.locator("img").first()).toBeVisible();
  await expect(about.locator(":scope > div > div:has(figure)")).toHaveCSS("opacity", "1");
});

test("without Supabase the central phone is the only hero video", async ({ page }) => {
  test.skip(!!process.env.NEXT_PUBLIC_SUPABASE_URL, "Requires empty local content");
  await page.goto("/");
  await expect(page.locator("#hero video")).toHaveCount(1);
  await expect(page.locator('#hero [data-central="true"] video')).toBeVisible();
});

test("reduced motion keeps every phone paused and the marquee still", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator('#hero [data-central="true"] video')).toBeVisible();
  await expect(page.getByRole("button", { name: /^(Pause|Play) videos$/ })).toHaveCount(0);
  await expect(page.getByTestId("marquee-track")).toHaveCSS("animation-name", "none");
  expect(await page.locator("#hero video").evaluateAll(nodes =>
    nodes.every(v => v instanceof HTMLVideoElement && v.paused && v.currentTime === 0)
  )).toBe(true);
});

test("the hero toggle pauses and resumes all visible phones", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const videos = page.locator("#hero video:visible");
  const allPaused = (paused: boolean) => videos.evaluateAll((nodes, value) =>
    nodes.length > 0 && nodes.every(v => v instanceof HTMLVideoElement && v.paused === value), paused);
  await expect.poll(() => allPaused(false)).toBe(true);
  await page.getByRole("button", { name: "Pause videos" }).click();
  await expect.poll(() => allPaused(true)).toBe(true);
  await page.getByRole("button", { name: "Play videos" }).click();
  await expect.poll(() => allPaused(false)).toBe(true);
  await expect(page.getByTestId("marquee-track")).toHaveCSS("animation-name", "marquee");
});

test("the central poster has high fetch priority", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#hero [data-central="true"] img')).toHaveAttribute("fetchpriority", "high");
});
