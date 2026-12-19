"use client";
import { useState } from "react";
import Image from "next/image";
import type { Tables } from "@/lib/supabase/types";
import { parseEmbed } from "@/lib/embed";
import { mediaUrl } from "@/lib/media";
import { addMedia, updateMedia, deleteMedia, reorderMedia } from "@/lib/actions/projects";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { SortableList } from "./SortableList";
import { BilingualField } from "./BilingualField";
import { aspects } from "@/lib/admin/project";
import { MediaUploader } from "./MediaUploader";
import { ConfirmDialog } from "./ConfirmDialog";
import { useSave } from "./Toast";

type Media = Tables<"project_media">;
function mediaTitle(item: Media) {
  return item.alt_en || item.caption_en || item.embed_url || item.storage_path || item.id;
}

function GalleryItem({ item }: { item: Media }) {
  const { save, pending, errors, toast } = useSave();
  const src = mediaUrl(item.storage_path);
  const embed = parseEmbed(item.embed_url ?? "");
  return <form onSubmit={event => {
    event.preventDefault();
    const input = { ...Object.fromEntries(new FormData(event.currentTarget)), id: item.id };
    save(() => updateMedia(input));
  }}>
    <fieldset disabled={pending} className="grid items-start gap-4 md:grid-cols-2">
      {embed && <iframe title={item.caption_en || "Embed preview"} src={embed.src} loading="lazy" className="w-full" />}
      {src && (item.kind === "video" ? <SmartVideo controls src={src} className="max-h-52" /> :
        <Image unoptimized width={240} height={180} src={src} alt={item.alt_en ?? ""} />)}
      <BilingualField label="Alt" name="alt" en={item.alt_en} es={item.alt_es} errors={errors} />
      <BilingualField label="Caption" name="caption" en={item.caption_en} es={item.caption_es} errors={errors} />
      <label>Aspect
        <select name="aspect" defaultValue={item.aspect ?? ""} aria-invalid={!!errors.aspect}
          aria-describedby={"aspect-" + item.id}>
          <option value="">Default</option>
          {aspects.map(a => <option key={a}>{a}</option>)}
        </select>
        <span role="alert" id={"aspect-" + item.id}>{errors.aspect}</span>
      </label>
      <div><button className="bg-lime">Save</button>
        <ConfirmDialog rowTitle={mediaTitle(item)} title="Delete gallery item?" confirm={() => save(() => deleteMedia(item.id))} /></div>
    </fieldset>
    {toast}
  </form>;
}

export function Gallery({ items, projectId }: { items: Media[]; projectId: string }) {
  const { save, pending, errors, toast } = useSave();
  const [alt, setAlt] = useState({ en: "", es: "", key: 0 });
  const [url, setUrl] = useState("");
  return <fieldset disabled={pending} className="space-y-5">
    <legend className="text-xl font-bold">Gallery</legend>
    <SortableList getTitle={mediaTitle} items={items} getId={item => item.id} renderItem={item => <GalleryItem item={item} />}
      onReorder={ids => save(() => reorderMedia(projectId, ids))} />
    <p>Enter alt text in both languages before uploading an image or video.</p>
    <BilingualField key={alt.key} label="Alt" name="alt" errors={errors}
      onEdit={(en, es) => setAlt({ ...alt, en, es })} />
    <MediaUploader folder={"projects/" + projectId} label="Upload gallery media" disabled={!alt.en.trim() || !alt.es.trim()}
      onUploaded={path => save(() => addMedia({
        project_id: projectId, kind: path.endsWith(".mp4") ? "video" : "image",
        storage_path: path, alt_en: alt.en, alt_es: alt.es
      }), () => setAlt({ en: "", es: "", key: alt.key + 1 }))} />
    <form className="space-y-3" onSubmit={event => {
      event.preventDefault();
      save(() => addMedia({ project_id: projectId, kind: "embed", embed_url: url }), () => setUrl(""));
    }}>
      <label>Embed URL<input value={url} onChange={e => setUrl(e.target.value)}
        aria-invalid={!!errors.embed_url} aria-describedby="embed-error" /></label>
      <p id="embed-error" role="alert" className="text-magenta-deep">{errors.embed_url}</p>
      <button>Add</button>
    </form>
    {toast}
  </fieldset>;
}
