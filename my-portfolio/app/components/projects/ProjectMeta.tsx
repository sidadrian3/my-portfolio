import type { Project } from "app/lib/content/projects";

export function ProjectMeta({ project }: { project: Project }) {
  return (
    <span className="flex items-baseline gap-3 text-[13px] tabular-nums text-faint">
      {project.status === "beta" ? (
        <span className="flex items-baseline gap-1.5">
          <span className="pr-live self-center" aria-hidden="true" />
          beta
        </span>
      ) : (
        <span>in progress</span>
      )}
      <span>{project.year}</span>
    </span>
  );
}
