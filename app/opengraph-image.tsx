import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Sofia Mendivil · Social Media Marketer & Content Creator";

const name = "Sofia Mendivil";
const family = "Instrument Serif";

async function loadFont(fontFamily: string, text: string) {
  try {
    const css = await fetch(
      "https://fonts.googleapis.com/css2?family=" + fontFamily + "&text=" + encodeURIComponent(text),
      { signal: AbortSignal.timeout(5000) },
    );
    if (!css.ok) return null;
    const url = (await css.text()).match(/src:\s*url\(['"]?([^'")]+)['"]?\)/)?.[1];
    if (!url) return null;
    const response = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const data = await response.arrayBuffer();
    // Satori supports TrueType, OpenType and WOFF, but not WOFF2.
    const signature = new DataView(data).getUint32(0);
    return [0x00010000, 0x4f54544f, 0x774f4646].includes(signature) ? data : null;
  } catch {
    return null;
  }
}

export default async function OpenGraphImage() {
  // A custom fonts array replaces the renderer's built-in sans font.
  const [serif, sans] = await Promise.all([
    loadFont("Instrument+Serif", name),
    loadFont("Inter", "Social media · Content · Design · Photo 7M+ views"),
  ]);
  const fonts = serif && sans
    ? [{ name: family, data: serif }, { name: "Inter", data: sans }]
    : undefined;
  return new ImageResponse(
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        width: "100%",
        height: "100%",
        padding: 80,
        backgroundColor: "#0B0B0B",
        color: "#F6F0E6",
        fontFamily: fonts ? "Inter" : "sans-serif",
      }}
    >
      <div style={{ fontFamily: fonts ? family : "sans-serif", fontSize: fonts ? 168 : 132 }}>
        {name}
      </div>
      <div style={{ fontSize: 44, marginTop: 24 }}>Social media · Content · Design · Photo</div>
      <div
        style={{
          position: "absolute",
          top: 65,
          right: 76,
          backgroundColor: "#C8F135",
          color: "#0B0B0B",
          padding: "16px 34px",
          borderRadius: 100,
          fontSize: 38,
          transform: "rotate(-6deg)",
        }}
      >
        7M+ views
      </div>
    </div>,
    { ...size, ...(fonts ? { fonts } : {}) },
  );
}
