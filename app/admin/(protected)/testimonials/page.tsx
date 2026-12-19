import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ContentList } from "@/components/admin/ContentEditor";

export default async function Page() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("testimonials").select("*").order("sort_order").order("id").throwOnError();
  return <ContentList table="testimonials" title="Testimonials" rows={data} />;
}
