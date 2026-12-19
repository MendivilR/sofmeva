"use client";

import { clsx } from "clsx";
import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { getPathname, usePathname } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";

export function LanguageSwitcher({
  className,
  tone = "light",
}: {
  className?: string;
  /** "light" on cream backgrounds, "dark" on ink backgrounds. */
  tone?: "light" | "dark";
}) {
  const t = useTranslations("lang");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function switchTo(next: Locale) {
    if (next === locale || isPending) return;
    // Read the query at click time so static pages need no Suspense boundary.
    const query = window.location.search;
    // Build the final URL ourselves ("/" for English, "/es/..." for Spanish) instead of letting
    // the router go through "/en" and a proxy redirect, which races with link prefetching.
    const target = `${getPathname({ href: pathname, locale: next })}${query}`;
    startTransition(() => {
      router.replace(target, { scroll: false });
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
            aria-disabled={isPending || undefined}
            onClick={() => switchTo(code)}
            className={clsx(
              "min-h-11 min-w-11 cursor-pointer rounded-pill px-3 text-sm font-semibold uppercase tracking-label",
              "transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
              tone === "light" ? "focus-visible:outline-ink" : "focus-visible:outline-cream",
              "focus-visible:outline-3 focus-visible:outline-offset-3",
              tone === "light"
                ? active
                  ? "bg-ink text-cream"
                  : "text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white"
                : active
                  ? "bg-cream text-ink"
                  : "text-cream [@media(hover:hover)_and_(pointer:fine)]:hover:underline",
            )}
          >
            <span aria-hidden="true">{code.toUpperCase()}</span>
            <span className="sr-only">{t(code)}</span>
          </button>
        );
      })}
    </nav>
  );
}
