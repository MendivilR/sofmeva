import "server-only";
import { redirect } from "next/navigation";
import type { createSupabaseServerClient } from "@/lib/supabase/server";

export async function requireAdmin(
  supabase: Awaited<ReturnType<typeof createSupabaseServerClient>>,
) {
  const { data } = await supabase.rpc("is_admin");
  if (data !== true) {
    await supabase.auth.signOut();
    redirect("/admin/login?error=not-authorized");
  }
}
