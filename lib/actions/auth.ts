"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { requireAdmin } from "@/lib/admin/access";
import { createSupabaseServerClient } from "@/lib/supabase/server";

const emailSchema = z.string().trim().pipe(z.email());
const credentials = z.object({ email: emailSchema, password: z.string().min(1) });
const recovery = z.object({ code: z.string().min(1), password: z.string().min(8) });
const invalid = "Invalid email or password.";
const sent = "If that email exists, we sent a reset link.";
const expired = "Unable to reset password. Request a new reset link.";

export async function signIn(_: string, form: FormData): Promise<string> {
  const result = credentials.safeParse(Object.fromEntries(form));
  if (!result.success) return invalid;

  const supabase = await createSupabaseServerClient().catch(() => null);
  if (!supabase) return invalid;
  try {
    const { error } = await supabase.auth.signInWithPassword(result.data);
    if (error) return invalid;
  } catch {
    return invalid;
  }
  await requireAdmin(supabase);
  redirect("/admin");
}

export async function forgotPassword(_: string, form: FormData): Promise<string> {
  const email = emailSchema.safeParse(form.get("email"));
  if (!email.success) return sent;

  try {
    const h = await headers();
    const host = h.get("x-forwarded-host") ?? h.get("host");
    const protocol = h.get("x-forwarded-proto") ?? "https";
    if (!host || !["http", "https"].includes(protocol)) return sent;
    const origin = new URL(protocol + "://" + host).origin;
    if (origin !== h.get("origin")) return sent;

    const supabase = await createSupabaseServerClient();
    await supabase.auth.resetPasswordForEmail(email.data, {
      redirectTo: origin + "/admin/login?reset=1",
    });
  } catch {
    // Keep the same response for delivery failures and unknown accounts.
    return sent;
  }
  return sent;
}

export async function resetPassword(_: string, form: FormData): Promise<string> {
  const result = recovery.safeParse(Object.fromEntries(form));
  if (!result.success) return expired;
  const { code, password } = result.data;

  const supabase = await createSupabaseServerClient().catch(() => null);
  if (!supabase) return expired;
  try {
    const exchange = await supabase.auth.exchangeCodeForSession(code);
    if (exchange.error) return expired;
    const { error } = await supabase.auth.updateUser({ password });
    if (error) {
      await supabase.auth.signOut({ scope: "local" });
      return expired;
    }
  } catch {
    return expired;
  }
  await requireAdmin(supabase);
  redirect("/admin");
}

export async function signOut() {
  const supabase = await createSupabaseServerClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
