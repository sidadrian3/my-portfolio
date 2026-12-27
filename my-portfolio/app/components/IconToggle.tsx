import type { IconType } from "react-icons";

// Narrower on the smallest phones, where 44px would crowd the nav links
const SIZE = "h-11 w-11 max-[359px]:w-10";
const ICON = "absolute transition-opacity duration-150 motion-reduce:transition-none";

type IconToggleProps = {
  label: string;
  on: boolean;
  onIcon: IconType;
  offIcon: IconType;
  onClick: () => void;
};

export function IconToggle({
  label,
  on,
  onIcon: OnIcon,
  offIcon: OffIcon,
  onClick,
}: IconToggleProps) {
  return (
    <button
      type="button"
      data-own-sound
      onClick={onClick}
      aria-label={label}
      className={`press relative inline-flex ${SIZE} items-center justify-center text-mute transition-colors [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink`}
    >
      <OnIcon aria-hidden size={18} className={`${ICON} ${on ? "opacity-100" : "opacity-0"}`} />
      <OffIcon aria-hidden size={18} className={`${ICON} ${on ? "opacity-0" : "opacity-100"}`} />
    </button>
  );
}

export function IconTogglePlaceholder() {
  return <span aria-hidden className={`inline-block ${SIZE}`} />;
}
