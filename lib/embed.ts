type EmbedSource = { provider: "youtube" | "tiktok"; id: string; src: string };

export function parseEmbed(url: string): EmbedSource | null {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return null;
  }
  if (!["https:", "http:"].includes(parsed.protocol)) return null;
  const host = parsed.hostname.replace(/^(www|m)\./, "");
  const path = parsed.pathname;

  if (host === "tiktok.com") {
    const id = /^\/@[^/]+\/video\/(\d+)\/?$/.exec(path)?.[1];
    return id ? { provider: "tiktok", id, src: `https://www.tiktok.com/player/v1/${id}` } : null;
  }

  let id: string | null | undefined;
  if (host === "youtu.be") id = /^\/([^/]+)\/?$/.exec(path)?.[1];
  if (host === "youtube.com") {
    id = path === "/watch" ? parsed.searchParams.get("v") : /^\/shorts\/([^/]+)\/?$/.exec(path)?.[1];
  }
  if (!id || !/^[\w-]+$/.test(id)) return null;
  return { provider: "youtube", id, src: `https://www.youtube-nocookie.com/embed/${id}` };
}
