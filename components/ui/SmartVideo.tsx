"use client";

import { useEffect, useRef, useState } from "react";

// Share slots across sections. A newly visible video can take a released slot.
const mobileQuery = "(max-width: 767px), (pointer: coarse)";
const candidates = new Map<HTMLVideoElement, number>();

function reconcile() {
  const mobile = matchMedia(mobileQuery).matches;
  const limit = mobile ? 2 : Infinity;
  const ranked = [...candidates].sort((a, b) => b[1] - a[1]);
  for (const [video] of ranked.slice(limit)) video.pause();
  for (const [video] of ranked.slice(0, limit)) {
    if (video.paused) video.play().catch(() => {});
  }
}

type Props = {
  src: string;
  poster?: string;
  className?: string;
  paused?: boolean;
  priority?: boolean;
  preview?: boolean;
  controls?: boolean;
};

export function SmartVideo({ src, poster, className, paused, priority, preview, controls }: Props) {
  const ref = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (controls) {
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) video.pause();
      });
      observer.observe(video);
      return () => {
        observer.disconnect();
        video.pause();
      };
    }
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const mobile = matchMedia(mobileQuery);
    const card = preview ? video.closest("[data-card]") : null;
    let ratio = 0;

    function update() {
      if (!video) return;
      const active = !card || !fine.matches || card.matches(":hover, :focus-within");
      if (!paused && ratio > 0 && active && !reduce.matches && !document.hidden && !document.querySelector("dialog[open]")) {
        candidates.set(video, ratio);
      } else {
        candidates.delete(video);
        video.pause();
        if (reduce.matches && video.currentTime > 0) video.load();
      }
      reconcile();
    }

    const observer = new IntersectionObserver(([entry]) => {
      ratio = entry.intersectionRatio;
      update();
    }, { threshold: [0, 0.01, 0.25, 0.5, 0.75, 1] });
    observer.observe(video);
    const events = ["pointerenter", "pointerleave", "focusin", "focusout"];
    events.forEach(event => card?.addEventListener(event, update));
    const sources = [reduce, mobile, fine];
    sources.forEach(source => source.addEventListener("change", update));
    document.addEventListener("visibilitychange", update);
    document.addEventListener("introchange", update);
    return () => {
      observer.disconnect();
      events.forEach(event => card?.removeEventListener(event, update));
      sources.forEach(source => source.removeEventListener("change", update));
      document.removeEventListener("visibilitychange", update);
      document.removeEventListener("introchange", update);
      candidates.delete(video);
      video.pause();
      reconcile();
    };
  }, [paused, preview, controls, src]);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      controls={controls}
      muted={!controls}
      loop={!controls}
      playsInline
      preload={priority ? "metadata" : "none"}
      aria-hidden={controls ? undefined : true}
      tabIndex={controls ? undefined : -1}
      data-testid={preview ? "card-video" : "smart-video"}
      onPlaying={() => setPlaying(true)}
      onPause={() => setPlaying(false)}
      className={`${priority ? "motion-reduce:opacity-0" : ""} ${className ?? ""} ${(preview || priority) && !playing && !paused ? "opacity-0" : ""}`}
    />
  );
}
