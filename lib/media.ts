/**
 * Resolves a media path to a URL.
 * - Paths starting with "/" are local files in /public (placeholders).
 * - Anything else is an object path in the public Supabase Storage bucket "media".
 */
export function mediaUrl(path: string | null | undefined, fallback?: string): string | undefined {
  if (!path) return fallback;
  if (path.startsWith("/") || /^https?:\/\//.test(path)) return path;
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return fallback;
  return `${base.replace(/\/$/, "")}/storage/v1/object/public/media/${path.split("/").map(encodeURIComponent).join("/")}`;
}

export const PLACEHOLDERS = {
  heroPoster: "/placeholders/hero-poster.jpg",
  heroVideo: "/placeholders/hero-loop.mp4",
  aboutPortrait: "/placeholders/about-portrait.jpg",
} as const;
