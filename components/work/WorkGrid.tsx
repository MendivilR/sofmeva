import { ProjectCard } from "@/components/work/ProjectCard";
import type { ProjectWithCategory } from "@/lib/queries";

const aspects: Record<string, string> = {
  "9:16": "aspect-[9/16]",
  "4:5": "aspect-[4/5]",
  "1:1": "aspect-square",
  "16:9": "aspect-video",
};

export function WorkGrid({ projects }: { projects: ProjectWithCategory[] }) {
  return (
    <div className="columns-1 gap-6 md:columns-2 lg:columns-3">
      {projects.map((project, i) => (
        <div
          key={project.id}
          className={`mb-6 break-inside-avoid ${aspects[project.cover_aspect] ?? aspects["4:5"]}`}
        >
          <ProjectCard project={project} number={i + 1} />
        </div>
      ))}
    </div>
  );
}
