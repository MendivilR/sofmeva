import type { Locale } from "@/i18n/routing";

type LocalizedRow<F extends string> = { [K in `${F}_en` | `${F}_es`]?: string | null };

/**
 * Bilingual DB content: returns row[`${field}_${locale}`], falling back to the English column
 * when the requested one is empty. Never returns null.
 */
export function pick<F extends string>(row: LocalizedRow<F>, field: F, locale: Locale): string {
  const localized = row[`${field}_${locale}` as keyof LocalizedRow<F>];
  if (typeof localized === "string" && localized.trim() !== "") return localized;
  return row[`${field}_en` as keyof LocalizedRow<F>] ?? "";
}
