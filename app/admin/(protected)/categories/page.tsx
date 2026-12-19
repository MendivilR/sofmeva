import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ContentList } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("categories").select("*").order("sort_order").order("id").throwOnError();
  return <ContentList table="categories" title="Categories" rows={data} />;
}
