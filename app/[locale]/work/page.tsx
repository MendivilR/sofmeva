import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { buttonClasses } from "@/components/ui/Button";
import { CategoryFilter } from "@/components/work/CategoryFilter";
import { WorkGrid } from "@/components/work/WorkGrid";
import { Link } from "@/i18n/navigation";
import { getCategories, getProjects } from "@/lib/queries";

type WorkProps = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ category?: string | string[] }>;
};

export async function generateMetadata({ params }: WorkProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "work" });
  return { title: t("metaTitle"), description: t("metaDescription") };
}

export default async function WorkPage({ params, searchParams }: WorkProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { category } = await searchParams;
  const slug = Array.isArray(category) ? category[0] : category;
  const [t, categories, projects] = await Promise.all([
    getTranslations("work"),
    getCategories(),
    slug === "" ? [] : getProjects(slug),
  ]);

  return (
    <div className="bg-cream text-ink">
      <div className="mx-auto max-w-7xl px-5 py-32 md:px-8 md:pt-40">
        <h1 className="font-display text-[clamp(3rem,8vw,7rem)] leading-none">
          {t("pageTitle")}
        </h1>
        <p className="mt-5 text-lg md:text-xl">{t("pageIntro")}</p>
        <CategoryFilter categories={categories} activeSlug={slug} />
        {projects.length ? (
          <WorkGrid projects={projects} />
        ) : (
          <p className="py-16 text-center text-xl">{t("empty")}</p>
        )}
        <div className="mt-16 text-center">
          <Link href="/#contact" className={buttonClasses({ size: "lg" })}>
            {t("endCta")}
          </Link>
        </div>
      </div>
    </div>
  );
}
