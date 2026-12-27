import type { ProjectLink } from "app/lib/content/projects";

export function ProjectLinks({
  links,
  linkClassName = "",
}: {
  links: ProjectLink[];
  linkClassName?: string;
}) {
  return (
    <p className="flex flex-wrap gap-x-4 text-[15px]">
      {links.map((link) => (
        <a
          key={link.url}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`text-ink underline decoration-faint underline-offset-4 hover:decoration-ink ${linkClassName}`}
        >
          {link.label} ↗
        </a>
      ))}
    </p>
  );
}
