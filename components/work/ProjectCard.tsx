import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Sticker } from "@/components/ui/Sticker";
import { HoverVideo } from "@/components/work/HoverVideo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { ProjectWithCategory } from "@/lib/queries";

export function ProjectCard({ project, number, sizes }: { sizes?: string; project: ProjectWithCategory; number: number }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("work");
  const cover = mediaUrl(project.cover_image_path);
  const video = mediaUrl(project.cover_video_path);
  const first = Array.isArray(project.metrics) ? project.metrics[0] : null;
  const metric = first && typeof first === "object" && !Array.isArray(first) && typeof first.value === "string"
    ? {
        value: first.value,
        label_en: typeof first.label_en === "string" ? first.label_en : "",
        label_es: typeof first.label_es === "string" ? first.label_es : "",
      }
    : null;

  return (
    <article data-card className="h-full">
      <Link href={`/work/${project.slug}`}
        className="relative flex h-full flex-col justify-between overflow-hidden rounded-card bg-ink p-5 text-white focus-visible:outline-magenta">
        {cover && <Image src={cover} alt="" fill sizes={sizes ?? "(min-width: 1280px) 390px, (min-width: 1024px) 32vw, (min-width: 768px) 46vw, calc(100vw - 40px)"} className="object-cover" />}
        {video && <HoverVideo src={video} />}
        <div className="absolute inset-0 bg-linear-to-t from-ink via-transparent to-ink/65" />
        <div className="relative flex items-start justify-between gap-2">
          <span aria-hidden="true" className="font-display text-3xl md:text-4xl">{String(number).padStart(2, "0")}</span>
          {metric && <Sticker>{metric.value} {pick(metric, "label", locale)}</Sticker>}
        </div>
        {video && <span className="project-play absolute top-1/2 left-1/2 grid size-20 -translate-1/2 place-items-center rounded-pill bg-magenta text-sm font-bold uppercase text-white">
          ▶ {t("play")}
        </span>}
        <div className="relative">
          <h3 className="text-xl font-extrabold">{pick(project, "title", locale)}</h3>
          {project.category && <p className="text-sm font-bold uppercase tracking-label">{pick(project.category, "name", locale)}</p>}
        </div>
      </Link>
    </article>
  );
}
