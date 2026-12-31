import type { ProjectScreen } from "app/lib/content/projects";
import { ProjectPoster } from "./ProjectPoster";

export function ProjectScreens({ screens }: { screens: ProjectScreen[] }) {
  return (
    <ul className="space-y-5 pb-2 pt-3">
      {screens.map((screen) => (
        <li key={screen.src}>
          <figure>
            <div className="overflow-hidden rounded-xl">
              <ProjectPoster image={screen} priority={false} />
            </div>
            <figcaption className="text-pretty pt-2 text-[14px] text-mute">{screen.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
