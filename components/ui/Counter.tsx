"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { formatStatValue, parseStatValue } from "@/lib/counter";

const subscribe = () => () => {};

/** Animates "7M+" as 0 → 7 + "M+" when it scrolls into view. Reduced motion shows the final value. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  // false on the server and during hydration, true afterwards.
  const hydrated = useSyncExternalStore(subscribe, () => true, () => false);
  const parts = parseStatValue(value);
  const [progress, setProgress] = useState<number | null>(null);

  useEffect(() => {
    if (!parts || reduce !== false || !inView) return;
    const controls = animate(0, parts.number, {
      duration: 1.2,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: setProgress,
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- parts is derived from value
  }, [inView, reduce, value]);

  // SSR / no-JS / reduced motion show the final value. Once hydrated with motion allowed, start at 0
  // so the number doesn't flash final → 0 → final when it scrolls in.
  let display = value;
  if (parts && reduce === false && hydrated) display = formatStatValue(parts, progress ?? 0);

  return (
    <span ref={ref} className={className}>
      {/* Screen readers always get the final value. */}
      <span className="sr-only">{value}</span>
      <span aria-hidden="true" className="tabular-nums">
        {display}
      </span>
    </span>
  );
}
