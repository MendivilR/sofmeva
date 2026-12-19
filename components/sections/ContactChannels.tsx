import { useTranslations } from "next-intl";
import type { SiteSettings } from "@/lib/queries";

export function ContactChannels({ settings }: { settings: SiteSettings | null }) {
  const t = useTranslations("contact");
  const links = [
    { label: t("book"), href: settings?.cal_link ? `https://cal.com/${settings.cal_link}` : "#contact" },
    { label: t("whatsapp"), href: settings?.whatsapp_number &&
      `https://wa.me/${settings.whatsapp_number}?text=${encodeURIComponent(t("waPrefill"))}` },
    { label: t("sms"), href: settings?.sms_number && `sms:${settings.sms_number}` },
    { label: t("email"), href: settings?.contact_email && `mailto:${settings.contact_email}?subject=Hello%20Sofia` },
  ];

  return (
    <ul className="mt-10 divide-y divide-cream/30 border-y border-cream/30">
      {links.map(({ label, href }) => href && (
        <li key={label}>
          <a href={href} target={href.startsWith("https:") ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex justify-between gap-4 py-4 text-lg font-bold hover:underline focus-visible:outline-cream">
            {label}<span aria-hidden="true">↗</span>
          </a>
        </li>
      ))}
    </ul>
  );
}
