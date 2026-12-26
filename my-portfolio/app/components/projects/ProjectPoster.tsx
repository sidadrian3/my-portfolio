import Image from "next/image";
import type { Project } from "app/lib/content/projects";
import { TechPills } from "./TechPills";

function posterBackground(project: Project) {
  return `linear-gradient(145deg, ${project.tint}, #0d0d0d)`;
}

function PosterBody({
  project,
  showStack,
  large,
}: {
  project: Project;
  showStack: boolean;
  large: boolean;
}) {
  return (
    <>
      {project.image ? (
        <Image
          src={project.image}
          alt={project.imageAlt ?? ""}
          fill
          sizes={large ? "(min-width: 720px) 664px, 100vw" : "220px"}
          priority={large}
          className="object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-full flex-col justify-between p-[6.4%] text-[#F2F2F2]"
          style={{ backgroundImage: posterBackground(project) }}
        >
          <p
            className={`font-mono opacity-75 ${large ? "text-[13px]" : "text-[min(4.5cqw,10px)]"}`}
          >
            {project.kind} · {project.year}
          </p>
          <div>
            <p
              className={`font-bold leading-tight ${
                large ? "text-[clamp(24px,6cqw,40px)]" : "text-[min(8.64cqw,19px)]"
              }`}
            >
              {project.title}
            </p>
            {showStack && (
              <div className="mt-1.5">
                <TechPills stack={project.stack} compact />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}

export function ProjectPoster({
  project,
  framed = false,
  large = false,
}: {
  project: Project;
  framed?: boolean;
  large?: boolean;
}) {
  const largeShape = project.image ? "aspect-[2/1]" : "aspect-[5/2]";
  // The large poster is clipped by its card, so it takes no corners of its own
  const shape = large ? largeShape : "aspect-[220/136] rounded-[4px]";

  return (
    <div
      className={`poster relative flex w-full flex-col overflow-hidden bg-[#0d0d0d] text-[#F2F2F2] [container-type:inline-size] ${shape}`}
    >
      {framed && (
        <div
          className="flex h-[14px] shrink-0 items-center gap-[3px] bg-[#161616] px-[5px]"
          aria-hidden="true"
        >
          <span className="size-[4px] rounded-full bg-[#F2F2F2]/30" />
          <span className="size-[4px] rounded-full bg-[#F2F2F2]/30" />
          <span className="size-[4px] rounded-full bg-[#F2F2F2]/30" />
        </div>
      )}
      <div className="relative min-h-0 flex-1">
        {/* The drawer and the featured card already list the stack */}
        <PosterBody project={project} showStack={!framed && !large} large={large} />
      </div>
    </div>
  );
}
