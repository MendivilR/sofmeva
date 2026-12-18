"use client";

import { clsx } from "clsx";
import { useEffect, useRef, useState } from "react";

type SmartVideoProps = {
  src: string;
  poster?: string;
  className?: string;
  /** Decorative background videos are hidden from assistive tech. */
  decorative?: boolean;
  /** Labels for an optional pause/play toggle (WCAG 2.2.2). Omit to render no toggle. */
  controlsLabel?: { pause: string; play: string };
  controlsClassName?: string;
};

function prefersReducedMotion() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Muted, inline, looping video that plays only while in the viewport.
 * With prefers-reduced-motion it never plays and shows the poster instead.
 */
export function SmartVideo({
  src,
  poster,
  className,
  decorative = true,
  controlsLabel,
  controlsClassName,
}: SmartVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(media.matches);
    update();
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (reduced || userPaused) {
      video.pause();
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !prefersReducedMotion()) {
          video.play().catch(() => {
            // Autoplay can be refused (e.g. data saver); the poster stays visible.
          });
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [reduced, userPaused]);

  return (
    <>
      <video
        ref={ref}
        className={clsx("object-cover", className)}
        src={src}
        poster={poster}
        muted
        playsInline
        loop
        preload={reduced ? "none" : "metadata"}
        aria-hidden={decorative || undefined}
        tabIndex={decorative ? -1 : undefined}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        data-testid="smart-video"
      />
      {controlsLabel && !reduced ? (
        <button
          type="button"
          onClick={() => setUserPaused((v) => !v)}
          aria-label={playing ? controlsLabel.pause : controlsLabel.play}
          className={clsx(
            "inline-flex size-11 cursor-pointer items-center justify-center rounded-pill border-2 border-cream text-cream",
            "transition-[background-color,color,transform] duration-150 ease-out active:scale-[0.97]",
            "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-cream",
            "[@media(hover:hover)_and_(pointer:fine)]:hover:bg-cream [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink",
            controlsClassName,
          )}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="currentColor">
            {playing ? <path d="M7 5h4v14H7zM13 5h4v14h-4z" /> : <path d="M8 5v14l11-7z" />}
          </svg>
        </button>
      ) : null}
    </>
  );
}
