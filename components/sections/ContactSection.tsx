import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Service, SiteSettings } from "@/lib/queries";
import { ContactChannels } from "./ContactChannels";
import { ContactForm } from "@/components/sections/Deferred";

export function ContactSection({ settings, services }: { settings: SiteSettings | null; services: Service[] }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("contact");
  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-20 bg-ink py-24 text-cream md:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 md:px-8 lg:grid-cols-2 lg:gap-24">
        <div>
          <p className="mb-5 text-sm font-bold uppercase tracking-label">{t("eyebrow")}</p>
          <h2 id="contact-title" className="font-display text-3xl leading-none md:text-4xl">{t("title")}</h2>
          <p className="mt-6 text-lg">{t("subtitle")}</p>
          <ContactChannels settings={settings} />
        </div>
        <ContactForm locale={locale} services={services.map(service => ({
          slug: service.slug, title: pick(service, "title", locale),
        }))} />
      </div>
    </section>
  );
}
