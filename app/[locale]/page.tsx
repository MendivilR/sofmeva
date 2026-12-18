import { useTranslations } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { use } from "react";

// Provisional home: a minimal hero so the layout (header, mobile bar) has something to sit on.
// The real sections arrive in steps 06–07.
export default function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = use(params);
  setRequestLocale(locale);
  const t = useTranslations("hero");

  return (
    <>
      <section id="hero" className="flex min-h-svh items-end bg-ink text-cream">
        <div className="mx-auto w-full max-w-7xl px-5 pt-32 pb-20 md:px-8">
          <p className="text-sm uppercase tracking-label text-lime">{t("eyebrow")}</p>
          <h1 className="mt-6 font-display text-3xl md:text-5xl">
            {t.rich("title", { em: (chunks) => <em className="text-lime">{chunks}</em> })}
          </h1>
          <p className="mt-6 max-w-2xl text-lg">{t("subtitle")}</p>
        </div>
      </section>
      <section id="contact" className="min-h-svh bg-cream" />
    </>
  );
}
