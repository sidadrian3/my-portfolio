"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { BoardView } from "app/lib/flipBoard";
import type { RevealPhase } from "./useRevealOnce";

const REVEAL_MS = 1600;
const PRESS_MS = 900;
const SETTLE_MS = 50;

// `from` is null while the board is at rest.
export type Flip = { id: number; from: BoardView | null; to: BoardView; ms: number };
export type FlipCause = "reveal" | "press";

type BoardFlipOptions = {
  phase: RevealPhase;
  onFlip: (from: BoardView, to: BoardView, ms: number, cause: FlipCause) => void;
};

// The server renders the total. In the browser the year waits off screen, then flips to the total once.
export function useBoardFlip({ phase, onFlip }: BoardFlipOptions) {
  const [flip, setFlip] = useState<Flip>({ id: 0, from: null, to: "total", ms: 0 });
  const current = useRef<BoardView>("total");
  const started = useRef(false);
  const report = useRef(onFlip);

  useEffect(() => {
    report.current = onFlip;
  });

  const start = useCallback((to: BoardView, ms: number, cause: FlipCause) => {
    const from = current.current;
    started.current = true;
    current.current = to;
    setFlip(({ id }) => ({ id: id + 1, from: from === to ? null : from, to, ms }));
    if (from !== to) report.current(from, to, ms, cause);
  }, []);

  // Back to rest once a flip ends, or showing a hidden layout (rotating a phone) would replay it.
  useEffect(() => {
    if (!flip.from) return;
    const timer = setTimeout(
      () => setFlip((now) => (now.id === flip.id ? { ...now, from: null } : now)),
      flip.ms + SETTLE_MS,
    );
    return () => clearTimeout(timer);
  }, [flip]);

  useEffect(() => {
    if (started.current) return;
    if (phase === "play") return start("total", REVEAL_MS, "reveal");

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    current.current = phase === "idle" && !calm ? "year" : "total";
    setFlip({ id: 0, from: null, to: current.current, ms: 0 });
  }, [phase, start]);

  const show = useCallback((view: BoardView) => start(view, PRESS_MS, "press"), [start]);

  return { flip, show };
}
