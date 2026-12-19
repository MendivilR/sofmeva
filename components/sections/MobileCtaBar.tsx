"use client";

import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { CalButton } from "@/components/ui/CalButton";
import { TrackedLink } from "@/components/ui/TrackedLink";

/**
 * Fixed bottom bar for < 768 px. Appears once the hero (#hero) has scrolled out of view.
 * Pages without a hero show it after the first screen.
 */
export function MobileCtaBar({ calLink, whatsappHref }: { calLink?: string | null; whatsappHref?: string }) {
  const t = useTranslations();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("hero");
    if (hero) {
      const observer = new IntersectionObserver(([entry]) => setVisible(!entry.isIntersecting), {
        threshold: 0,
      });
      observer.observe(hero);
      return () => observer.disconnect();
    }
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      data-testid="mobile-cta-bar"
      aria-hidden={!visible}
      inert={!visible}
      className={clsx(
        "fixed inset-x-0 bottom-0 z-40 border-t-2 border-ink bg-lime px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] md:hidden",
        "transition-[transform,opacity] duration-250 ease-out motion-reduce:transition-opacity",
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-full opacity-0 motion-reduce:translate-y-0",
      )}
    >
      <div className="flex items-center gap-3">
        <CalButton calLink={calLink}
          className="inline-flex min-h-12 flex-1 items-center justify-center rounded-pill bg-ink px-6 text-sm font-semibold uppercase tracking-label text-lime transition-transform duration-150 ease-out active:scale-[0.97] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
        >
          {t("cta.book")}
        </CalButton>
        {whatsappHref ? (
          <TrackedLink
            event="cta_whatsapp"
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t("contact.whatsapp")}
            className="inline-flex size-12 shrink-0 items-center justify-center rounded-pill border-2 border-ink text-ink focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" fill="currentColor">
              <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.8-1.4.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2l-.4-.2Z" />
            </svg>
          </TrackedLink>
        ) : null}
      </div>
    </div>
  );
}
