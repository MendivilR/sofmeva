import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Link } from "@/i18n/navigation";
import type { ProjectWithCategory } from "@/lib/queries";

const widths = [58, 42, 42, 33, 67, 100];
const layout = [
  "md:col-span-7 md:row-span-2",
  "md:col-span-5",
  "md:col-span-5",
  "md:col-span-4 md:row-span-2",
  "md:col-span-8 md:row-span-2",
  "md:col-span-12",
];

export function FeaturedWork({
  projects,
}: {
  projects: ProjectWithCategory[];
}) {
  const t = useTranslations();

  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="scroll-mt-20 bg-cream pt-24 md:pt-32"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-label text-magenta-deep">
          {t("work.eyebrow")}
        </p>
        <h2
          id="work-title"
          className="mt-4 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none"
        >
          {t.rich("work.title", {
            em: (chunks) => <em className="text-magenta">{chunks}</em>,
          })}
        </h2>

        {/* The section (and #work anchor) always renders; the grid only when there are projects. */}
        {projects.length > 0 ? (
          <ul
            className="mt-14 grid auto-rows-[26rem] gap-5 md:auto-rows-[clamp(16rem,23vw,22rem)] md:grid-cols-12"
            data-testid="featured-grid"
          >
            {projects.map((project, index) => (
              <li key={project.id} className={layout[index]}>
                <ProjectCard project={project} number={index + 1}
                  sizes={`(min-width: 768px) min(${widths[index]}vw, ${Math.ceil(12.16 * widths[index])}px), calc(100vw - 40px)`} />
              </li>
            ))}
          </ul>
        ) : null}

        <div className="mt-16 flex justify-center">
          <Link
            href="/work"
            className={buttonClasses({ variant: "secondary", size: "lg" })}
          >
            {t("cta.seeAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
