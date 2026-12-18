"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";

/**
 * Card preview video (§10.3 ProjectCard): on devices with a fine pointer it plays while the
 * card (closest `[data-card]`) is hovered or focused; on touch devices it plays while in view.
 * Never plays with prefers-reduced-motion; the cover image underneath stays visible.
 */
export function HoverVideo({ src, className }: { src: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const video = ref.current;
    const card = video?.closest<HTMLElement>("[data-card]");
    if (!video || !card) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const play = () => {
      video.play().catch(() => {
        // Autoplay refused: keep showing the cover.
      });
    };
    const stop = () => {
      video.pause();
      setVisible(false);
    };

    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      card.addEventListener("pointerenter", play);
      card.addEventListener("pointerleave", stop);
      card.addEventListener("focusin", play);
      card.addEventListener("focusout", stop);
      return () => {
        card.removeEventListener("pointerenter", play);
        card.removeEventListener("pointerleave", stop);
        card.removeEventListener("focusin", play);
        card.removeEventListener("focusout", stop);
        video.pause();
      };
    }

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? play() : stop()), {
      threshold: 0.6,
    });
    observer.observe(video);
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      muted
      playsInline
      loop
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setVisible(true)}
      className={clsx(
        "absolute inset-0 size-full object-cover transition-opacity duration-200 ease-out",
        visible ? "opacity-100" : "opacity-0",
        className,
      )}
      data-testid="card-video"
    />
  );
}
