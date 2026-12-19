import { readdirSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import en from "@/messages/en.json";
import es from "@/messages/es.json";

function keys(obj: unknown, prefix = ""): string[] {
  if (Array.isArray(obj)) return [prefix];
  if (obj && typeof obj === "object") {
    return Object.entries(obj).flatMap(([k, v]) => keys(v, prefix ? `${prefix}.${k}` : k));
  }
  return [prefix];
}

describe("i18n messages", () => {
  it("rejects duplicate keys within each JSON object", () => {
    for (const file of readdirSync("messages").filter((name) => name.endsWith(".json"))) {
      const raw = readFileSync("messages/" + file, "utf8");
      const stack: Set<string>[] = [];
      // Consume entire strings so braces and escaped quotes in translations are ignored.
      for (const [token] of raw.matchAll(/[{}]|"(?:\\.|[^"\\])*"(?:\s*:)?/g)) {
        if (token === "{") stack.push(new Set());
        else if (token === "}") stack.pop();
        else if (token.endsWith(":")) {
          const key: string = JSON.parse(token.slice(0, -1));
          const current = stack[stack.length - 1]!;
          expect(current.has(key), file + " repeats key " + key).toBe(false);
          current.add(key);
        }
      }
    }
  });

  it("en.json and es.json have exactly the same keys", () => {
    expect(keys(es).sort()).toEqual(keys(en).sort());
  });

  it("has no empty strings", () => {
    for (const [name, messages] of Object.entries({ en, es })) {
      const empty = keys(messages).filter((k) => {
        const value = k.split(".").reduce<unknown>((o, p) => (o as Record<string, unknown>)?.[p], messages);
        return typeof value === "string" && value.trim() === "";
      });
      expect(empty, name).toEqual([]);
    }
  });

  it("marquee lists have the same length in both languages", () => {
    expect(es.marquee.items).toHaveLength(en.marquee.items.length);
  });
});
