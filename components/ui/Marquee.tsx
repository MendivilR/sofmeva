import { clsx } from "clsx";

/**
 * Horizontal marquee. Pure CSS: the track is duplicated and translated by -50%.
 * Stops on hover and with prefers-reduced-motion (then it simply wraps).
 */
export function Marquee({
  items,
  separator = "✦",
  durationSeconds = 30,
  className,
}: {
  items: string[];
  separator?: string;
  durationSeconds?: number;
  className?: string;
}) {
  const renderItems = (offset: number) => items.flatMap((item, i) => [
    <span key={`i-${i}`}>{item}</span>,
    <span key={`s-${i}`} aria-hidden="true" className="px-6 font-display italic text-magenta-deep">
      {(offset + i) % 2 === 0 ? separator : "&"}
    </span>,
  ]);
  // An odd number of items needs a second pass to alternate across the loop.
  const sequence = (
    <>
      {renderItems(0)}
      {items.length % 2 === 1 && (
        <div className="contents motion-reduce:hidden">{renderItems(1)}</div>
      )}
    </>
  );

  return (
    <div className={clsx("group overflow-hidden", className)}>
      <p className="sr-only">{items.join(", ")}</p>
      <div
        aria-hidden="true"
        data-testid="marquee-track"
        className="flex w-max animate-marquee whitespace-nowrap [@media(hover:hover)_and_(pointer:fine)]:group-hover:[animation-play-state:paused] motion-reduce:animate-none motion-reduce:w-auto motion-reduce:flex-wrap motion-reduce:whitespace-normal"
        style={{ ["--marquee-duration" as string]: `${durationSeconds}s` }}
      >
        <div className="flex shrink-0 items-center motion-reduce:w-full motion-reduce:flex-wrap">{sequence}</div>
        <div className="flex shrink-0 items-center motion-reduce:hidden">{sequence}</div>
      </div>
    </div>
  );
}
