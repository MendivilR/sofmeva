import { useTranslations } from "next-intl";

export function SkipLink() {
  const t = useTranslations();
  return (
    <a
      href="#main"
      className="sr-only z-50 rounded-pill bg-lime px-5 py-3 text-sm font-semibold uppercase tracking-label text-ink focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
    >
      {t("skip")}
    </a>
  );
}
