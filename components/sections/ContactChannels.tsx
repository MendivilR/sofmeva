import { useTranslations } from "next-intl";
import { CalButton } from "@/components/ui/CalButton";
import { TrackedLink } from "@/components/ui/TrackedLink";
import type { SiteSettings } from "@/lib/queries";
import { whatsappHref } from "@/lib/whatsapp";

const row = "flex w-full items-center justify-between gap-4 py-4 text-lg font-bold hover:underline focus-visible:outline-3 focus-visible:outline-cream";

export function ContactChannels({ settings }: { settings: SiteSettings | null }) {
  const t = useTranslations("contact");
  const links = [
    { event: "cta_whatsapp", label: t("whatsapp"), href: whatsappHref(settings?.whatsapp_number, t("waPrefill")) },
    { event: "cta_sms", label: t("sms"), href: settings?.sms_number && `sms:${settings.sms_number}` },
    { event: "cta_email", label: t("email"), href: settings?.contact_email && `mailto:${settings.contact_email}?subject=Hello%20Sofia` },
  ] as const;

  return (
    <ul className="mt-10 divide-y divide-cream/30 border-y border-cream/30">
      <li>
        <CalButton calLink={settings?.cal_link} className={row}>
          {t("book")}<span aria-hidden="true">↗</span>
        </CalButton>
      </li>
      {links.map(({ event, label, href }) => href && (
        <li key={event}>
          <TrackedLink
            event={event}
            href={href}
            target={event === "cta_whatsapp" ? "_blank" : undefined}
            rel={event === "cta_whatsapp" ? "noopener noreferrer" : undefined}
            className={row}
          >
            {label}<span aria-hidden="true">↗</span>
          </TrackedLink>
        </li>
      ))}
    </ul>
  );
}
