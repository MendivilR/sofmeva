/** Parses display values like "7M+", "1.1M+" or "5" into parts the Counter can animate. */
export function parseStatValue(value: string): { prefix: string; number: number; decimals: number; suffix: string } | null {
  const match = value.trim().match(/^([^\d]*)(\d+(?:[.,]\d+)?)(.*)$/);
  if (!match) return null;
  const [, prefix, raw, suffix] = match;
  const normalized = raw.replace(",", ".");
  const decimals = normalized.includes(".") ? normalized.split(".")[1].length : 0;
  return { prefix, number: Number(normalized), decimals, suffix };
}

export function formatStatValue(parts: { prefix: string; decimals: number; suffix: string }, n: number): string {
  return `${parts.prefix}${n.toFixed(parts.decimals)}${parts.suffix}`;
}
