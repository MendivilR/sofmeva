import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";

export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("hero");

  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      <LanguageSwitcher />
      <p className="mt-12 text-sm uppercase tracking-label text-muted">{t("eyebrow")}</p>
      <h1 className="mt-4 font-display text-3xl md:text-4xl">
        {t.rich("title", { em: (chunks) => <em className="text-magenta">{chunks}</em> })}
      </h1>
      <p className="mt-6 max-w-2xl text-lg">{t("subtitle")}</p>
    </main>
  );
}
