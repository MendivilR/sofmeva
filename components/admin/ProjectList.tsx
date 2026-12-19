"use client";
import Image from "next/image";
import Link from "next/link";
import type { Tables } from "@/lib/supabase/types";
import { mediaUrl, PLACEHOLDERS } from "@/lib/media";
import { deleteProject, duplicateProject, reorderProjects } from "@/lib/actions/projects";
import { SortableList } from "./SortableList";
import { ConfirmDialog } from "./ConfirmDialog";
import { StatusBadge } from "./StatusBadge";
import { useSave } from "./Toast";

type Item = Pick<Tables<"projects">, "id" | "title_en" | "cover_image_path" | "published" | "featured"> & {
  categories: { name_en: string } | null;
};

export function ProjectList({ projects }: { projects: Item[] }) {
  const { save, pending, toast } = useSave();
  return <>
    <header className="flex items-center justify-between">
      <h1>Projects</h1><Link href="/admin/projects/new" className="rounded-full bg-lime px-5 py-3">New project</Link>
    </header>
    <fieldset disabled={pending}>
      <SortableList getTitle={p => p.title_en} items={projects} getId={p => p.id} onReorder={ids => save(() => reorderProjects(ids))}
        renderItem={p => <div className="flex flex-wrap items-center gap-4">
          <Image unoptimized width={72} height={72} className="size-18 rounded-lg object-cover"
            src={mediaUrl(p.cover_image_path) ?? PLACEHOLDERS.heroPoster} alt="" />
          <div className="flex-1"><strong>{p.title_en}</strong>
            <p>{p.categories?.name_en ?? "Uncategorized"}</p></div>
          <StatusBadge published={p.published} />
          {p.featured && <span aria-label="Featured" role="img">★</span>}
          <Link href={"/admin/projects/" + p.id}>Edit</Link>
          <button onClick={() => save(() => duplicateProject(p.id))}>Duplicate</button>
          <ConfirmDialog rowTitle={p.title_en} title={"Delete " + p.title_en + "?"} confirm={() => save(() => deleteProject(p.id))} />
        </div>} />
    </fieldset>
    {toast}
  </>;
}
