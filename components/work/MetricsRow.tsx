import { useLocale } from "next-intl";
import type { Locale } from "@/i18n/routing";
import { pick } from "@/lib/localize";
import type { Project } from "@/lib/queries";

export function MetricsRow({ metrics }: { metrics: Project["metrics"] }) {
  const locale = useLocale() as Locale;
  if (!Array.isArray(metrics)) return null;
  const items = metrics.flatMap((metric) => {
    if (!metric || typeof metric !== "object" || Array.isArray(metric) ||
        typeof metric.value !== "string" || !metric.value.trim()) return [];
    const labels = {
      label_en: typeof metric.label_en === "string" ? metric.label_en : "",
      label_es: typeof metric.label_es === "string" ? metric.label_es : "",
    };
    return [{ value: metric.value, label: pick(labels, "label", locale) }];
  });
  if (!items.length) return null;

  return (
    <ul className="flex flex-wrap justify-evenly gap-8 rounded-card bg-lime p-8 text-center">
      {items.map(({ value, label }, index) => (
        <li key={index}>
          <strong className="block font-display text-5xl md:text-7xl">{value}</strong>
          {label}
        </li>
      ))}
    </ul>
  );
}
