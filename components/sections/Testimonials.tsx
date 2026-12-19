"use client";

import Image from "next/image";
import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { Testimonial } from "@/lib/queries";

export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useTranslations("testimonials");
  const locale = useLocale() as Locale;
  const [index, setIndex] = useState(0);
  const count = testimonials.length;
  const item = testimonials[index % count];
  if (!item) return <section id="testimonials" />;
  const avatar = mediaUrl(item.avatar_path);

  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="relative overflow-hidden bg-magenta py-24 text-white md:py-32">
      <span aria-hidden="true" className="absolute top-0 right-8 font-display text-[24rem] leading-none opacity-15">”</span>
      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="testimonials-title" className="text-sm font-bold uppercase tracking-label">{t("title")}</h2>
        <figure aria-live="polite" aria-atomic="true">
          <blockquote className="mt-6 max-w-5xl font-display text-[clamp(2.25rem,5vw,5rem)] leading-none text-cream italic">
            “{pick(item, "quote", locale)}”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            {avatar ? <Image src={avatar} width={56} height={56} alt="" className="size-14 rounded-pill object-cover" /> :
              <span aria-hidden="true" className="grid size-14 place-items-center rounded-pill bg-cream font-display text-xl text-ink">{item.author_name[0]}</span>}
            <div><strong>{item.author_name}</strong><p>{[item.author_role, item.company].filter(Boolean).join(", ")}</p></div>
          </figcaption>
        </figure>
        {count > 1 && <div className="mt-10 flex flex-wrap items-center">
          <button type="button" className="size-11 text-xl" aria-label={t("prev")} onClick={() => setIndex((index + count - 1) % count)}>←</button>
          {testimonials.map((entry, i) => (
            <button key={entry.id} type="button" className="grid size-11 place-items-center" aria-label={t("goTo", { n: i + 1 })}
              aria-current={item.id === entry.id} onClick={() => setIndex(i)}>
              <span className={`h-1 w-9 rounded-pill ${item.id === entry.id ? "bg-lime" : "bg-white/60"}`} />
            </button>
          ))}
          <button type="button" className="size-11 text-xl" aria-label={t("next")} onClick={() => setIndex((index + 1) % count)}>→</button>
        </div>}
      </div>
    </section>
  );
}
