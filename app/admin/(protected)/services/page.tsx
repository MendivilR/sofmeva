import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ContentList } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("services").select("*").order("sort_order").order("id").throwOnError();
  return <ContentList table="services" title="Services" rows={data} />;
}
