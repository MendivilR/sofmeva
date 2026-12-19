"use client";
import { useState, useId } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase/browser";
import { failure } from "@/lib/admin/project";

const extensions: Record<string, string> = {
  "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp", "image/avif": "avif", "image/svg+xml": "svg", "video/mp4": "mp4", "application/pdf": "pdf"
};
export function MediaUploader({ folder, label, kind, onUploaded, error, disabled }: {
  folder: string; label: string; kind?: "image" | "video" | "pdf" | "logo"; onUploaded: (path: string) => void; error?: string; disabled?: boolean;
}) {
  const types = Object.keys(extensions).filter(type => kind === "pdf" ? type === "application/pdf" :
    kind === "logo" ? ["image/svg+xml", "image/png"].includes(type) :
    type !== "application/pdf" && (!kind || type.startsWith(kind + "/")));
  const [progress, setProgress] = useState<number | null>(null);
  const [problem, setProblem] = useState("");
  const id = useId();
  async function upload(file: File) {
    if (!types.includes(file.type)) return setProblem("Unsupported file type.");
    if (file.size > 50 * 1024 * 1024) return setProblem("Maximum file size is 50 MB.");
    setProblem("");
    setProgress(0);
    try {
      const { data: { session } } = await createSupabaseBrowserClient().auth.getSession();
      if (!session) throw Error();
      const path = folder + "/" + crypto.randomUUID() + "." + extensions[file.type];
      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", process.env.NEXT_PUBLIC_SUPABASE_URL + "/storage/v1/object/media/" + path);
        xhr.setRequestHeader("Authorization", "Bearer " + session.access_token);
        xhr.setRequestHeader("apikey", process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!);
        xhr.setRequestHeader("x-upsert", "false");
        xhr.setRequestHeader("Content-Type", file.type);
        xhr.upload.onprogress = e => { if (e.lengthComputable) setProgress(Math.round(100 * e.loaded / e.total)); };
        xhr.onload = () => xhr.status >= 200 && xhr.status < 300 ? resolve() : reject();
        xhr.onerror = xhr.onabort = () => reject();
        xhr.send(file);
      });
      onUploaded(path);
    } catch {
      setProblem(failure);
    } finally {
      setProgress(null);
    }
  }
  return <div>
    <label>{label}<input type="file" accept={types.join(",")} disabled={disabled || progress !== null}
      aria-invalid={!!(problem || error)} aria-describedby={problem || error ? id : undefined}
      onChange={e => {
        const file = e.target.files?.[0];
        e.target.value = "";
        if (file) void upload(file);
      }} /></label>
    {progress !== null && <label>Uploading {progress}% <progress max={100} value={progress} /></label>}
    {(problem || error) && <p id={id} role="alert" className="text-magenta-deep">{problem || error}</p>}
  </div>;
}
