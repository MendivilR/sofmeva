"use client";

import { getCalApi } from "@calcom/embed-react";
import { track } from "@vercel/analytics";
import { useEffect, type ReactNode } from "react";
import { Link, usePathname } from "@/i18n/navigation";

type Props = {
  calLink?: string | null;
  className?: string;
  children: ReactNode;
};

export function CalButton({ calLink, className, children }: Props) {
  const pathname = usePathname();

  useEffect(() => {
    if (!calLink?.trim()) return;
    async function configure() {
      const cal = await getCalApi({ namespace: "intro" });
      cal("ui", {
        theme: "light",
        cssVarsPerTheme: {
          light: { "cal-brand": "#E6007E" },
          dark: { "cal-brand": "#E6007E" },
        },
        hideEventTypeDetails: false,
      });
    }
    void configure();
  }, [calLink]);

  const props = { className, onClick: () => track("cta_book") };
  if (!calLink?.trim()) {
    return pathname === "/" ? (
      <a href="#contact" {...props}>{children}</a>
    ) : (
      <Link href="/#contact" {...props}>{children}</Link>
    );
  }

  return (
    <button
      type="button"
      data-cal-namespace="intro"
      data-cal-link={calLink}
      data-cal-config='{"layout":"month_view"}'
      {...props}
    >
      {children}
    </button>
  );
}
