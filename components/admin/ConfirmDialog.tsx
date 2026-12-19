"use client";
import messages from "@/messages/en.json";
import { useRef, useId } from "react";

export function ConfirmDialog({ title, rowTitle, confirm }: { rowTitle: string; title: string; confirm: () => void }) {
  const label = messages.admin.remove.replace("{title}", () => rowTitle);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();
  return <>
    <button type="button" aria-label={label} ref={trigger} onClick={() => dialog.current?.showModal()}>Delete</button>
    <dialog ref={dialog} aria-labelledby={id} onClose={() => trigger.current?.focus()}
      className="m-auto space-y-5 rounded-xl bg-white p-8 text-ink backdrop:bg-ink/50">
      <h2 id={id}>{title}</h2>
      <button type="button" onClick={() => dialog.current?.close()}>Cancel</button>
      <button type="button" aria-label={label} className="ml-3 bg-magenta-deep text-white"
        onClick={() => { dialog.current?.close(); confirm(); }}>Delete</button>
    </dialog>
  </>;
}
