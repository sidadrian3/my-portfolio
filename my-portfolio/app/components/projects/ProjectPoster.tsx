import { getImageProps } from "next/image";
import type { ProjectImage } from "app/lib/content/projects";

type ProjectPosterProps = { image: ProjectImage; priority: boolean; eager?: boolean };

export function ProjectPoster({ image, priority, eager = false }: ProjectPosterProps) {
  const shared = {
    alt: image.alt,
    fill: true,
    priority,
    loading: eager && !priority ? ("eager" as const) : undefined,
    fetchPriority: priority ? ("high" as const) : undefined,
    className: "object-cover",
  };
  const { props: wide } = getImageProps({ ...shared, src: image.src, sizes: "664px" });
  const { props: phone } = getImageProps({ ...shared, src: image.phoneSrc, sizes: "100vw" });

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0d0d0d] sm:aspect-[2/1]">
      <picture>
        <source media="(min-width: 640px)" srcSet={wide.srcSet} sizes={wide.sizes} />
        <img {...phone} alt={image.alt} />
      </picture>
    </div>
  );
}
