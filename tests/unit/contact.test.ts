import { createHash } from "node:crypto";
import { describe, expect, it, vi } from "vitest";
import { handleContact, signTime } from "@/lib/contact";
import type { ContactInput } from "@/lib/validation";
import type { TablesInsert } from "@/lib/supabase/types";

vi.mock("server-only", () => ({}));

const now = Date.UTC(2026, 11, 18);
const secret = "test-secret";
const ip = "192.0.2.10";
const input: ContactInput = {
  name: "Ana Díaz",
  email: "ana@example.org",
  inquiry_type: "project",
  services: ["video"],
  message: "I need a video for my new project.",
  locale: "es",
  website: "",
  renderedAt: signTime(now - 3000, secret),
};

function setup() {
  const rows: TablesInsert<"messages">[] = [];
  const db = {
    slugs: vi.fn(async () => ["video"]),
    count: vi.fn(async (hash: string, since: string) =>
      rows.filter(row => row.ip_hash === hash && Date.parse(row.created_at!) > Date.parse(since)).length),
    insert: vi.fn(async (row: TablesInsert<"messages">) => {
      rows.push({ ...row, created_at: new Date(now).toISOString() });
      return String(rows.length);
    }),
    markSent: vi.fn(async (id: string) => {
      rows[Number(id) - 1].email_sent = true;
    }),
  };
  const resend = vi.fn(async () => true);
  const settings = vi.fn(async () => ({ contact_email: "sofia@example.org", cal_link: "sofia/intro" }));
  return { rows, db, resend, settings, now, secret, ip };
}

describe("contact", () => {
  it("saves one message before notifying Sofia and replying in Spanish", async () => {
    const deps = setup();
    expect(await handleContact(input, deps)).toEqual({ status: "success" });
    expect(deps.rows).toHaveLength(1);
    expect(deps.rows[0]).toMatchObject({
      email_sent: true, ip_hash: createHash("sha256").update(ip + secret).digest("hex"),
    });
    expect(deps.rows[0]).not.toHaveProperty("renderedAt");
    expect(deps.resend).toHaveBeenCalledTimes(2);
    expect(deps.db.insert.mock.invocationCallOrder[0]).toBeLessThan(deps.resend.mock.invocationCallOrder[0]);
    expect(deps.resend).toHaveBeenNthCalledWith(1, expect.objectContaining({
      to: "sofia@example.org", replyTo: input.email, subject: "New project inquiry from Ana Díaz",
    }));
    expect(deps.resend).toHaveBeenNthCalledWith(2, expect.objectContaining({
      to: input.email, subject: "¡Recibido, Ana Díaz! 💌",
    }));
  });

  it("silently drops honeypot submissions", async () => {
    const deps = setup();
    expect(await handleContact({ ...input, website: "spam", renderedAt: "" }, deps)).toEqual({ status: "success" });
    expect(deps.db.insert).not.toHaveBeenCalled();
    expect(deps.resend).not.toHaveBeenCalled();
  });

  it.each([
    signTime(now - 2999, secret),
    signTime(now - 86_400_001, secret),
    signTime(now - 5000, "wrong"),
    "invalid",
  ])(
    "rejects a premature or invalid timestamp %s", async renderedAt => {
      const deps = setup();
      expect(await handleContact({ ...input, renderedAt }, deps)).toEqual({ status: "error" });
      expect(deps.db.insert).not.toHaveBeenCalled();
    },
  );

  it("checks service slugs and field lengths on the server", async () => {
    const deps = setup();
    expect(await handleContact({ ...input, services: ["private"], message: "hi" }, deps)).toEqual({
      status: "error", fieldErrors: { services: "services", message: "short" },
    });
    expect(deps.rows).toHaveLength(0);
  });

  it("blocks the fourth message only for the same IP within ten minutes", async () => {
    const deps = setup();
    for (let i = 0; i < 3; i++) expect(await handleContact(input, deps)).toEqual({ status: "success" });
    expect(await handleContact(input, deps)).toEqual({ status: "rateLimited" });
    expect(deps.rows).toHaveLength(3);
    expect(deps.resend).toHaveBeenCalledTimes(6);
    expect(await handleContact(input, { ...deps, ip: "192.0.2.11" })).toEqual({ status: "success" });
    expect(await handleContact(input, { ...deps, now: now + 600_000 })).toEqual({ status: "success" });
  });

  it("keeps the row and attempts both emails even if Resend throws", async () => {
    const deps = setup();
    deps.resend.mockRejectedValueOnce(new Error("offline"));
    expect(await handleContact(input, deps)).toEqual({ status: "success" });
    expect(deps.resend).toHaveBeenCalledTimes(2);
    expect(deps.rows).toMatchObject([{ email_sent: false }]);
  });

  it("keeps email_sent false on a negative response or missing key", async () => {
    const deps = setup();
    deps.resend.mockResolvedValueOnce(false);
    await handleContact(input, deps);
    await handleContact(input, { ...deps, resend: null });
    expect(deps.rows).toMatchObject([{ email_sent: false }, { email_sent: false }]);
    expect(deps.resend).toHaveBeenCalledTimes(2);
  });

  it("still replies when settings are missing", async () => {
    const deps = setup();
    await handleContact({ ...input, locale: "en" }, { ...deps, settings: async () => null });
    expect(deps.rows).toMatchObject([{ email_sent: false }]);
    expect(deps.resend).toHaveBeenCalledTimes(1);
    expect(deps.resend).toHaveBeenCalledWith(expect.objectContaining({
      to: input.email, subject: "Got it, Ana Díaz! 💌",
    }));
  });
});
