import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ContentList } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("about_photos").select("*").order("sort_order").order("id").throwOnError();
  return <ContentList table="about_photos" title="About photos" rows={data} />;
}
