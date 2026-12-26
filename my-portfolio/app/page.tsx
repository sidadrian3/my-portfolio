import { Suspense } from "react";
import Link from "next/link";
import { metaData, socialLinks } from "./config";
import { projects } from "./lib/content/projects";
import { Hero } from "./components/Hero";
import { Section } from "./components/Section";
import { FeaturedProject } from "./components/projects/FeaturedProject";
import { ProjectList } from "./components/projects/ProjectList";
import {
  ContributionGraph,
  ContributionGraphSkeleton,
} from "./components/ContributionGraph";
import { CurrentTrack } from "./components/on-repeat/CurrentTrack";
import { NowLine } from "./components/NowLine";
import { RevealOnce } from "./components/RevealOnce";

const ASIDE_LINK = "text-[14px] text-mute underline-offset-4 hover:text-ink hover:underline";
const featuredProjects = projects.filter((project) => project.featured);
const otherProjects = projects.filter((project) => !project.featured);

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <Hero />

      <Section label="Now" className="[animation:none]">
        <RevealOnce>
          <NowLine pieces={metaData.now} updated={metaData.nowUpdated} />
        </RevealOnce>
      </Section>

      <Section label="Projects" id="projects" className="[animation:none]">
        <div className="space-y-3">
          {featuredProjects.map((project) => (
            <FeaturedProject key={project.slug} project={project} />
          ))}
          <ProjectList projects={otherProjects} />
        </div>
      </Section>

      <Section
        label="Shipping"
        className="[animation:none]"
        aside={
          <a
            href={socialLinks.github}
            target="_blank"
            rel="noopener noreferrer"
            className={ASIDE_LINK}
          >
            github ↗
          </a>
        }
      >
        <Suspense fallback={<ContributionGraphSkeleton />}>
          <ContributionGraph login="sidadrian3" />
        </Suspense>
      </Section>

      <Section
        label="On repeat"
        aside={
          <Link href="/about#on-repeat" className={ASIDE_LINK}>
            more music →
          </Link>
        }
      >
        <CurrentTrack />
      </Section>
    </div>
  );
}
