import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { Sticker } from "@/components/ui/Sticker";
import type { ProjectWithCategory } from "@/lib/queries";

export function CaseHeader({ project }: { project: ProjectWithCategory }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("case");
  const fields = [
    ["client", project.client],
    ["year", project.year],
    ["platforms", project.platforms.join(", ")],
    ["role", pick(project, "role", locale)],
  ] as const;

  return (
    <header>
      {project.category && <Sticker>{pick(project.category, "name", locale)}</Sticker>}
      <h1 className="my-8 font-display text-[clamp(3rem,9vw,8rem)] leading-none wrap-anywhere">
        {pick(project, "title", locale)}
      </h1>
      <dl className="flex flex-wrap gap-x-12 gap-y-5">
        {fields.map(([key, value]) => value ? (
          <div key={key}>
            <dt className="text-sm font-bold uppercase tracking-label">{t(key)}</dt>
            <dd className="text-xl">{value}</dd>
          </div>
        ) : null)}
      </dl>
    </header>
  );
}
