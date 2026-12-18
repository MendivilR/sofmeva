"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { formatStatValue, parseStatValue } from "@/lib/counter";

/** Animates "7M+" as 0 → 7 + "M+" when it scrolls into view. Reduced motion shows the final value. */
export function Counter({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const reduce = useReducedMotion();
  const parts = parseStatValue(value);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!parts || reduce || !inView) return;
    const controls = animate(0, parts.number, {
      duration: 1.2,
      ease: [0.23, 1, 0.32, 1],
      onUpdate: (n) => setDisplay(formatStatValue(parts, n)),
    });
    return () => controls.stop();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- parts is derived from value
  }, [inView, reduce, value]);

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
