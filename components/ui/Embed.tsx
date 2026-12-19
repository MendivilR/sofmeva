"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { parseEmbed } from "@/lib/embed";
import { buttonClasses } from "./Button";

type Props = { url: string; poster?: string; title: string };

export function Embed({ url, poster, title }: Props) {
  const t = useTranslations("case");
  const [active, setActive] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (active) iframeRef.current?.focus();
  }, [active]);

  const source = parseEmbed(url);
  if (!source) {
    return /^https?:\/\//i.test(url) ? (
      <a href={url} target="_blank" rel="noopener noreferrer" className="underline focus-visible:outline-ink">
        {t("playVideo")} — {title}
      </a>
    ) : null;
  }

  return (
    <div className={source.provider === "youtube" ? "aspect-video" : "mx-auto aspect-[9/16] max-w-md"}>
      {active ? (
        <iframe
          ref={iframeRef}
          src={`${source.src}${source.src.includes("?") ? "&" : "?"}autoplay=1`}
          loading="lazy"
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          className="size-full rounded-card"
        />
      ) : (
        <button type="button" onClick={() => setActive(true)}
          aria-label={`${t("playVideo")} — ${title}`}
          className="relative grid size-full place-items-center overflow-hidden rounded-card bg-ink focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-ink">
          {poster && <Image src={poster} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
          <span className={`relative ${buttonClasses({ size: "md" })}`}>{t("playVideo")}</span>
        </button>
      )}
    </div>
  );
}
