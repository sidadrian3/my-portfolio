"use client";

import { useEffect, useState } from "react";

// True while enough of the element is in view and the tab is showing.
export function useOnScreen(ref: React.RefObject<Element | null>, threshold = 0.3): boolean {
  const [inView, setInView] = useState(false);
  const [tabShown, setTabShown] = useState(true);

  useEffect(() => {
    const element = ref.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.intersectionRatio >= threshold),
      { threshold },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, [ref, threshold]);

  useEffect(() => {
    const update = () => setTabShown(document.visibilityState === "visible");
    update();
    document.addEventListener("visibilitychange", update);
    return () => document.removeEventListener("visibilitychange", update);
  }, []);

  return inView && tabShown;
}
