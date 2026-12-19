import { useLocale, useTranslations } from "next-intl";
import { chipClasses } from "@/components/ui/Chip";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Category } from "@/lib/queries";

export function CategoryFilter({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug: string | undefined;
}) {
  const locale = useLocale() as Locale;
  const t = useTranslations("work");
  const filters = [
    { slug: undefined, label: t("filterAll") },
    ...categories.map((row) => ({ slug: row.slug, label: pick(row, "name", locale) })),
  ];

  return (
    <nav aria-label={t("filterLabel")} className="my-10 flex flex-wrap gap-3">
      {filters.map(({ slug, label }) => {
        const active = slug === activeSlug;
        return (
          <Link
            key={slug ?? ""}
            href={slug ? { pathname: "/work", query: { category: slug } } : "/work"}
            aria-current={active ? "page" : undefined}
            className={chipClasses(active)}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
