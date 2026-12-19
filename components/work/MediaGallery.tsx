import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { Embed } from "@/components/ui/Embed";
import { Lightbox } from "@/components/ui/Lightbox";
import { SmartVideo } from "@/components/ui/SmartVideo";
import { mediaUrl } from "@/lib/media";
import type { ProjectDetail } from "@/lib/queries";

export function MediaGallery({ project }: { project: ProjectDetail }) {
  const locale = useLocale() as Locale;
  if (!project.media.length) return null;

  return (
    <div className="grid items-start gap-8 md:grid-cols-2">
      {project.media.map((media) => {
        const caption = pick(media, "caption", locale).trim();
        const alt = pick(media, "alt", locale).trim() || caption || pick(project, "title", locale);
        const src = mediaUrl(media.storage_path);
        const poster = mediaUrl(media.poster_path);
        let content;
        if (media.kind === "image" && src) {
          content = <Lightbox src={src} alt={alt} />;
        } else if (media.kind === "video" && src) {
          content = <SmartVideo src={src} poster={poster} controls className="w-full rounded-card" />;
        } else if (media.kind === "embed" && media.embed_url) {
          content = <Embed url={media.embed_url} poster={poster ?? mediaUrl(project.cover_image_path)} title={alt} />;
        } else {
          return null;
        }
        return (
          <figure key={media.id}>
            {content}
            {caption && <figcaption className="mt-3 text-sm">{caption}</figcaption>}
          </figure>
        );
      })}
    </div>
  );
}
