import type { Project } from "app/lib/content/projects";

// .pr-card picks the dark or light one of these for the current theme
export function accentVars(project: Project) {
  return {
    "--accent-dark": project.accent.dark,
    "--accent-light": project.accent.light,
  };
}
