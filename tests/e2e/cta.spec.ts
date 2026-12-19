import { expect, test } from "@playwright/test";
import { createClient } from "@supabase/supabase-js";
import type { Database, Tables } from "../../lib/supabase/types";
import en from "../../messages/en.json";

test.describe("contact CTAs", () => {
  // The tests share the single settings row, and the last test clears cal_link.
  test.describe.configure({ mode: "default" });
  const url = process.env.SUPABASE_TEST_URL;
  const key = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
  const db = url && key ? createClient<Database>(url, key) : null;
  test.skip(!db, "Requires the Supabase test database");

  let original: Pick<Tables<"site_settings">,
    "cal_link" | "whatsapp_number" | "sms_number" | "contact_email"
  > | undefined;

  test.beforeAll(async () => {
    if (!db) return;
    const { data } = await db.from("site_settings")
      .select("cal_link, whatsapp_number, sms_number, contact_email")
      .eq("id", 1).single().throwOnError();
    original = data;
    await db.from("site_settings").update({
      cal_link: "sofmeva-e2e/intro",
      whatsapp_number: "15551234567",
      sms_number: "+15551234567",
      contact_email: "e2e@example.com",
    }).eq("id", 1).throwOnError();
  });

  test.afterAll(async () => {
    if (db && original) {
      await db.from("site_settings").update(original).eq("id", 1).throwOnError();
    }
  });

  test("hero opens the Cal.com popup", async ({ page }) => {
    await page.goto("/");
    await page.waitForFunction(() => {
      const cal = (window as Window & { Cal?: { ns?: { intro?: unknown } } }).Cal;
      return Boolean(cal?.ns?.intro);
    }, undefined, { timeout: 15_000 });
    await page.locator("#hero").getByRole("button", { name: en.cta.book }).click();
    await expect(page.locator('cal-modal-box, iframe[src*="cal.com/"]').first())
      .toBeAttached({ timeout: 15_000 });
  });

  test("contact channels use the configured destinations", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    const whatsapp = contact.getByRole("link", { name: en.contact.whatsapp });
    await expect(whatsapp).toHaveAttribute("href",
      `https://wa.me/15551234567?text=${encodeURIComponent(en.contact.waPrefill)}`);
    await expect(whatsapp).toHaveAttribute("target", "_blank");
    await expect(whatsapp).toHaveAttribute("rel", "noopener noreferrer");
    await expect(contact.getByRole("link", { name: en.contact.sms }))
      .toHaveAttribute("href", "sms:+15551234567");
    await expect(contact.getByRole("link", { name: en.contact.email }))
      .toHaveAttribute("href", "mailto:e2e@example.com?subject=Hello%20Sofia");
  });

  test("hero links to contact without a Cal.com link", async ({ page }) => {
    if (!db) return;
    await db.from("site_settings").update({ cal_link: null }).eq("id", 1).throwOnError();
    await page.goto("/");
    await expect(page.locator("#hero").getByRole("link", { name: en.cta.book }))
      .toHaveAttribute("href", "#contact");
  });
});
