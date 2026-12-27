import Link from "next/link";
import { socialLinks } from "./config";
import { experience } from "./lib/content/experience";
import { projects } from "./lib/content/projects";
import { Hero } from "./components/Hero";
import { Section, SECTION_LINK } from "./components/Section";
import { SayHi } from "./components/SayHi";
import { ExperienceRows } from "./components/ExperienceRows";
import { ProjectCard } from "./components/projects/ProjectCard";
import { ContributionGraph } from "./components/ContributionGraph";
import { ShippingHint, ShippingHintProvider } from "./components/ShippingHint";
import { CurrentTrack } from "./components/on-repeat/CurrentTrack";

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <Hero />

      <Section label="Projects" id="projects" className="[animation:none]">
        <div className="space-y-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </Section>

      <Section
        label="Experience"
        className="[animation:none]"
        aside={
          <Link href="/about#experience" className={SECTION_LINK}>
            full history →
          </Link>
        }
      >
        <ExperienceRows entries={experience} />
      </Section>

      <ShippingHintProvider>
        <Section
          label="Shipping"
          className="[animation:none]"
          note={<ShippingHint />}
          aside={
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className={SECTION_LINK}
            >
              github ↗
            </a>
          }
        >
          {/* No Suspense: the page is prebuilt, and a boundary would hide the board without JavaScript */}
          <ContributionGraph login="sidadrian3" />
        </Section>
      </ShippingHintProvider>

      <Section
        label="On repeat"
        aside={
          <Link href="/about#on-repeat" className={SECTION_LINK}>
            more music →
          </Link>
        }
      >
        <CurrentTrack />
      </Section>

      <Section
        label="Say hi"
        aside={
          <Link href="/contact" className={SECTION_LINK}>
            write me a note →
          </Link>
        }
      >
        <SayHi email={socialLinks.email} />
      </Section>
    </div>
  );
}
