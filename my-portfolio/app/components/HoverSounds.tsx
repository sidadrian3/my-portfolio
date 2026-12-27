"use client";

import { useEffect } from "react";
import { playHover } from "app/lib/sound";

const HOVERABLE = "a[href], button:not(:disabled), summary, [data-hover-sound]";

export function HoverSounds() {
  useEffect(() => {
    let hovered: Element | null = null;

    // pointermove, not pointerover: scrolling under a still pointer must stay silent.
    const onPointerMove = ({ target, pointerType, buttons }: PointerEvent) => {
      if (pointerType === "touch") return;
      const next = target instanceof Element ? target.closest(HOVERABLE) : null;
      if (next === hovered) return;
      hovered = next;
      if (next && buttons === 0) playHover();
    };

    const onLeavePage = () => {
      hovered = null;
    };

    const page = document.documentElement;
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    page.addEventListener("pointerleave", onLeavePage);
    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      page.removeEventListener("pointerleave", onLeavePage);
    };
  }, []);

  return null;
}
