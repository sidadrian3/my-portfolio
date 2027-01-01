"use client";

import { useRef, useState } from "react";
import type { ProjectScreen } from "app/lib/content/projects";
import { playCue } from "app/lib/sound";
import { useOnScreen } from "../useOnScreen";
import { GalleryArrow } from "./GalleryArrow";
import { GalleryDots } from "./GalleryDots";
import { ProjectPoster } from "./ProjectPoster";

type ProjectGalleryProps = { title: string; screens: ProjectScreen[]; priority: boolean };

export function ProjectGallery({ title, screens, priority }: ProjectGalleryProps) {
  const track = useRef<HTMLUListElement>(null);
  // Where a running scroll is headed, so quick taps count from there
  const heading = useRef<number | null>(null);
  const [current, setCurrent] = useState(0);
  const onScreen = useOnScreen(track);
  const last = screens.length - 1;

  const step = (by: 1 | -1): boolean => {
    const list = track.current;
    const next = (heading.current ?? current) + by;
    if (!list || next < 0 || next > last) return false;
    heading.current = next;
    list.scrollTo({ left: next * list.clientWidth });
    return true;
  };

  const onScroll = ({ currentTarget: { scrollLeft, clientWidth } }: React.UIEvent<HTMLElement>) => {
    const position = scrollLeft / clientWidth;
    setCurrent(Math.min(last, Math.max(0, Math.round(position))));
    if (heading.current !== null && Math.abs(position - heading.current) < 0.02) heading.current = null;
  };

  const releaseHeading = () => {
    heading.current = null;
  };

  // The arrows do the same for keyboards and screen readers
  const onPictureClick = ({ clientX, currentTarget }: React.MouseEvent<HTMLElement>) => {
    const { left, width } = currentTarget.getBoundingClientRect();
    if (step(clientX < left + width / 2 ? -1 : 1)) playCue("tap");
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={`${title} screens`}
      className="group/screens relative"
    >
      <ul
        ref={track}
        tabIndex={-1}
        onScroll={onScroll}
        onClick={onPictureClick}
        onTouchStart={releaseHeading}
        onWheel={releaseHeading}
        className="flex cursor-pointer snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
      >
        {screens.map((screen, index) => (
          <li key={screen.src} className="w-full shrink-0 snap-center snap-always">
            <ProjectPoster
              image={screen}
              priority={priority && index === 0}
              // Lazy pictures outside the track load too late, so the neighbours load ahead
              eager={onScreen && Math.abs(index - current) <= 1}
            />
          </li>
        ))}
      </ul>
      <GalleryArrow
        direction="left"
        label={`Previous ${title} screen`}
        atEnd={current === 0}
        onPress={() => step(-1)}
      />
      <GalleryArrow
        direction="right"
        label={`Next ${title} screen`}
        atEnd={current === last}
        onPress={() => step(1)}
      />
      <GalleryDots count={screens.length} current={current} />
      <p aria-live="polite" className="sr-only">
        {screens[current].label}, {current + 1} of {screens.length}
      </p>
    </div>
  );
}
