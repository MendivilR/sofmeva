import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { Button } from "@/components/ui/Button";

const css = readFileSync(new URL("../../app/globals.css", import.meta.url), "utf8");
const theme = css.match(/@theme\s*\{([\s\S]*?)\n\}/)?.[1] ?? "";

const palette = {
  ink: "#0B0B0B",
  cream: "#F6F0E6",
  magenta: "#E6007E",
  "magenta-deep": "#B80065",
  lime: "#C8F135",
  white: "#FFFFFF",
  muted: "#6B6560",
};

function token(name: string) {
  return theme.match(new RegExp(`--color-${name}:\\s*(#[0-9A-Fa-f]{6})\\s*;`))?.[1];
}

describe("design tokens (§3.1)", () => {
  it.each(Object.entries(palette))("--color-%s is %s", (name, hex) => {
    expect(token(name)?.toUpperCase()).toBe(hex);
  });

  it("defines no other colors", () => {
    const names = [...theme.matchAll(/--color-([a-z-]+):\s*#/g)].map((m) => m[1]).sort();
    expect(names).toEqual(Object.keys(palette).sort());
  });

  it("primary Button uses lime background and ink text", () => {
    const html = renderToStaticMarkup(createElement(Button, { variant: "primary" }, "Book a call"));
    const classes = html.match(/class="([^"]+)"/)?.[1].split(" ") ?? [];
    expect(classes).toContain("bg-lime");
    expect(classes).toContain("text-ink");
    expect(token("lime")).toBe("#C8F135");
    expect(token("ink")).toBe("#0B0B0B");
  });
});
