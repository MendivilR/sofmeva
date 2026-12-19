import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { Project } from "@/lib/queries";

export function ProjectPager({ projects, slug }: { projects: Project[]; slug: string }) {
  const t = useTranslations("case");
  const index = projects.findIndex((project) => project.slug === slug);
  const prev = projects[index - 1];
  const next = index >= 0 && projects[index + 1];
  const style = "py-3 font-bold underline underline-offset-4 focus-visible:outline-ink";

  return (
    <nav aria-label={t("pager")} className="flex flex-wrap justify-between gap-4 border-y border-ink py-4">
      {prev && <Link className={style} href={`/work/${prev.slug}`}>{t("prev")}</Link>}
      <Link className={style} href="/work">{t("back")}</Link>
      {next && <Link className={style} href={`/work/${next.slug}`}>{t("next")}</Link>}
    </nav>
  );
}
