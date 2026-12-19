import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ContentList } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("brand_logos").select("*").order("sort_order").order("id").throwOnError();
  return <ContentList table="brand_logos" title="Logos" rows={data} />;
}
