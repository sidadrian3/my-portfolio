"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { BoardView } from "app/lib/flipBoard";
import type { RevealPhase } from "./useRevealOnce";

const REVEAL_MS = 1600;
const PRESS_MS = 900;
const SETTLE_MS = 50;
const HOLD_MS = 2000;

// `from` is null while the board is at rest.
export type FlipCause = "reveal" | "press";
export type Flip = {
  id: number;
  from: BoardView | null;
  to: BoardView;
  ms: number;
  cause: FlipCause | null;
};

type BoardFlipOptions = {
  phase: RevealPhase;
  onFlip: (from: BoardView, to: BoardView, ms: number, cause: FlipCause) => void;
};

// The server renders the total; the browser flips year to total once, then back unless interrupted.
export function useBoardFlip({ phase, onFlip }: BoardFlipOptions) {
  const [flip, setFlip] = useState<Flip>({ id: 0, from: null, to: "total", ms: 0, cause: null });
  const [settled, setSettled] = useState(false);
  const current = useRef<BoardView>("total");
  const started = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  // When the current flip lands, set only while a return is still pending
  const returnFrom = useRef<number | null>(null);
  const report = useRef(onFlip);

  useEffect(() => {
    report.current = onFlip;
  });

  const start = useCallback((to: BoardView, ms: number, cause: FlipCause) => {
    const from = current.current;
    started.current = true;
    current.current = to;
    setFlip(({ id }) => ({ id: id + 1, from: from === to ? null : from, to, ms, cause }));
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

  // A new flip clears the timer, so a press cancels the return.
  useEffect(() => {
    if (!flip.cause) return;
    const returns = flip.cause === "reveal" && flip.to === "total";
    returnFrom.current = returns ? Date.now() + flip.ms : null;
    timer.current = setTimeout(
      () => {
        returnFrom.current = null;
        if (returns) start("year", PRESS_MS, "reveal");
        else setSettled(true);
      },
      returns ? flip.ms + HOLD_MS : flip.ms,
    );
    return () => {
      clearTimeout(timer.current);
      returnFrom.current = null;
    };
  }, [flip.id, flip.cause, flip.to, flip.ms, start]);

  useEffect(() => {
    if (started.current || phase === "waiting") return;
    if (phase === "play") return start("total", REVEAL_MS, "reveal");

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    current.current = calm || phase === "idle" ? "year" : "total";
    setFlip({ id: 0, from: null, to: current.current, ms: 0, cause: null });
    if (calm || phase === "done") setSettled(true);
  }, [phase, start]);

  const show = useCallback((view: BoardView) => start(view, PRESS_MS, "press"), [start]);

  // Stops the automatic return; the board counts as settled once the flip on screen lands.
  const hold = useCallback(() => {
    if (returnFrom.current === null) return;
    const left = Math.max(0, returnFrom.current - Date.now());
    returnFrom.current = null;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setSettled(true), left);
  }, []);

  return { flip, show, hold, settled };
}
