"use client";
import { useState } from "react";
import Image from "next/image";
import type { Tables } from "@/lib/supabase/types";
import { updateProject } from "@/lib/actions/projects";
import { slugify, platforms, aspects, metric } from "@/lib/admin/project";
import { mediaUrl } from "@/lib/media";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { BilingualField, Field } from "./BilingualField";
import { PublishToggle } from "./PublishToggle";
import { MediaUploader } from "./MediaUploader";
import { useSave } from "./Toast";

const fields = ["title", "role", "summary", "challenge", "approach", "results", "seo_description"] as const;

export function ProjectEditor({ project: p, categories }: { project: Tables<"projects">; categories: Tables<"categories">[] }) {
  const { save, pending, errors, toast } = useSave();
  const [slug, setSlug] = useState(p.slug);
  const [image, setImage] = useState(p.cover_image_path);
  const [video, setVideo] = useState(p.cover_video_path ?? "");
  const [metrics, setMetrics] = useState(() => {
    if (!Array.isArray(p.metrics)) return [];
    return p.metrics.map((item, i) => {
      const parsed = metric.safeParse(item);
      const raw: Record<string, unknown> = item && typeof item === "object" && !Array.isArray(item) ? item : {};
      return {
        key: String(i), ...(parsed.data ?? {
          value: String(raw.value ?? ""), label_en: String(raw.label_en ?? ""), label_es: String(raw.label_es ?? "")
        })
      };
    });
  });
  const src = mediaUrl(image);
  const clip = mediaUrl(video);
  return <form onSubmit={event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const input = {
      ...Object.fromEntries(form), id: p.id, slug, cover_image_path: image, cover_video_path: video,
      platforms: form.getAll("platforms"), featured: form.has("featured"), published: form.has("published"),
      metrics: metrics.map((_, i) => ({
        value: form.get("metrics." + i + ".value"), label_en: form.get("metrics." + i + ".label_en"),
        label_es: form.get("metrics." + i + ".label_es")
      }))
    };
    save(() => updateProject(input));
  }}>
    <fieldset disabled={pending} className="space-y-7">
      <div className="grid gap-6 md:grid-cols-2">
        {fields.map(name => <BilingualField key={name} name={name} en={p[`${name}_en`]} es={p[`${name}_es`]}
          label={name === "seo_description" ? "SEO description" : name[0].toUpperCase() + name.slice(1)}
          long={name !== "title" && name !== "role"} errors={errors} />)}
        <Field label="Client" name="client" value={p.client} />
        <label>Category<select name="category_id" defaultValue={p.category_id ?? ""}
          aria-invalid={!!errors.category_id} aria-describedby="category-error">
          <option value="">Uncategorized</option>
          {categories.map(c => <option key={c.id} value={c.id}>{c.name_en}</option>)}
        </select><span role="alert" id="category-error">{errors.category_id}</span></label>
        <Field label="Year" name="year" value={p.year?.toString()} error={errors.year} />
        <Field label="Tools (comma-separated)" name="tools" value={p.tools.join(", ")} />
      </div>
      <fieldset className="flex flex-wrap gap-4">
        <legend>Platforms</legend>
        {platforms.map(name => <label key={name}><input type="checkbox" name="platforms" value={name}
          defaultChecked={p.platforms.includes(name)} /> {name}</label>)}
      </fieldset>
      <section className="space-y-4">
        <h2>Metrics</h2>
        {metrics.map((m, i) => <div key={m.key} className="grid items-end gap-4 md:grid-cols-3">
          <Field label="Value" name={"metrics." + i + ".value"} value={m.value} error={errors["metrics." + i + ".value"]} />
          <BilingualField label="Label" name={"metrics." + i + ".label"} en={m.label_en} es={m.label_es} errors={errors} />
          <button type="button" onClick={() => setMetrics(metrics.filter(item => item.key !== m.key))}>Remove</button>
        </div>)}
        <button type="button" onClick={() => setMetrics([...metrics, { key: crypto.randomUUID(), value: "", label_en: "", label_es: "" }])}>Add metric</button>
      </section>
      <section className="grid gap-4 md:grid-cols-2">
        <div>
          {src && <Image unoptimized src={src} width={200} height={160} alt="Cover preview" />}
          <MediaUploader folder={"projects/" + p.id} kind="image" label="Cover image" onUploaded={setImage} error={errors.cover_image_path} />
        </div>
        <div>
          {clip && <><SmartVideo controls src={clip} className="max-h-52" />
            <button type="button" onClick={() => setVideo("")}>Remove video</button></>}
          <MediaUploader folder={"projects/" + p.id} kind="video" label="Cover video" onUploaded={setVideo} />
        </div>
        <label>Cover aspect<select name="cover_aspect" defaultValue={p.cover_aspect}>
          {aspects.map(a => <option key={a}>{a}</option>)}
        </select></label>
      </section>
      <label>Slug<input name="slug" value={slug} onChange={e => setSlug(e.target.value)}
        aria-invalid={!!errors.slug} aria-describedby="slug-error" /></label>
      <p id="slug-error" role="alert" className="text-magenta-deep">{errors.slug}</p>
      <button type="button" onClick={e => {
        const form = e.currentTarget.form;
        if (form) setSlug(slugify(String(new FormData(form).get("title_en"))));
      }}>Generate from title</button>
      <div className="flex flex-wrap items-center gap-4">
        <PublishToggle name="featured" label="Featured" initial={p.featured} />
        <PublishToggle name="published" label="Published" initial={p.published} />
        <a href={"/work/" + encodeURIComponent(slug)} target="_blank" rel="noopener noreferrer">Preview</a>
        <button className="bg-lime">Save</button>
      </div>
    </fieldset>
    {toast}
  </form>;
}
