"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { signOut } from "@/lib/actions/auth";

const screens = [
  ["Dashboard", "/admin"],
  ["Projects", "/admin/projects"],
  ["Messages", "/admin/messages"],
  ["Services", "/admin/services"],
  ["Stats", "/admin/stats"],
  ["Testimonials", "/admin/testimonials"],
  ["Logos", "/admin/logos"],
  ["Categories", "/admin/categories"],
  ["Reels", "/admin/reels"],
  ["About photos", "/admin/about-photos"],
  ["Settings", "/admin/settings"],
] as const;

export function AdminShell({ email, children }: { email: string; children: ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="min-h-dvh md:grid md:grid-cols-[15rem_minmax(0,1fr)]">
      <aside className="bg-ink text-cream">
        <nav aria-label="Admin" className="flex gap-1 overflow-x-auto p-3 md:flex-col md:p-6">
          {screens.map(([label, href]) => {
            const active = pathname === href || (href !== "/admin" && pathname.startsWith(href + "/"));
            return (
              <Link
                key={href}
                href={href}
                prefetch={false}
                aria-current={active ? "page" : undefined}
                className="rounded-pill px-4 py-2 whitespace-nowrap hover:underline focus-visible:outline-cream aria-[current=page]:bg-lime aria-[current=page]:text-ink"
              >
                {label}
              </Link>
            );
          })}
        </nav>
      </aside>
      <div>
        <header className="flex flex-wrap items-center gap-4 border-b-2 border-ink p-5 text-sm">
          <span className="mr-auto break-all">{email}</span>
          <Link className="underline underline-offset-4" href="/">View site</Link>
          <form action={signOut}>
            <button className="rounded-pill border-2 border-ink px-4 py-2 hover:bg-lime">
              Log out
            </button>
          </form>
        </header>
        <main className="p-6 md:p-10">{children}</main>
      </div>
    </div>
  );
}
