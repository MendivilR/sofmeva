import { expect, test } from "@playwright/test";

test.skip(!process.env.NEXT_PUBLIC_SUPABASE_URL, "Requires local Supabase seed");

test("hero and wall partition the six published reels", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#hero [data-reel] video")).toHaveCount(3);
  const wall = page.getByRole("region", { name: "Reels, scroll sideways" });
  await expect(wall.locator("[data-reel] video")).toHaveCount(3);
  const ids = await page.locator("[data-reel]").evaluateAll(nodes => nodes.map(node => node.getAttribute("data-reel")));
  expect(new Set(ids).size).toBe(6);
});

test("reduced motion prevents playback across the page", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.addInitScript(() => {
    document.addEventListener("play", () => document.body.dataset.played = "yes", true);
  });
  await page.goto("/");
  for (const id of ["hero", "reels", "stats", "work"]) {
    await page.locator("#" + id).scrollIntoViewIfNeeded();
    await page.evaluate(() => new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
  }
  await expect(page.locator("body")).not.toHaveAttribute("data-played", "yes");
  expect(await page.locator("video").evaluateAll(nodes => nodes.every(v => v instanceof HTMLVideoElement && v.paused))).toBe(true);
});

test("mobile shows only the central phone and limits playback", async ({ page }) => {
  await page.setViewportSize({ width: 720, height: 900 });
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await expect(page.locator("#hero video:visible")).toHaveCount(1);
  await page.locator("#reels").scrollIntoViewIfNeeded();
  await expect.poll(() => page.locator("#reels video").evaluateAll(nodes =>
    nodes.filter(v => v instanceof HTMLVideoElement && !v.paused).length
  )).toBe(2);
});

test("next replaces the current quote", async ({ page }) => {
  await page.goto("/");
  const quote = page.locator("#testimonials blockquote");
  await expect(quote).toBeVisible();
  const before = await quote.innerText();
  await page.getByRole("button", { name: "Next testimonial" }).click();
  await expect(quote).not.toHaveText(before);
});

test("stats fit each column", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const values = page.locator("#stats dd");
  await expect(values).toHaveCount(4);
  for (const width of [1024, 1280, 1440]) {
    await page.setViewportSize({ width, height: 850 });
    expect(await values.evaluateAll(nodes => nodes.every(node =>
      node.scrollWidth <= node.clientWidth && node.querySelector("[aria-hidden]")?.getClientRects().length === 1
    ))).toBe(true);
  }
});
