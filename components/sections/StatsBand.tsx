import { useLocale, useTranslations } from "next-intl";
import { Counter } from "@/components/ui/Counter";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Stat } from "@/lib/queries";

export function StatsBand({ stats }: { stats: Stat[] }) {
  const t = useTranslations("stats");
  const locale = useLocale() as Locale;
  if (stats.length === 0) return null;

  return (
    <section aria-labelledby="stats-title" className="bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="stats-title" className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none text-lime">
          {t.rich("title", { em: (chunks) => <em>{chunks}</em> })}
        </h2>
        <dl className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.id} className="flex flex-col border-t border-cream/30 pt-6">
              <dt className="order-2 mt-3 text-base">{pick(stat, "label", locale)}</dt>
              <dd className="order-1 font-sans text-[clamp(3.5rem,7vw,5.5rem)] leading-none font-extrabold [font-stretch:125%]">
                <Counter value={stat.value} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
