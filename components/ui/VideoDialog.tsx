"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { buttonClasses } from "./Button";
import { SmartVideo } from "./SmartVideo";

export function VideoDialog({ src, poster }: { src: string; poster?: string }) {
  const t = useTranslations("about");
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" ref={trigger} className={`${buttonClasses({ variant: "primary", size: "md" })} mt-6 ml-2`}
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
          document.dispatchEvent(new Event("introchange"));
        }}>{t("introCta")}</button>
      <dialog ref={dialog} aria-label={t("introTitle")} className="m-auto max-w-[92vw] bg-ink p-4 text-white backdrop:bg-ink/80"
        onClose={() => {
          dialog.current?.querySelector("video")?.pause();
          setOpen(false);
          trigger.current?.focus();
          document.dispatchEvent(new Event("introchange"));
        }}>
        <button type="button" className="min-h-11 focus-visible:outline-white" onClick={() => dialog.current?.close()}>{t("close")}</button>
        {open && <SmartVideo src={src} poster={poster} controls className="max-h-[75svh] w-[min(75vw,48rem)]" />}
      </dialog>
    </>
  );
}
