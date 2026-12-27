import { techColors, type Tech } from "app/lib/content/tech";

export function TechPills({ stack }: { stack: Tech[] }) {
  return (
    <ul aria-label="Tech stack" className="flex flex-wrap gap-1.5">
      {stack.map((tech) => (
        <li
          key={tech}
          className="tech-pill whitespace-nowrap rounded-full border px-2.5 py-0.5 text-[12px] font-medium leading-5"
          style={{ "--tech": techColors[tech] } as React.CSSProperties}
        >
          {tech}
        </li>
      ))}
    </ul>
  );
}
