import Image from "next/image";

export function Hero() {
  return (
    <header className="pt-8 pb-1 sm:pb-2 sm:pt-12">
      <Image
        src="/myprofile.jpg"
        alt="Sid Adrian Digamon"
        width={56}
        height={56}
        priority
        className="mb-6 size-14 rounded-full object-cover"
      />
      <h1 className="text-[36px] font-[650] leading-[1.1] tracking-[-0.035em] text-ink sm:text-[46px]">
        <span className="type-once">
          <span className="type-once-text">hey, i&apos;m sid.</span>
        </span>
      </h1>
      <p className="mt-4 max-w-[540px] text-base text-mute">
        CS graduate from Ateneo de Davao. I build apps (with my best friend
        Claude), lift, and run. May opportunities find me, or I&apos;ll find
        them myself.
      </p>
    </header>
  );
}
