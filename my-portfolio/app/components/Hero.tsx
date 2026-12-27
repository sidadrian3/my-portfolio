import Image from "next/image";
import Link from "next/link";
import { resumePath, socialLinks } from "../config";
import { CopyEmailButton } from "./CopyEmailButton";
import { EmailButton, PILL } from "./EmailButton";
import { ASIDE_LINK } from "./Section";

const TEXT_LINK = `inline-flex min-h-11 items-center ${ASIDE_LINK}`;

const PROFILE_LINKS = [
  { label: "github ↗", href: socialLinks.github },
  { label: "linkedin ↗", href: socialLinks.linkedin },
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
        className="mb-6 size-28 rounded-full object-cover"
      />
      <h1 className="text-[36px] font-[650] leading-[1.1] tracking-[-0.035em] text-ink sm:text-[46px]">
        <span className="type-once">
          <span className="type-once-text">hey, i&apos;m sid.</span>
        </span>
      </h1>
      <p className="mt-4 max-w-[540px] text-pretty text-base text-mute">
        full name&apos;s <span className="text-ink">Sid Adrian Digamon</span>.
        i&apos;m a full-stack developer and CS grad from davao. i build web apps
        from the database to the screen, and off the clock i lift and run.
      </p>
      <p className="mt-4 max-w-[540px] text-pretty text-base text-mute">
        my best friend claude helps me move faster. i make the calls and check
        the work.
      </p>
      <p className="mt-4 max-w-[540px] text-base text-ink">
        looking for a full-time developer role.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
        <EmailButton email={socialLinks.email} />
        <Link href="/contact" className={TEXT_LINK}>
          write me a note →
        </Link>
        <CopyEmailButton
          email={socialLinks.email}
          className="justify-items-start whitespace-nowrap text-[14px] underline-offset-4 hover:underline"
        />
        {resumePath && (
          <a href={resumePath} className={`${PILL} border border-line text-ink hover:bg-hi`}>
            résumé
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
