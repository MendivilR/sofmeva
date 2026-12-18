"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE_OUT = [0.23, 1, 0.32, 1] as const;

/**
 * Fade + 24 px rise when the element enters the viewport (§3.3: 400 ms, ease-out).
 * Reduced motion keeps the fade and drops the movement.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const reduce = useReducedMotion();
  const Component = motion[as];

  return (
    <Component
      className={className}
      initial={{ opacity: 0, transform: reduce ? "none" : "translateY(24px)" }}
      whileInView={{ opacity: 1, transform: reduce ? "none" : "translateY(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: reduce ? 0.2 : 0.4, delay, ease: EASE_OUT }}
    >
      {children}
    </Component>
  );
}
