import { notFound } from "next/navigation";
import { z } from "zod";
import { createSupabaseServerClient } from "@/lib/supabase/server";
import { ProjectEditor } from "@/components/admin/ProjectEditor";
import { Gallery } from "@/components/admin/Gallery";

export default async function EditProject({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!z.guid().safeParse(id).success) notFound();
  const db = await createSupabaseServerClient();
  const { data } = await db.from("projects").select("*").eq("id", id).maybeSingle().throwOnError();
  if (!data) notFound();
  const [categories, media] = await Promise.all([
    db.from("categories").select("*").order("sort_order").throwOnError(),
    db.from("project_media").select("*").eq("project_id", id).order("sort_order").order("id").throwOnError()
  ]);
  return <>
    <h1>Edit project</h1>
    <ProjectEditor key={id} project={data} categories={categories.data} />
    <Gallery items={media.data} projectId={id} />
  </>;
}
