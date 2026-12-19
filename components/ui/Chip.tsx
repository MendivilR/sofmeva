import { clsx } from "clsx";
import type { ButtonHTMLAttributes } from "react";

type ChipProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  active?: boolean;
};

export function chipClasses(active: boolean) {
  return clsx(
    "inline-flex min-h-11 cursor-pointer items-center rounded-pill border-2 px-4 font-sans text-sm font-semibold uppercase tracking-label",
    "transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.97]",
    "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-ink",
    active
      ? "border-ink bg-ink text-cream"
      : "border-ink bg-transparent text-ink [@media(hover:hover)_and_(pointer:fine)]:hover:bg-white",
  );
}

export function Chip({ active = false, className, type, children, ...props }: ChipProps) {
  return (
    <button
      type={type ?? "button"}
      aria-pressed={active}
      data-active={active || undefined}
      className={clsx(chipClasses(active), className)}
      {...props}
    >
      {children}
    </button>
  );
}
