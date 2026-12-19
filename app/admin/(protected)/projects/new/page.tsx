"use client";
import { useRouter } from "next/navigation";
import { Field } from "@/components/admin/BilingualField";
import { useSave } from "@/components/admin/Toast";
import { createProject } from "@/lib/actions/projects";

export default function NewProject() {
  const router = useRouter();
  const { save, pending, errors, toast } = useSave();
  return <>
    <h1>New project</h1>
    <form onSubmit={event => {
      event.preventDefault();
      const input = Object.fromEntries(new FormData(event.currentTarget));
      save(() => createProject(input), id => router.replace("/admin/projects/" + id));
    }}>
      <fieldset disabled={pending} className="space-y-5">
        <Field label="Title EN" name="title_en" error={errors.title_en ?? errors.slug} />
        <Field label="Summary EN" name="summary_en" long error={errors.summary_en} />
        <button className="bg-lime">Save</button>
      </fieldset>
    </form>
    {toast}
  </>;
}
