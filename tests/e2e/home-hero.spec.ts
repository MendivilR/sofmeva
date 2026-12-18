import { expect, test } from "@playwright/test";

test.describe("home hero with reduced motion", () => {
  test.use({ reducedMotion: "reduce" });

  test("the hero video does not play and the marquee does not animate", async ({ page }) => {
    await page.goto("/");
    const video = page.locator("#hero video");
    await expect(video).toHaveCount(1);
    await page.waitForTimeout(800);
    expect(await video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);
    expect(await video.evaluate((v: HTMLVideoElement) => v.currentTime)).toBe(0);
    await expect(page.getByRole("button", { name: /background video/i })).toHaveCount(0);

    const animation = await page
      .getByTestId("marquee-track")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe("none");
  });
});

test.describe("home hero with motion", () => {
  test.use({ reducedMotion: "no-preference" });

  test("the hero video plays and can be paused, and the marquee animates", async ({ page }) => {
    await page.goto("/");
    const video = page.locator("#hero video");
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(false);

    await page.getByRole("button", { name: "Pause background video" }).click();
    await expect.poll(() => video.evaluate((v: HTMLVideoElement) => v.paused)).toBe(true);

    const animation = await page
      .getByTestId("marquee-track")
      .evaluate((el) => getComputedStyle(el).animationName);
    expect(animation).toBe("marquee");
  });

  test("the hero poster is the LCP image and loads eagerly", async ({ page }) => {
    await page.goto("/");
    const poster = page.locator("#hero img").first();
    await expect(poster).toHaveAttribute("fetchpriority", "high");
  });
});
