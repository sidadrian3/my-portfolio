import type { Project } from "app/lib/content/projects";
import { RevealOnce } from "../RevealOnce";
import { ProjectMeta } from "./ProjectMeta";
import { ProjectPoster } from "./ProjectPoster";
import { TechPills } from "./TechPills";

export function FeaturedProject({ project }: { project: Project }) {
  return (
    // Taller than a phone screen's remainder, so the default 30% would leave a visible blank
    <RevealOnce threshold={0}>
      <article
        className="pr-row reveal-rise overflow-hidden rounded-2xl bg-surface"
        style={
          {
            "--accent-dark": project.accent.dark,
            "--accent-light": project.accent.light,
          } as React.CSSProperties
        }
      >
        <ProjectPoster project={project} large />
        <div className="space-y-3 px-4 pb-3 pt-4 sm:px-5">
          <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
            <h3 className="text-[18px] font-[650] leading-tight tracking-[-0.01em] text-ink">
              {project.title}
            </h3>
            <ProjectMeta project={project} />
          </div>
          <p className="text-pretty text-[15px] text-ink">{project.summary}</p>
          <p className="text-[15px] leading-relaxed text-mute">{project.description}</p>
          <TechPills stack={project.stack} />
          {project.links && (
            <p className="flex flex-wrap gap-x-4 text-[15px]">
              {project.links.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
                >
                  {link.label} ↗
                </a>
              ))}
            </p>
          )}
        </div>
      </article>
    </RevealOnce>
  );
}
