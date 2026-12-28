import Image from "next/image";
import { INK_PATH, PEN_PATH } from "../lib/signature";

const PHOTO = { width: 900, height: 874, sizes: "232px" };

export function HeroSignature() {
  return (
    <div className="signature">
      <Image
        src="/hero/sid-dark.webp"
        alt="Sid drinking an iced coffee through a straw"
        priority
        {...PHOTO}
        className="signature-photo print:hidden [.light_&]:hidden"
      />
      <Image
        src="/hero/sid-light.webp"
        alt="Sid drinking an iced coffee through a straw"
        {...PHOTO}
        className="signature-photo hidden print:block [.light_&]:block"
      />
      <h1 className="signature-hey font-[650] leading-[1.1] tracking-[-0.035em] text-ink">
        <span className="sr-only">Hey, I&apos;m Sid.</span>
        <span aria-hidden="true" className="type-once">
          <span className="type-once-text">Hey, I&apos;m</span>
        </span>
      </h1>
      <svg viewBox="0 -40 400 358" aria-hidden="true" className="signature-ink">
        <mask id="signature-reveal" maskUnits="userSpaceOnUse" x="-10" y="-40" width="420" height="358">
          <path d={PEN_PATH} pathLength={1} className="signature-pen" />
        </mask>
        <path d={INK_PATH} mask="url(#signature-reveal)" />
        <path d="M255 236L265 230.5" className="signature-dot" />
      </svg>
    </div>
  );
}
