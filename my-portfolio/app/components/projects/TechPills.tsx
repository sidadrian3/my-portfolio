import { techColors, type Tech } from "app/lib/content/tech";

export function TechPills({
  stack,
  compact = false,
}: {
  stack: Tech[];
  compact?: boolean;
}) {
  return (
    <ul
      aria-label="Tech stack"
      className={`flex flex-wrap ${compact ? "gap-1" : "gap-1.5"}`}
    >
      {stack.map((tech) => (
        <li
          key={tech}
          className={`tech-pill whitespace-nowrap rounded-full border font-medium ${
            compact
              ? "px-1.5 py-px text-[9px] leading-[1.4]"
              : "px-2.5 py-0.5 text-[12px] leading-5"
          }`}
          style={{ "--tech": techColors[tech] } as React.CSSProperties}
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
