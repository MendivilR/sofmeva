import Image from "next/image";
import { useTranslations } from "next-intl";
import { mediaUrl } from "@/lib/media";
import type { BrandLogo } from "@/lib/queries";

export function LogoStrip({ logos }: { logos: BrandLogo[] }) {
  const t = useTranslations("logos");
  if (logos.length === 0) return <section id="logos" />;

  return (
    <section id="logos" aria-labelledby="logos-title" className="bg-cream py-16">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <h2 id="logos-title" className="text-sm font-semibold uppercase tracking-label text-muted">
          {t("title")}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-px border-2 border-ink bg-ink sm:grid-cols-3 lg:grid-cols-6">
          {logos.map((logo) => {
            const src = logo.is_placeholder ? undefined : mediaUrl(logo.logo_path);
            const content = src ? (
              <Image src={src} alt={logo.name} width={160} height={64} className="h-10 w-auto object-contain" unoptimized={src.endsWith(".svg")} />
            ) : (
              // Placeholder logos (§B7) render the brand name until real files arrive.
              <span className="font-display text-xl text-muted">{logo.name}</span>
            );
            return (
              <li key={logo.id} className="flex min-h-24 items-center justify-center bg-cream px-4">
                {logo.url && src ? (
                  <a href={logo.url} target="_blank" rel="noopener noreferrer">
                    {content}
                  </a>
                ) : (
                  content
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
