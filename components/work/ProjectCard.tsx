import { clsx } from "clsx";
import Image from "next/image";
import { useLocale } from "next-intl";
import { HoverVideo } from "@/components/work/HoverVideo";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { ProjectWithCategory } from "@/lib/queries";

const ASPECT_CLASS: Record<string, string> = {
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
  "16:9": "aspect-video",
};

export function ProjectCard({
  project,
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
  aspect,
  className,
}: {
  project: ProjectWithCategory;
  sizes?: string;
  /** Overrides the project's own cover_aspect (e.g. for the editorial grid). */
  aspect?: string;
  className?: string;
}) {
  const locale = useLocale() as Locale;
  const title = pick(project, "title", locale);
  const category = project.category ? pick(project.category, "name", locale) : null;
  const cover = mediaUrl(project.cover_image_path);
  const video = mediaUrl(project.cover_video_path);

  return (
    <article data-card className={clsx("group", className)}>
      <Link
        href={`/work/${project.slug}`}
        className="block rounded-card focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-magenta"
      >
        <div
          className={clsx(
            "relative overflow-hidden rounded-card bg-ink/10",
            ASPECT_CLASS[aspect ?? project.cover_aspect] ?? ASPECT_CLASS["4:5"],
          )}
        >
          {cover ? (
            <Image
              src={cover}
              alt=""
              fill
              sizes={sizes}
              className="object-cover transition-transform duration-300 ease-out [@media(hover:hover)_and_(pointer:fine)]:group-hover:scale-[1.03]"
            />
          ) : null}
          {video ? <HoverVideo src={video} /> : null}
        </div>
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-sans text-xl leading-tight font-bold [font-stretch:112%]">{title}</h3>
          {category ? (
            <p className="shrink-0 text-sm font-semibold uppercase tracking-label text-magenta-deep">{category}</p>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
