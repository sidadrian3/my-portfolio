type GalleryDotsProps = { count: number; current: number };

export function GalleryDots({ count, current }: GalleryDotsProps) {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute bottom-2.5 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-black/70 px-2 py-1.5 sm:bottom-3 no-js:hidden print:hidden"
    >
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className={`size-1.5 rounded-full bg-white transition-opacity duration-200 motion-reduce:transition-none ${
            index === current ? "" : "opacity-40"
          }`}
        />
      ))}
    </div>
  );
}
