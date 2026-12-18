import Image from "next/image";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { Sticker } from "@/components/ui/Sticker";

export function About({
  portraitSrc,
  resumeHref,
  availableForProjects,
  availableForWork,
}: {
  portraitSrc: string;
  resumeHref?: string;
  availableForProjects: boolean;
  availableForWork: boolean;
}) {
  const t = useTranslations();
  const points = ["point1", "point2", "point3"] as const;

  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-20 bg-cream py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:grid-cols-12 md:px-8">
        <Reveal className="relative md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card [clip-path:polygon(0_0,100%_4%,100%_100%,0_96%)]">
            <Image src={portraitSrc} alt={t("about.portraitAlt")} fill sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
          </div>
          <Sticker className="absolute -top-4 right-4 md:-right-6" rotate={6}>
            {t("hero.sticker")}
          </Sticker>
        </Reveal>

        <div className="md:col-span-7 md:pl-8">
          <p className="text-sm font-semibold uppercase tracking-label text-magenta-deep">{t("about.eyebrow")}</p>
          <h2 id="about-title" className="mt-4 font-display text-[clamp(2.25rem,5vw,3.5rem)] leading-[1.05]">
            {t.rich("about.title", { em: (chunks) => <em className="text-magenta">{chunks}</em> })}
          </h2>
          <p className="mt-6 max-w-2xl text-lg">{t("about.body")}</p>

          <ul className="mt-8 grid gap-3">
            {points.map((key) => (
              <li key={key} className="flex gap-3 text-base">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-pill bg-magenta" />
                {t(`about.${key}`)}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-2">
            {availableForProjects ? <AvailabilityChip label={t("about.availProjects")} /> : null}
            {availableForWork ? <AvailabilityChip label={t("about.availJobs")} /> : null}
          </div>

          {resumeHref ? (
            <a href={resumeHref} download className={`${buttonClasses({ variant: "secondary", size: "md" })} mt-10`}>
              {t("cta.resume")}
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function AvailabilityChip({ label }: { label: string }) {
  return (
    <span className="inline-flex min-h-11 items-center gap-2 rounded-pill border-2 border-ink px-4 text-sm font-semibold uppercase tracking-label">
      <span aria-hidden="true" className="size-2.5 rounded-pill border border-ink bg-lime" />
      {label}
    </span>
  );
}
