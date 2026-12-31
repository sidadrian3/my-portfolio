import type { Project } from "app/lib/content/projects";
import { RevealOnce } from "../RevealOnce";
import { accentVars } from "./accentVars";
import { ProjectLinks } from "./ProjectLinks";
import { ProjectMeta } from "./ProjectMeta";
import { ProjectPoster } from "./ProjectPoster";
import { ProjectScreens } from "./ProjectScreens";
import { TechPills } from "./TechPills";

type ProjectCardProps = { project: Project; priority?: boolean };

export function ProjectCard({ project, priority = false }: ProjectCardProps) {
  return (
    // Taller than a phone screen's remainder, so the default 30% would leave a visible blank
    <RevealOnce threshold={0}>
      <article
        className="pr-card reveal-rise overflow-hidden rounded-2xl bg-surface"
        style={accentVars(project) as React.CSSProperties}
      >
        {project.image && <ProjectPoster image={project.image} priority={priority} />}
        <div className="space-y-3 px-4 pb-3 pt-4 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[18px] font-[650] leading-tight tracking-[-0.01em] text-ink">
              {project.title}
            </h3>
            <ProjectMeta project={project} />
          </div>
          <p className="text-pretty text-[15px] text-ink">{project.summary}</p>
          <p className="text-pretty text-[14px] text-mute">{project.detail}</p>
          {project.note && <p className="text-pretty text-[14px] text-mute">{project.note}</p>}
          <TechPills stack={project.stack} />
          <div className="relative">
            {project.links && (
              <div className="absolute left-0 top-0">
                <ProjectLinks links={project.links} linkClassName="inline-flex min-h-11 items-center" />
              </div>
            )}
            <details className="group">
              <summary className="ml-auto flex min-h-11 w-fit cursor-pointer list-none items-center gap-1.5 text-[14px] text-mute hover:text-ink [&::-webkit-details-marker]:hidden">
                How it works
                {project.screens && (
                  // Beside a link, the longer label does not fit on a phone
                  <span className={project.links && "hidden sm:inline"}>
                    + {project.screens.length} more {project.screens.length === 1 ? "screen" : "screens"}
                  </span>
                )}
                <span className="sr-only"> for {project.title}</span>
                <span aria-hidden className="transition-transform duration-150 group-open:rotate-180 motion-reduce:transition-none">
                  ↓
                </span>
              </summary>
              <p className="text-pretty pb-2 pt-1 text-[15px] leading-relaxed text-mute">
                {project.description}
              </p>
              {project.screens && <ProjectScreens screens={project.screens} />}
            </details>
          </div>
        </div>
      </article>
    </RevealOnce>
  );
}
