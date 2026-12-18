/**
 * RLS integration tests (BLUEPRINT §16 step 4). They run against a local Supabase stack:
 *
 *   pnpm supabase start && pnpm supabase db reset
 *   eval "$(pnpm -s supabase status -o env \
 *     --override-name api.url=SUPABASE_TEST_URL \
 *     --override-name auth.anon_key=SUPABASE_TEST_ANON_KEY \
 *     --override-name auth.service_role_key=SUPABASE_TEST_SERVICE_ROLE_KEY)"
 *   pnpm test -- rls
 *
 * CI runs them in the "Database (RLS)" job. Without a local stack they are reported as skipped.
 */
import { createClient } from "@supabase/supabase-js";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import type { Database } from "@/lib/supabase/types";

const url = process.env.SUPABASE_TEST_URL;
const anonKey = process.env.SUPABASE_TEST_ANON_KEY;
const serviceKey = process.env.SUPABASE_TEST_SERVICE_ROLE_KEY;
const configured = Boolean(url && anonKey && serviceKey);

const options = { auth: { persistSession: false, autoRefreshToken: false } };

describe.skipIf(!configured)("RLS (local Supabase)", () => {
  const anon = configured ? createClient<Database>(url!, anonKey!, options) : null!;
  const service = configured ? createClient<Database>(url!, serviceKey!, options) : null!;
  let publishedSlug = "";
  let messageId = "";

  beforeAll(async () => {
    // Publish one seeded project and add a visitor message, using the service role (bypasses RLS).
    const { data: project, error } = await service
      .from("projects")
      .update({ published: true })
      .eq("slug", "glow-campaign")
      .select("slug")
      .single();
    if (error) throw error;
    publishedSlug = project.slug;

    const { data: message, error: messageError } = await service
      .from("messages")
      .insert({ name: "RLS test", email: "rls@example.com", message: "A message that only the admin can read." })
      .select("id")
      .single();
    if (messageError) throw messageError;
    messageId = message.id;
  });

  afterAll(async () => {
    await service.from("projects").update({ published: false }).eq("slug", "glow-campaign");
    if (messageId) await service.from("messages").delete().eq("id", messageId);
  });

  it("anonymous users read 0 rows from messages", async () => {
    const { data, error } = await anon.from("messages").select("*");
    expect(error).toBeNull();
    expect(data).toEqual([]);
  });

  it("anonymous users only see published projects", async () => {
    const { data, error } = await anon.from("projects").select("slug, published");
    expect(error).toBeNull();
    expect(data!.length).toBeGreaterThan(0);
    expect(data!.every((p) => p.published)).toBe(true);
    expect(data!.map((p) => p.slug)).toContain(publishedSlug);

    const { count } = await service.from("projects").select("*", { count: "exact", head: true });
    expect(count).toBeGreaterThan(data!.length);
  });

  it("anonymous users cannot insert projects", async () => {
    const { error } = await anon.from("projects").insert({
      slug: "rls-intruder",
      title_en: "Intruder",
      summary_en: "Should be blocked",
      cover_image_path: "x.jpg",
    });
    expect(error).not.toBeNull();
    const { data } = await service.from("projects").select("id").eq("slug", "rls-intruder");
    expect(data).toEqual([]);
  });

  it("anonymous users cannot insert messages directly", async () => {
    const { error } = await anon
      .from("messages")
      .insert({ name: "Spam", email: "spam@example.com", message: "Direct insert should be blocked." });
    expect(error).not.toBeNull();
  });

  it("anonymous users cannot read admins", async () => {
    const { data } = await anon.from("admins").select("*");
    expect(data ?? []).toEqual([]);
  });

  it("anonymous users can read settings and published services", async () => {
    const settings = await anon.from("site_settings").select("contact_email").single();
    expect(settings.error).toBeNull();
    const services = await anon.from("services").select("slug");
    expect(services.data).toHaveLength(5);
  });
});
