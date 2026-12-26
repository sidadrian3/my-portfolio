"use client";

import { useRef } from "react";
import { useRevealOnce } from "./useRevealOnce";

export function RevealOnce({
  children,
  className,
  threshold,
}: {
  children: React.ReactNode;
  className?: string;
  threshold?: number;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const phase = useRevealOnce(frame, threshold);

  return (
    <div ref={frame} className={className} data-reveal={phase}>
      {children}
    </div>
  );
}
