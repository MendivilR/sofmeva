import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { cache } from "react";
import { buttonClasses } from "@/components/ui/Button";
import { chipClasses } from "@/components/ui/Chip";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { CaseBlocks } from "@/components/work/CaseBlocks";
import { CaseHeader } from "@/components/work/CaseHeader";
import { MediaGallery } from "@/components/work/MediaGallery";
import { MetricsRow } from "@/components/work/MetricsRow";
import { ProjectPager } from "@/components/work/ProjectPager";
import { CalButton } from "@/components/ui/CalButton";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import { getProjectBySlug, getProjects, getSettings } from "@/lib/queries";
import { alternates, defaultOgImage, siteUrl } from "@/lib/seo";

type Props = { params: Promise<{ locale: Locale; slug: string }> };

const loadProject = cache(async (slug: string) => {
  const project = await getProjectBySlug(slug);
  if (!project) notFound();
  return project;
});

export async function generateStaticParams() {
  return (await getProjects()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = await loadProject(slug);
  const t = await getTranslations({ locale, namespace: "case" });
  const title = t("metaTitle", { title: pick(project, "title", locale) });
  const description = pick(project, "seo_description", locale).trim() || pick(project, "summary", locale);
  const cover = mediaUrl(project.cover_image_path);
  const image = cover ? new URL(cover, siteUrl()).href : defaultOgImage.url;
  return {
    title,
    description,
    alternates: alternates(locale, "/work/" + slug),
    openGraph: {
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", images: [image] },
  };
}

export default async function CasePage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const project = await loadProject(slug);
  const [projects, t, settings] = await Promise.all([getProjects(), getTranslations(), getSettings()]);
  const cover = mediaUrl(project.cover_image_path);
  const video = mediaUrl(project.cover_video_path);
  const mediaStyle = "mx-auto max-h-[80svh] w-full rounded-card bg-ink object-contain";

  return (
    <div className="bg-cream text-ink">
      <article className="mx-auto max-w-7xl space-y-14 px-5 py-32 md:space-y-20 md:px-8 md:pt-40">
        <CaseHeader project={project} />
        {video ? (
          <SmartVideo src={video} poster={cover} controls className={mediaStyle} />
        ) : cover && (
          <Image src={cover} alt={pick(project, "title", locale)} width={1600} height={900}
            sizes="(min-width: 1280px) 1216px, 100vw" preload className={`h-auto ${mediaStyle}`} />
        )}
        <MetricsRow metrics={project.metrics} />
        <CaseBlocks project={project} />
        <MediaGallery project={project} />
        {project.tools.length > 0 && (
          <section>
            <h2 className="mb-5 font-display text-4xl">{t("case.tools")}</h2>
            <ul className="flex flex-wrap gap-3">
              {project.tools.map((tool) => (
                <li key={tool} className={`${chipClasses(true)} cursor-default! active:scale-100!`}>{tool}</li>
              ))}
            </ul>
          </section>
        )}
        <ProjectPager projects={projects} slug={slug} />
        <section className="text-center">
          <h2 className="mb-6 font-display text-5xl md:text-7xl">{t("case.cta")}</h2>
          <CalButton calLink={settings?.cal_link} className={buttonClasses({ size: "lg" })}>{t("cta.book")}</CalButton>
        </section>
      </article>
    </div>
  );
}
