"use client";

import { useRef } from "react";
import { useLocale, useTranslations } from "next-intl";
import { SmartVideo } from "@/components/ui/SmartVideo";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { Reel } from "@/lib/queries";

export function ReelsWall({ reels }: { reels: Reel[] }) {
  const t = useTranslations("reels");
  const locale = useLocale() as Locale;
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  if (!reels.length) return <section id="reels" hidden />;

  return (
    <section id="reels" aria-labelledby="reels-title" className="bg-cream pt-24">
      <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-6 px-5 md:px-8">
        <h2 id="reels-title" className="max-w-[7ch] font-display text-3xl md:text-4xl">
          {t.rich("title", { em: chunks => <em className="text-magenta">{chunks}</em> })}
        </h2>
        <p className="max-w-sm text-lg">{t("subtitle")}</p>
      </div>
      <div role="region" aria-label={t("regionLabel")} tabIndex={0}
        className="mt-10 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto px-5 py-4 select-none focus-visible:-outline-offset-4 md:justify-center-safe"
        onPointerDown={event => {
          drag.current = event.pointerType === "mouse" && event.button === 0
            ? { x: event.clientX, left: event.currentTarget.scrollLeft, moved: false } : null;
        }}
        onPointerMove={event => {
          const start = drag.current;
          if (!start || !event.buttons) return;
          const dx = event.clientX - start.x;
          if (Math.abs(dx) < 5 && !start.moved) return;
          start.moved = true;
          const row = event.currentTarget;
          row.setPointerCapture(event.pointerId);
          row.style.scrollSnapType = "none";
          row.scrollLeft = start.left - dx;
        }}
        onLostPointerCapture={event => {
          event.currentTarget.style.scrollSnapType = "";
          drag.current = null;
        }}
        onDragStart={event => event.preventDefault()}>
        {reels.map(reel => (
          <article key={reel.id} data-reel={reel.id}
            className="relative aspect-[9/16] w-[min(72vw,20rem)] shrink-0 snap-center overflow-hidden rounded-[22px] bg-ink text-white md:even:mt-10">
            <SmartVideo src={mediaUrl(reel.video_path)!} poster={mediaUrl(reel.poster_path)} className="absolute inset-0 size-full object-cover" />
            <span className="absolute top-4 right-4 rounded-pill bg-white px-3 text-sm font-bold uppercase text-ink">{reel.platform}</span>
            {reel.views && <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-5 pt-24 pb-5 text-sm uppercase">
              <strong className="block text-2xl">{reel.views}</strong>{t("views")}
            </p>}
            {reel.post_url && /^https?:\/\//i.test(reel.post_url) && (
              <a href={reel.post_url} className="absolute inset-0 focus-visible:-outline-offset-8 focus-visible:outline-white">
                <span className="sr-only">{t("openPost", { platform: reel.platform })} {pick(reel, "caption", locale)}</span>
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
