"use client";

import { clsx } from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function LanguageSwitcher({ className }: { className?: string }) {
  const t = useTranslations("lang");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale || isPending) return;
    // Read the query at click time so static pages need no Suspense boundary.
    const query = window.location.search;
    const href = `${pathname}${query}`;
    startTransition(() => {
      router.replace(href, { locale: next, scroll: false });
    });
  }

  return (
    <nav aria-label={t("label")} className={clsx("inline-flex items-center gap-1", className)}>
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-current={active ? "true" : undefined}
            aria-label={t(code)}
            aria-disabled={isPending || undefined}
            onClick={() => switchTo(code)}
            className={clsx(
              "min-h-11 min-w-11 cursor-pointer rounded-pill px-3 text-sm font-semibold uppercase tracking-label",
              "transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
              "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
              active ? "bg-ink text-cream" : "text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white",
            )}
          >
            {code}
          </button>
        );
      })}
    </nav>
  );
}
