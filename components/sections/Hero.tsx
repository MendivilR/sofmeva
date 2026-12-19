import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { PhoneStack } from "./PhoneStack";
import type { Reel } from "@/lib/queries";
import { CalButton } from "@/components/ui/CalButton";
import { Link } from "@/i18n/navigation";

export function Hero({ calLink, reels, videoSrc, posterSrc }: { calLink?: string | null; reels: Reel[]; videoSrc: string; posterSrc: string }) {
  const t = useTranslations();

  return (
    <section id="hero" aria-labelledby="hero-title" className="overflow-hidden bg-ink text-cream">
      <div className="mx-auto grid min-h-svh max-w-7xl items-center gap-12 px-5 pt-32 pb-20 md:grid-cols-2 md:px-8">
        <div>
          <p className="text-sm font-semibold uppercase tracking-label text-lime">{t("hero.eyebrow")}</p>
          <h1 id="hero-title" className="mt-6 max-w-5xl font-display text-[clamp(3.5rem,8vw,8rem)] leading-[0.9]">
            {t.rich("hero.title", { em: (chunks) => <em className="text-lime">{chunks}</em> })}
          </h1>
          <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
            <p className="max-w-xl text-lg">{t("hero.subtitle")}</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-3">
            <CalButton calLink={calLink} className={buttonClasses({ variant: "primary", size: "lg" })}>
              {t("cta.book")}
            </CalButton>
            <Link
              href="/work"
              className={`${buttonClasses({ variant: "secondary", size: "lg" })} border-cream! text-cream! [@media(hover:hover)_and_(pointer:fine)]:hover:bg-cream! [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink! focus-visible:outline-cream!`}
            >
              {t("cta.seeWork")}
            </Link>
          </div>
        </div>
        <PhoneStack reels={reels} videoSrc={videoSrc} posterSrc={posterSrc} />
      </div>
    </section>
  );
}
