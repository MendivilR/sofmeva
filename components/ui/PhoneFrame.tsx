import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { Reel } from "@/lib/queries";
import { SmartVideo } from "./SmartVideo";

export function PhoneFrame({ reel, videoSrc, posterSrc, central, paused }: {
  reel?: Reel;
  videoSrc: string;
  posterSrc: string;
  central: boolean;
  paused: boolean;
}) {
  const t = useTranslations("hero");
  const locale = useLocale() as Locale;
  const poster = mediaUrl(reel?.poster_path, posterSrc)!;
  return (
    <div data-reel={reel?.id} data-central={central}
      className="relative aspect-[9/16] overflow-hidden rounded-[34px] border-[6px] border-ink bg-ink text-white shadow-2xl">
      {central && <Image src={poster} alt="" fill sizes="(min-width: 768px) min(23vw, 280px), calc(68vw - 39px)" preload fetchPriority="high" className="object-cover" />}
      <SmartVideo src={mediaUrl(reel?.video_path, videoSrc)!} paused={paused} priority={central}
        poster={central ? undefined : poster} className="absolute inset-0 size-full object-cover" />
      {reel && <>
        <span className="absolute top-4 left-3 rounded-pill bg-ink/80 px-2 text-sm font-bold uppercase">{reel.platform}</span>
        <p className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-4 pt-16 pb-5 text-sm">
          <strong className="block">{t("handle")}</strong>{pick(reel, "caption", locale)}
        </p>
      </>}
    </div>
  );
}
