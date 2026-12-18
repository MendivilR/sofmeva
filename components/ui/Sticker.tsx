import { clsx } from "clsx";
import type { HTMLAttributes } from "react";

type StickerProps = HTMLAttributes<HTMLSpanElement> & {
  /** Rotation in degrees. §3.3 default is −4°. */
  rotate?: number;
};

export function Sticker({ rotate = -4, className, style, children, ...props }: StickerProps) {
  return (
    <span
      className={clsx(
        "inline-block rounded-pill bg-lime px-4 py-2 font-sans text-sm font-bold uppercase tracking-label text-ink",
        className,
      )}
      style={{ transform: `rotate(${rotate}deg)`, ...style }}
      {...props}
    >
      {children}
    </span>
  );
}
