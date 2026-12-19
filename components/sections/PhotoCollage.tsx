import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { Sticker } from "@/components/ui/Sticker";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import { mediaUrl } from "@/lib/media";
import type { AboutPhoto } from "@/lib/queries";

const positions = [
  "left-[6%] top-0 w-[62%] -rotate-5",
  "right-[3%] top-[28%] w-[46%] rotate-6",
  "left-[3%] bottom-0 w-[39%] rotate-3",
];

export function PhotoCollage({ photos, portrait }: { photos: AboutPhoto[]; portrait: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("about");
  return (
    <div className="relative aspect-[4/5]">
      {(photos.length ? photos : [undefined]).map((photo, i) => (
        <figure key={photo?.id ?? "portrait"}
          className={`absolute bg-white p-2 shadow-xl ${photos.length > 1 ? positions[i] : "top-[6%] left-[10%] w-4/5 -rotate-5"}`}>
          <div className="relative aspect-[4/5]">
            <Image src={mediaUrl(photo?.image_path, portrait)!} alt={photo ? pick(photo, "alt", locale).trim() || pick(photo, "caption", locale) : t("portraitAlt")}
              fill sizes="(min-width: 768px) 32vw, 75vw" className="object-cover" />
          </div>
          <span className={`absolute -top-2 left-1/3 h-6 w-1/3 -rotate-3 ${i === 1 ? "bg-magenta" : "bg-lime"}`} />
          <figcaption className="min-h-9 font-display text-lg italic">{photo && pick(photo, "caption", locale)}</figcaption>
        </figure>
      ))}
      <Sticker className="absolute top-2 right-0 border-2 border-ink" rotate={6}>{t("origin")}</Sticker>
    </div>
  );
}
