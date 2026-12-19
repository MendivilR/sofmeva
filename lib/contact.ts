import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { createElement, type ReactElement } from "react";
import { AutoReply } from "@/emails/AutoReply";
import { NewMessage } from "@/emails/NewMessage";
import { contactSchema, fieldErrors, type ContactInput, type ContactResult } from "./validation";
import type { TablesInsert } from "./supabase/types";

type Mail = { to: string; replyTo?: string; subject: string; react: ReactElement };
type Deps = {
  now: number;
  ip: string;
  secret: string;
  db: {
    slugs(): Promise<string[]>;
    count(hash: string, since: string): Promise<number>;
    insert(row: TablesInsert<"messages">): Promise<string>;
    markSent(id: string): Promise<void>;
  };
  resend: ((mail: Mail) => Promise<boolean>) | null;
  settings(): Promise<{ contact_email: string | null; cal_link: string | null } | null>;
};

export function signTime(now: number, secret: string) {
  const mac = createHmac("sha256", secret).update(String(now)).digest("hex");
  return `${now}.${mac}`;
}

function validTime(token: unknown, { now, secret }: Deps) {
  if (!secret || typeof token !== "string" || !/^\d{1,16}\.[a-f0-9]{64}$/.test(token)) return false;
  const time = Number(token.split(".")[0]);
  const age = now - time;
  if (age < 3000 || age > 24 * 60 * 60 * 1000) return false;
  const expected = Buffer.from(signTime(time, secret));
  const received = Buffer.from(token);
  return received.length === expected.length && timingSafeEqual(received, expected);
}

export async function handleContact(input: ContactInput, deps: Deps): Promise<ContactResult> {
  if (input?.website) return { status: "success" };
  if (!validTime(input?.renderedAt, deps)) return { status: "error" };

  const { db, now, ip, secret, resend } = deps;
  try {
    const parsed = contactSchema(await db.slugs()).safeParse(input);
    if (!parsed.success) return { status: "error", fieldErrors: fieldErrors(parsed.error) };

    const hash = createHash("sha256").update(ip + secret).digest("hex");
    const since = new Date(now - 600_000).toISOString();
    if (await db.count(hash, since) >= 3) return { status: "rateLimited" };

    const { name, email, company, inquiry_type, services, message, locale } = parsed.data;
    const details = { name, email, company, inquiry_type, services, message, locale };
    const id = await db.insert({ ...details, company: company || null, ip_hash: hash, email_sent: false });

    if (resend) {
      try {
        const settings = await deps.settings().catch(() => null);
        const calUrl = settings?.cal_link ? `https://cal.com/${settings.cal_link}` : "https://sofmeva.com/#contact";
        const mails: Mail[] = [];
        if (settings?.contact_email) {
          mails.push({
            to: settings.contact_email,
            replyTo: email,
            subject: `New ${inquiry_type} inquiry from ${name}`,
            react: createElement(NewMessage, { ...details, id }),
          });
        }
        mails.push({
          to: email,
          subject: locale === "es" ? `¡Recibido, ${name}! 💌` : `Got it, ${name}! 💌`,
          react: createElement(AutoReply, { locale, calUrl }),
        });
        const results = await Promise.allSettled(mails.map(async mail => resend(mail)));
        if (settings?.contact_email && results.every(result => result.status === "fulfilled" && result.value)) {
          await db.markSent(id);
        }
      } catch {
        // The message is already saved. Never prompt a duplicate submission.
      }
    }
    return { status: "success" };
  } catch {
    return { status: "error" };
  }
}
