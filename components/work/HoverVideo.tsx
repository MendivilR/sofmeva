import Image from "next/image";
import { SmartVideo } from "@/components/ui/SmartVideo";

export function HoverVideo({ src, poster }: { src: string; poster?: string }) {
  return (
    <>
      {poster && <Image src={poster} alt="" fill sizes="(min-width: 1280px) 170px, 14vw" className="object-cover" />}
      <SmartVideo preview src={src}
        className="absolute inset-0 size-full object-cover motion-safe:transition-opacity duration-200 ease-out" />
    </>
  );
}
