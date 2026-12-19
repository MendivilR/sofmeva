import { createSupabaseServerClient } from "@/lib/supabase/server";
import { Settings } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("site_settings").select("*").eq("id", 1).single().throwOnError();
  return <Settings row={data} />;
}
