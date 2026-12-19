import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Service } from "@/lib/queries";

function deliverables(service: Service, locale: Locale): string[] {
  return locale === "es" && service.deliverables_es.length > 0 ? service.deliverables_es : service.deliverables_en;
}

export function ServicesGrid({ services }: { services: Service[] }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;

  return (
    <section id="services" aria-labelledby="services-title" className="scroll-mt-20 bg-cream py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="services-title" className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none">
          {t("services.title")}
        </h2>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {/* Without services only the note shows, so the #services nav anchor still has a target. */}
          {services.map((service, index) => (
            <li key={service.id} className="flex">
              <article className="flex w-full flex-col rounded-card border-2 border-ink bg-white p-6 md:p-8">
                <p aria-hidden="true" className="font-display text-5xl leading-none text-magenta">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-6 font-sans text-2xl leading-tight font-bold [font-stretch:112%]">
                  {pick(service, "title", locale)}
                </h3>
                <p className="mt-3 text-base text-muted">{pick(service, "description", locale)}</p>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {deliverables(service, locale).map((item, i) => (
                    <li key={`${i}-${item}`} className="rounded-pill border border-ink/20 px-3 py-1 text-sm">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
          <li className="flex items-center rounded-card border-2 border-dashed border-ink p-6 md:p-8">
            <p className="font-display text-2xl leading-snug italic">{t("services.note")}</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
