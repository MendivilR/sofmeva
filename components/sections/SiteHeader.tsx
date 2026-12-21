"use client";

import { clsx } from "clsx";
import NextLink from "next/link";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { LanguageSwitcher } from "@/components/ui/LanguageSwitcher";
import { CalButton } from "@/components/ui/CalButton";
import { Link } from "@/i18n/navigation";

const NAV = [
  { key: "work", href: "/#work" },
  { key: "services", href: "/#services" },
  { key: "about", href: "/#about" },
  { key: "contact", href: "/#contact" },
] as const;

export function SiteHeader({ calLink }: { calLink?: string | null }) {
  const t = useTranslations();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header
      data-solid={solid || undefined}
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-[background-color,color,box-shadow] duration-200 ease-out",
        solid ? "bg-cream text-ink shadow-[0_1px_0_0_var(--color-ink)]" : "bg-transparent text-cream",
      )}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:h-20 md:px-8">
        <NextLink
          href="/admin/login"
          prefetch={false}
          aria-label={t("nav.admin")}
          className="font-display text-xl leading-none md:text-2xl focus-visible:outline-3 focus-visible:outline-offset-3"
        >
          Sofia Mendivil
        </NextLink>

        <nav aria-label={t("nav.label")} className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  className="text-sm font-semibold uppercase tracking-label underline-offset-6 [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <LanguageSwitcher tone={solid ? "light" : "dark"} />
          <span className="hidden md:block">
            <CalButton calLink={calLink} className={buttonClasses({ variant: "primary", size: "sm" })}>
              {t("cta.book")}
            </CalButton>
          </span>
          <button
            type="button"
            className="inline-flex size-11 cursor-pointer items-center justify-center rounded-pill md:hidden focus-visible:outline-3 focus-visible:outline-offset-3"
            aria-expanded={open}
            aria-controls={menuId}
            aria-label={open ? t("nav.menuClose") : t("nav.menuOpen")}
            onClick={() => setOpen((v) => !v)}
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <div id={menuId} hidden={!open} className="border-t-2 border-ink bg-cream md:hidden">
        <nav aria-label={t("nav.label")}>
          <ul className="flex flex-col px-5 py-4">
            {NAV.map((item) => (
              <li key={item.key}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-12 items-center font-display text-2xl"
                >
                  {t(`nav.${item.key}`)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
