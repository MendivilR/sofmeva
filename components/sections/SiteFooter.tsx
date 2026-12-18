import { useTranslations } from "next-intl";

type SocialLink = { label: string; href: string };

export function SiteFooter({ email, social = [] }: { email?: string | null; social?: SocialLink[] }) {
  const t = useTranslations("footer");
  const year = new Date().getFullYear();

  return (
    <footer className="bg-ink text-cream">
      <div className="mx-auto max-w-7xl px-5 pt-20 pb-28 md:px-8 md:pb-16">
        <p className="font-display text-[clamp(3.5rem,14vw,10rem)] leading-[0.9]">Sofia Mendivil</p>
        <p className="mt-6 font-display text-xl italic text-lime">{t("tagline")}</p>

        <div className="mt-12 grid gap-8 border-t border-cream/30 pt-8 md:grid-cols-3">
          <p className="text-base">{t("location")}</p>
          {email ? (
            <a href={`mailto:${email}`} className="text-base underline underline-offset-4">
              {email}
            </a>
          ) : (
            <span />
          )}
          {social.length > 0 ? (
            <ul aria-label={t("social")} className="flex flex-wrap gap-4 md:justify-end">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-semibold uppercase tracking-label underline-offset-4 [@media(hover:hover)_and_(pointer:fine)]:hover:underline"
                  >
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </div>

        <p className="mt-12 text-sm text-cream/70">{t("rights", { year })}</p>
      </div>
    </footer>
  );
}
