import { HoverVideo } from "@/components/work/HoverVideo";
import { mediaUrl } from "@/lib/media";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Service } from "@/lib/queries";

function deliverables(service: Service, locale: Locale): string[] {
  return locale === "es" && service.deliverables_es.length > 0 ? service.deliverables_es : service.deliverables_en;
}

export function ServicesList({ services }: { services: Service[] }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-ink text-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="mb-5 text-sm font-bold uppercase tracking-label text-lime">{t("services.title")}</p>
        <h2 id="services-title" className="max-w-[14ch] font-display text-3xl md:text-4xl leading-none">
          {t.rich("services.heading", { em: chunks => <em className="text-lime">{chunks}</em> })}
        </h2>

        <ol className="mt-14 divide-y divide-cream/25 border-y border-cream/25">
          {services.map((service, index) => (
            <li key={service.id}>
              <article data-card tabIndex={service.preview_video_path ? 0 : undefined}
                className="service relative grid items-center gap-5 py-8 focus-visible:outline-lime md:grid-cols-[6%_1fr_36%]">
                <p aria-hidden="true" className="font-display text-2xl text-lime">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="text-[clamp(2rem,4vw,3.5rem)] leading-none font-extrabold">
                  {pick(service, "title", locale)}
                </h3>
                <div>
                  <p>{pick(service, "description", locale)}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {deliverables(service, locale).map((item, i) => (
                      <li key={`${i}-${item}`} className="rounded-pill border border-cream/40 px-3 py-1 text-sm">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
                {service.preview_video_path && (
                  <div className="service-preview pointer-events-none absolute left-[48%] z-10 aspect-[9/16] w-[14%] rotate-6 overflow-hidden rounded-[22px] border-2 border-white bg-ink">
                    <HoverVideo src={mediaUrl(service.preview_video_path)!} poster={mediaUrl(service.preview_poster_path)} />
                  </div>
                )}
              </article>
            </li>
          ))}
        </ol>
        <p className="mt-10 font-display text-xl italic">{t("services.note")}</p>
      </div>
    </section>
  );
}
