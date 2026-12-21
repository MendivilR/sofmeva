import { routing } from "@/i18n/routing";

export const defaultOgImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Sofia Mendivil · Social Media Marketer & Content Creator",
};

export function defaultSocialMetadata() {
  return {
    openGraph: {
      siteName: "Sofia Mendivil",
      type: "website" as const,
      images: [defaultOgImage],
    },
    twitter: { card: "summary_large_image" as const, images: [defaultOgImage.url] },
  };
}

export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://sofmeva.com";
}

export function localizedPath(locale: string, path: string) {
  if (locale === routing.defaultLocale) return path;
  return path === "/" ? "/" + locale : "/" + locale + path;
}

export function alternates(locale: string, path: string) {
  const base = siteUrl();
  const en = base + localizedPath("en", path);
  const es = base + localizedPath("es", path);
  return {
    canonical: locale === "es" ? es : en,
    languages: { en, es, "x-default": en },
  };
}
