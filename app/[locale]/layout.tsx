import type { Metadata } from "next";
import { hasLocale, NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Analytics } from "@vercel/analytics/next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { MobileCtaBar } from "@/components/sections/MobileCtaBar";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { SkipLink } from "@/components/ui/SkipLink";
import { routing } from "@/i18n/routing";
import { fontVariables } from "@/lib/fonts";
import { getSettings } from "@/lib/queries";
import { siteUrl } from "@/lib/seo";
import { whatsappHref } from "@/lib/whatsapp";
import "../globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: "Sofia Mendivil",
  openGraph: {
    siteName: "Sofia Mendivil",
    type: "website",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Sofia Mendivil · Social Media Marketer & Content Creator",
      },
    ],
  },
  twitter: { card: "summary_large_image", images: ["/opengraph-image"] },
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  const settings = await getSettings();
  const t = await getTranslations("contact");

  return (
    <html lang={locale} className={fontVariables}>
      <body>
        <NextIntlClientProvider>
          <SkipLink />
          <SiteHeader calLink={settings?.cal_link} />
          <main id="main" tabIndex={-1} className="focus:outline-none">
            {children}
          </main>
          <SiteFooter />
          <MobileCtaBar
            calLink={settings?.cal_link}
            whatsappHref={whatsappHref(settings?.whatsapp_number, t("waPrefill"))}
          />
        </NextIntlClientProvider>
        <Analytics />
      </body>
    </html>
  );
}
