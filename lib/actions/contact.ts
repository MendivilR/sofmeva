"use server";

import { headers } from "next/headers";
import { Resend } from "resend";
import { handleContact, signTime } from "@/lib/contact";
import { getServices, getSettings } from "@/lib/queries";
import { createSupabaseAdminClient } from "@/lib/supabase/admin";
import type { ContactInput, ContactResult } from "@/lib/validation";

export async function contactTimestamp() {
  const secret = process.env.CONTACT_FORM_SECRET;
  return secret ? signTime(Date.now(), secret) : "";
}

export async function submitContact(input: ContactInput): Promise<ContactResult> {
  if (input?.website) return { status: "success" };
  try {
    const request = await headers();
    const ip = request.get("x-forwarded-for")?.split(",")[0].trim() || request.get("x-real-ip")?.trim() || "unknown";
    const admin = createSupabaseAdminClient();
    const from = process.env.RESEND_FROM;
    const key = process.env.RESEND_API_KEY;
    return await handleContact(input, {
      now: Date.now(),
      secret: process.env.CONTACT_FORM_SECRET ?? "",
      ip,
      settings: getSettings,
      db: {
        slugs: async () => (await getServices()).map(service => service.slug),
        async count(hash, since) {
          const { count, error } = await admin.from("messages")
            .select("id", { count: "exact", head: true })
            .eq("ip_hash", hash).gt("created_at", since);
          if (error || count === null) throw new Error("Message count unavailable");
          return count;
        },
        async insert(row) {
          const { data, error } = await admin.from("messages").insert(row).select("id").single();
          if (error || !data) throw new Error("Message insert failed");
          return data.id;
        },
        async markSent(id) {
          await admin.from("messages").update({ email_sent: true }).eq("id", id);
        },
      },
      resend: key && from ? async mail => {
        const { data, error } = await new Resend(key).emails.send({ ...mail, from });
        return !error && Boolean(data?.id);
      } : null,
    });
  } catch {
    return { status: "error" };
  }
}
