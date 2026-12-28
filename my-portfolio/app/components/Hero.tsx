import Link from "next/link";
import { resumePath, socialLinks } from "../config";
import { EmailButton, PILL } from "./EmailButton";
import { HeroSignature } from "./HeroSignature";
import { ASIDE_LINK } from "./Section";

const TEXT_LINK = `inline-flex min-h-11 items-center ${ASIDE_LINK}`;

const PROFILE_LINKS = [
  { label: "GitHub ↗", href: socialLinks.github },
  { label: "LinkedIn ↗", href: socialLinks.linkedin },
];

export function Hero() {
  return (
    <header className="pt-8 pb-1 sm:-mb-2 sm:pb-0 sm:pt-12 md:grid md:grid-cols-[auto_1fr] md:items-center md:gap-x-8">
      <HeroSignature />
      <div className="mt-7 md:mt-0">
        <p className="max-w-[540px] text-pretty text-base text-mute">
          Full name&apos;s <span className="text-ink">Sid Adrian Digamon</span>.
          I&apos;m a <span className="whitespace-nowrap">full-stack</span> developer and CS grad from Davao. I build web apps
          from the database to the screen, and off the clock I lift and run.
        </p>
        <p className="mt-4 max-w-[540px] text-pretty text-base text-mute">
          My AI best friend, Claude, helps me move faster. I make the calls and check
          the work.
        </p>
        <p className="mt-4 max-w-[540px] text-base text-ink">
          Looking for a full-time developer role.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
          <EmailButton email={socialLinks.email} />
          <Link href="/contact" className={TEXT_LINK}>
            Write me a note →
          </Link>
          {resumePath && (
            <a href={resumePath} className={`${PILL} border border-line text-ink hover:bg-hi`}>
              Résumé
            </a>
          )}
          <div className="flex gap-4">
            {PROFILE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={TEXT_LINK}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
