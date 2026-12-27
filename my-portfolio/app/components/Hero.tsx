import Image from "next/image";
import Link from "next/link";
import { resumePath, socialLinks } from "../config";
import { EmailButton, PILL } from "./EmailButton";
import { ASIDE_LINK } from "./Section";

const TEXT_LINK = `inline-flex min-h-11 items-center ${ASIDE_LINK}`;

const PROFILE_LINKS = [
  { label: "GitHub ↗", href: socialLinks.github },
  { label: "LinkedIn ↗", href: socialLinks.linkedin },
];

export function Hero() {
  return (
    <header className="pt-8 pb-1 sm:pb-2 sm:pt-12">
      <Image
        src="/portrait.jpg"
        alt="Sid Adrian Digamon"
        width={112}
        height={112}
        priority
        className="mb-6 size-28 rounded-full object-cover ring-1 ring-ink/15"
      />
      <h1 className="text-[36px] font-[650] leading-[1.1] tracking-[-0.035em] text-ink sm:text-[46px]">
        <span className="type-once">
          <span className="type-once-text">Hey, I&apos;m Sid.</span>
        </span>
      </h1>
      <p className="mt-4 max-w-[540px] text-pretty text-base text-mute">
        Full name&apos;s <span className="text-ink">Sid Adrian Digamon</span>.
        I&apos;m a full-stack developer and CS grad from Davao. I build web apps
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
    </header>
  );
}
