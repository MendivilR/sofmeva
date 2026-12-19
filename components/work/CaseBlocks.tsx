import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Project } from "@/lib/queries";

const blocks = ["challenge", "approach", "results"] as const;

export function CaseBlocks({ project }: { project: Project }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("case");
  return blocks.map((field) => {
    const body = pick(project, field, locale).trim();
    return body ? (
      <section key={field} className="grid gap-4 md:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-4xl">{t(field)}</h2>
        <p className="max-w-prose text-xl leading-relaxed whitespace-pre-line">{body}</p>
      </section>
    ) : null;
  });
}
