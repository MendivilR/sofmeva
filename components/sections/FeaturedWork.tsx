import { clsx } from "clsx";
import { useTranslations } from "next-intl";
import { buttonClasses } from "@/components/ui/Button";
import { ProjectCard } from "@/components/work/ProjectCard";
import { Link } from "@/i18n/navigation";
import type { ProjectWithCategory } from "@/lib/queries";

/** Asymmetric editorial layout on a 12-column grid: wide/narrow pairs that alternate, with a vertical offset. */
const LAYOUT = [
  { span: "md:col-span-7", aspect: "4:5", offset: "" },
  { span: "md:col-span-5", aspect: "9:16", offset: "md:mt-24" },
  { span: "md:col-span-5", aspect: "1:1", offset: "" },
  { span: "md:col-span-7", aspect: "16:9", offset: "md:mt-16" },
  { span: "md:col-span-6", aspect: "4:5", offset: "" },
  { span: "md:col-span-6", aspect: "4:5", offset: "md:mt-24" },
] as const;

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
      className="scroll-mt-20 bg-cream pb-24 md:pb-32"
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
            className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12"
            data-testid="featured-grid"
          >
            {projects.map((project, index) => {
              const slot = LAYOUT[index % LAYOUT.length];
              return (
                <li key={project.id} className={clsx(slot.span, slot.offset)}>
                  <ProjectCard
                    project={project}
                    aspect={slot.aspect}
                    sizes={
                      slot.span.endsWith("7")
                        ? "(min-width: 768px) 58vw, 100vw"
                        : "(min-width: 768px) 42vw, 100vw"
                    }
                  />
                </li>
              );
            })}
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
