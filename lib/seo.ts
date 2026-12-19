export function siteUrl() {
  return process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://sofmeva.com";
}

export function localizedPath(locale: string, path: string) {
  if (locale !== "es") return path;
  return path === "/" ? "/es" : "/es" + path;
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
