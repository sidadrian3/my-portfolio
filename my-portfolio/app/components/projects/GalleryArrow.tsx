import { Chevron } from "./Chevron";

type GalleryArrowProps = {
  direction: "left" | "right";
  label: string;
  atEnd: boolean;
  onPress: () => void;
};

export function GalleryArrow({ direction, label, atEnd, onPress }: GalleryArrowProps) {
  return (
    <button
      type="button"
      onClick={onPress}
      aria-label={label}
      // Not `disabled`: that would drop keyboard focus on reaching the end
      aria-disabled={atEnd}
      // Clicks and swipes pass through to the picture, which steps the same way
      className={`pointer-events-none absolute top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/70 text-white opacity-0 transition-opacity duration-150 focus-visible:outline-white motion-reduce:transition-none no-js:hidden print:hidden ${
        direction === "left" ? "left-3" : "right-3"
      } ${atEnd ? "focus-visible:opacity-50" : "focus-visible:opacity-100 group-hover/screens:opacity-100"}`}
    >
      <Chevron direction={direction} />
    </button>
  );
}
