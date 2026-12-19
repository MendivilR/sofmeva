"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

export function Lightbox({ src, alt }: { src: string; alt: string }) {
  const t = useTranslations("case");
  const trigger = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  return (
    <>
      <button ref={trigger} type="button" aria-haspopup="dialog" aria-label={`${t("openImage")} — ${alt}`}
        className="block w-full cursor-zoom-in rounded-card focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
          document.dispatchEvent(new Event("introchange"));
        }}>
        <Image src={src} alt={alt} width={960} height={720} sizes="(min-width: 768px) 50vw, 100vw"
          className="h-auto w-full rounded-card" />
      </button>
      <dialog ref={dialog} aria-label={alt}
        className="m-auto h-dvh max-h-none w-screen max-w-none bg-ink text-white backdrop:bg-ink"
        onClose={() => {
          setOpen(false);
          trigger.current?.focus();
          document.dispatchEvent(new Event("introchange"));
        }}>
        <button type="button" className="absolute top-3 right-5 z-10 min-h-11 rounded-pill bg-ink px-4 focus-visible:outline-white"
          onClick={() => dialog.current?.close()}>{t("close")}</button>
        {open && <Image src={src} alt={alt} fill sizes="100vw" className="object-contain" />}
      </dialog>
    </>
  );
}
