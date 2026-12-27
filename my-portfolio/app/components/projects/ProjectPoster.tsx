import Image from "next/image";

type ProjectPosterProps = { src: string; alt: string; priority: boolean };

export function ProjectPoster({ src, alt, priority }: ProjectPosterProps) {
  return (
    <div className="relative aspect-[2/1] w-full overflow-hidden bg-[#0d0d0d]">
      <Image
        src={src}
        alt={alt}
        fill
        sizes="(min-width: 720px) 664px, 100vw"
        priority={priority}
        className="object-cover"
      />
    </div>
  );
}
