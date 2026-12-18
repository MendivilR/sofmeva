import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Testimonial } from "@/lib/queries";

/**
 * Magenta band (§8.1 row 9). Quotes are ≥ 24 px cream (large-text contrast);
 * small attribution text uses white, which reaches 4.5:1 on magenta.
 */
export function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const t = useTranslations("testimonials");
  const locale = useLocale() as Locale;
  if (testimonials.length === 0) return null;

  return (
    <section aria-labelledby="testimonials-title" className="bg-magenta py-24 text-cream md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="testimonials-title" className="font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-none">
          {t("title")}
        </h2>
        <ul className="mt-14 grid gap-12 md:grid-cols-3 md:gap-10">
          {testimonials.map((item) => (
            <li key={item.id}>
              <figure className="flex h-full flex-col border-t-2 border-cream/60 pt-8">
                <blockquote className="font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-snug italic">
                  <p>“{pick(item, "quote", locale)}”</p>
                </blockquote>
                <figcaption className="mt-8 text-base text-white">
                  <span className="font-semibold">{item.author_name}</span>
                  {item.author_role || item.company ? (
                    <span className="block">{[item.author_role, item.company].filter(Boolean).join(", ")}</span>
                  ) : null}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
