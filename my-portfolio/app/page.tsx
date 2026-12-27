import Link from "next/link";
import { socialLinks } from "./config";
import { homeExperience } from "./lib/content/experience";
import { projects } from "./lib/content/projects";
import { Hero } from "./components/Hero";
import { Section, SECTION_LINK } from "./components/Section";
import { SayHi } from "./components/SayHi";
import { ExperienceRows } from "./components/ExperienceRows";
import { ProjectCard } from "./components/projects/ProjectCard";
import { ContributionGraph } from "./components/ContributionGraph";
import { RevealOnce } from "./components/RevealOnce";
import { ShippingHint, ShippingHintProvider } from "./components/ShippingHint";
import { CurrentTrack } from "./components/on-repeat/CurrentTrack";

export default function Page() {
  return (
    <div className="flex w-full flex-col">
      <Hero />

      <Section label="Projects" id="projects">
        <div className="space-y-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </Section>

      <Section
        label="Experience"
        aside={
          <Link href="/about#experience" className={SECTION_LINK}>
            Full history →
          </Link>
        }
      >
        <ExperienceRows entries={homeExperience} />
      </Section>

      <ShippingHintProvider>
        <Section
          label="Shipping"
          note={<ShippingHint />}
          aside={
            <a
              href={socialLinks.github}
              target="_blank"
              rel="noopener noreferrer"
              className={SECTION_LINK}
            >
              GitHub ↗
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
            More music →
          </Link>
        }
      >
        {/* Taller than a phone screen's remainder, so the default 30% would leave a visible blank */}
        <RevealOnce threshold={0}>
          <div className="reveal-rise">
            <CurrentTrack />
          </div>
        </RevealOnce>
      </Section>

      <Section
        label="Say hi"
        aside={
          <Link href="/contact" className={SECTION_LINK}>
            Write me a note →
          </Link>
        }
      >
        <RevealOnce>
          <div className="reveal-rise">
            <SayHi email={socialLinks.email} />
          </div>
        </RevealOnce>
      </Section>
    </div>
  );
}
