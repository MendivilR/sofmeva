"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { deleteContent, reorderContent, saveContent, saveSettings } from "@/lib/actions/content";
import { folders, type Collection, type Row } from "@/lib/admin/content";
import { mediaUrl } from "@/lib/media";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { Field, BilingualField } from "./BilingualField";
import { ConfirmDialog } from "./ConfirmDialog";
import { MediaUploader } from "./MediaUploader";
import { PublishToggle } from "./PublishToggle";
import { SortableList } from "./SortableList";
import { useSave } from "./Toast";

type Table = Collection | "site_settings";
type Kind = "image" | "video" | "pdf" | "logo";

function Asset({ name, label, kind, folder, initial, error }: {
  name: string; label: string; kind: Kind; folder: string; initial: string; error?: string;
}) {
  const [path, setPath] = useState(initial);
  const src = mediaUrl(path);
  return <div className="space-y-2">
    <input type="hidden" name={name} value={path} />
    <MediaUploader folder={folder} label={label} kind={kind} onUploaded={setPath} error={error} />
    {src && <>
      {kind === "video" ? <SmartVideo controls src={src} className="max-h-52" /> :
        kind === "pdf" ? <a href={src} target="_blank" rel="noopener noreferrer">Preview CV</a> :
        <Image unoptimized src={src} width={240} height={160} className="max-h-52 object-contain" alt={label} />}
      <button type="button" onClick={() => setPath("")}>Remove</button>
    </>}
  </div>;
}

function Fields({ table, row, errors }: { table: Table; row: Row; errors: Record<string, string> }) {
  const heroError = useId();
  const platformError = useId();
  const value = (name: string) => String(row[name] ?? "");
  const field = (name: string, label: string) =>
    <Field name={name} label={label} value={value(name)} error={errors[name]} />;
  const bilingual = (name: string, label: string, long = false) =>
    <BilingualField name={name} label={label} long={long} errors={errors}
      en={value(name + "_en")} es={value(name + "_es")} />;
  const toggle = (name: string, label: string) =>
    <PublishToggle name={name} label={label} initial={!!row[name]} />;
  const asset = (name: string, label: string, kind: Kind = "image") =>
    <Asset name={name} label={label} kind={kind} initial={value(name)} error={errors[name]}
      folder={table === "stats" || table === "categories" ? "site" : folders[table]} />;

  switch (table) {
    case "stats": return <>{field("value", "Value")}{bilingual("label", "Label")}</>;
    case "categories": return <>{field("slug", "Slug")}{bilingual("name", "Name")}</>;
    case "services": return <>
      {field("slug", "Slug")}
      {bilingual("title", "Title")}
      {bilingual("description", "Description", true)}
      {["en", "es"].map(lang => {
        const name = "deliverables_" + lang;
        const lines = row[name];
        return <Field key={name} long name={name} label={"Deliverables " + lang.toUpperCase() + " (one per line)"}
          value={Array.isArray(lines) ? lines.join("\n") : ""} error={errors[name]} />;
      })}
      {asset("preview_video_path", "Preview video", "video")}
      {asset("preview_poster_path", "Preview poster")}
    </>;
    case "testimonials": return <>
      {bilingual("quote", "Quote", true)}
      {field("author_name", "Author name")}
      {field("author_role", "Author role")}
      {field("company", "Company")}
      {asset("avatar_path", "Avatar")}
    </>;
    case "brand_logos": return <>
      {field("name", "Name")}{field("url", "URL")}
      {asset("logo_path", "Logo (SVG or PNG)", "logo")}
    </>;
    case "about_photos": return <>
      {asset("image_path", "Photo")}
      {bilingual("alt", "Alt text (required)")}
      {bilingual("caption", "Caption")}
    </>;
    case "reels": return <>
      {asset("video_path", "Video (MP4)", "video")}
      {asset("poster_path", "Poster")}
      <label>Platform
        <select name="platform" defaultValue={value("platform") || "tiktok"}
          aria-invalid={!!errors.platform} aria-describedby={errors.platform ? platformError : undefined}>
          <option value="tiktok">TikTok</option><option value="instagram">Instagram</option>
          <option value="youtube">YouTube</option>
        </select>
      </label>
      {errors.platform && <p id={platformError} role="alert" className="text-magenta-deep">{errors.platform}</p>}
      {field("views", "Views")}{field("post_url", "Post URL")}
      {bilingual("caption", "Caption")}
      <label><input type="checkbox" name="in_hero" defaultChecked={!!row.in_hero}
        aria-invalid={!!errors.in_hero} aria-describedby={errors.in_hero ? heroError : undefined} /> In hero</label>
      {errors.in_hero && <p id={heroError} role="alert" className="text-magenta-deep">{errors.in_hero}</p>}
    </>;
    case "site_settings": return <>
      {field("contact_email", "Contact email")}
      {field("whatsapp_number", "WhatsApp number (digits only)")}
      {field("sms_number", "SMS number")}
      {field("cal_link", "Cal.com link (username/event)")}
      {field("instagram_url", "Instagram URL")}
      {field("tiktok_url", "TikTok URL")}
      {field("youtube_url", "YouTube URL")}
      {field("linkedin_url", "LinkedIn URL")}
      {toggle("available_for_work", "Available for work")}
      {toggle("available_for_projects", "Available for projects")}
      {asset("resume_path", "CV (PDF)", "pdf")}
      {asset("hero_video_path", "Background video (hero fallback + stats)", "video")}
      {asset("hero_poster_path", "Background poster")}
      {asset("about_photo_path", "About photo")}
      {asset("intro_video_path", "Intro video", "video")}
      {asset("intro_poster_path", "Intro poster")}
    </>;
  }
}

export function Settings({ row }: { row: Row }) {
  const { pending, save, errors, toast } = useSave();
  return <>
    <h1>Settings</h1>
    <form onSubmit={event => {
      event.preventDefault();
      const input = Object.fromEntries(new FormData(event.currentTarget));
      save(() => saveSettings(input));
    }}>
      <fieldset disabled={pending} className="space-y-4" key={String(row.updated_at)}>
        <Fields table="site_settings" row={row} errors={errors} />
        <button className="bg-ink text-white">Save</button>
      </fieldset>
    </form>
    {toast}
  </>;
}

const placeholders: Partial<Record<Collection, string>> = {
  testimonials: "testimonial", brand_logos: "logo", reels: "reel", about_photos: "photo",
};

function rowTitle(row: Row) {
  return String(row.title_en || row.label_en || row.author_name || row.name_en || row.name ||
    row.caption_en || row.alt_en || row.video_path || row.id);
}

export function ContentList({ table, title, rows }: { table: Collection; title: string; rows: (Row & { id: string })[] }) {
  const [adding, setAdding] = useState(false);
  const [editing, setEditing] = useState("");
  const { pending, save, errors, toast } = useSave();
  const placeholder = placeholders[table];
  function editor(row: Row, id: string | null) {
    const issues = editing === (id ?? "new") ? Object.fromEntries(
      Object.entries(errors).map(([key, message]) => [key.replace(/^fields\./, ""), message])
    ) : {};
    return <form data-id={id} onSubmit={event => {
      event.preventDefault();
      const input = Object.fromEntries(new FormData(event.currentTarget));
      if (table !== "categories") input.published ??= "off";
      setEditing(id ?? "new");
      save(() => saveContent(table, id, input), () => {
        if (!id) setAdding(false);
      });
    }}>
      <fieldset className="space-y-4" disabled={pending}>
        {placeholder && <>
          {row.is_placeholder === true && <p className="font-bold text-magenta-deep">
            Placeholder: replace with a real {placeholder} before launch
          </p>}
          <PublishToggle name="is_placeholder" label="Placeholder" initial={!!row.is_placeholder} />
        </>}
        <Fields table={table} row={row} errors={issues} />
        <div className="flex flex-wrap gap-3">
          {table !== "categories" && <PublishToggle name="published" label="Published" initial={id === null || !!row.published} />}
          <button className="bg-ink text-white">Save</button>
          {id ? <ConfirmDialog rowTitle={rowTitle(row)} title={table === "categories" ?
            "Delete this category? Its projects will be left without a category." : "Delete this item?"}
            confirm={() => save(() => deleteContent(table, id))} /> :
            <button type="button" onClick={() => setAdding(false)}>Cancel</button>}
        </div>
      </fieldset>
    </form>;
  }
  return <>
    <h1>{title}</h1>
    {table === "about_photos" && <p>Only the first 3 published photos are shown.</p>}
    {adding ? editor({}, null) : <button type="button" onClick={() => { setEditing(""); setAdding(true); }}>Add</button>}
    <SortableList getTitle={row => rowTitle(row)} items={rows} getId={row => row.id} renderItem={row => editor(row, row.id)}
      onReorder={ids => { if (!pending) save(() => reorderContent(table, ids)); }} />
    {toast}
  </>;
}
