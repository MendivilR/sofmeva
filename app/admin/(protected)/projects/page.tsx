import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProjectList } from "@/components/admin/ProjectList";

export default async function ProjectsPage() {
  const db = await createSupabaseServerClient();
  const { data } = await db.from("projects").select("id,title_en,cover_image_path,featured,published,categories(name_en)")
    .order("sort_order").order("id").throwOnError();
  return <ProjectList projects={data} />;
}
