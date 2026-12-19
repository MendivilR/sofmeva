"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { PhoneFrame } from "@/components/ui/PhoneFrame";
import { Sticker } from "@/components/ui/Sticker";
import type { Reel } from "@/lib/queries";

const positions = [
  "relative z-10 mx-auto w-[68%] md:w-[46%]",
  "absolute top-[12%] left-0 hidden w-[41%] -rotate-8 md:block",
  "absolute top-[18%] right-0 hidden w-[41%] rotate-7 md:block",
];

export function PhoneStack({ reels, videoSrc, posterSrc }: {
  reels: Reel[];
  videoSrc: string;
  posterSrc: string;
}) {
  const t = useTranslations("hero");
  const [paused, setPaused] = useState(false);
  return (
    <div className="relative mx-auto w-full max-w-sm pb-16 md:max-w-xl">
      {(reels.length ? reels : [undefined]).map((reel, i) => (
        <div key={reel?.id ?? "fallback"} className={positions[i]}>
          <PhoneFrame reel={reel} central={!i} videoSrc={videoSrc} posterSrc={posterSrc} paused={paused} />
        </div>
      ))}
      <Sticker rotate={-12} className="absolute top-0 left-1 z-20 grid! size-24 place-items-center text-center">{t("sticker")}</Sticker>
      <Sticker className="absolute bottom-4 left-1/3 z-20 border-2 border-white bg-magenta! text-white!">{t("languages")}</Sticker>
      <button type="button" aria-label={paused ? t("play") : t("pause")} onClick={() => setPaused(!paused)}
        className="absolute right-3 bottom-2 z-20 size-12 rounded-pill border-2 border-cream bg-ink focus-visible:outline-cream motion-reduce:hidden">
        {paused ? "▶" : "Ⅱ"}
      </button>
    </div>
  );
}
