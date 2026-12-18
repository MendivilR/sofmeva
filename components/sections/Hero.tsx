import Image from "next/image";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { Sticker } from "@/components/ui/Sticker";
import { Link } from "@/i18n/navigation";

export function Hero({ videoSrc, posterSrc }: { videoSrc?: string; posterSrc: string }) {
  const t = useTranslations();

  return (
    <section id="hero" aria-labelledby="hero-title" className="relative isolate flex min-h-svh items-end overflow-hidden bg-ink text-cream">
      {/* Poster is the LCP image; the video paints over it once it plays. */}
      <Image src={posterSrc} alt="" fill preload fetchPriority="high" loading="eager" sizes="100vw" className="-z-20 object-cover" />
      {videoSrc ? <SmartVideo src={videoSrc} poster={posterSrc} className="absolute inset-0 -z-10 size-full" controlsLabel={{ pause: t("hero.pause"), play: t("hero.play") }} controlsClassName="absolute right-5 bottom-5 z-10 md:right-8 md:bottom-8" /> : null}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-ink/40" />

      <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-20 md:px-8 md:pb-24">
        <p className="text-sm font-semibold uppercase tracking-label text-lime">{t("hero.eyebrow")}</p>
        <h1 id="hero-title" className="mt-6 max-w-5xl font-display text-[clamp(3.5rem,11vw,10rem)] leading-[0.9]">
          {t.rich("hero.title", { em: (chunks) => <em className="text-lime">{chunks}</em> })}
        </h1>
        <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <p className="max-w-xl text-lg">{t("hero.subtitle")}</p>
          <Sticker className="self-start md:self-auto">{t("hero.sticker")}</Sticker>
        </div>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/#contact" className={buttonClasses({ variant: "primary", size: "lg" })}>
            {t("cta.book")}
          </Link>
          <Link
            href="/work"
            className={`${buttonClasses({ variant: "secondary", size: "lg" })} border-cream text-cream [@media(hover:hover)_and_(pointer:fine)]:hover:bg-cream [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink focus-visible:outline-cream`}
          >
            {t("cta.seeWork")}
          </Link>
        </div>
      </div>
    </section>
  );
}
