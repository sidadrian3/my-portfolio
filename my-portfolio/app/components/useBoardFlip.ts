"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { BoardView } from "app/lib/flipBoard";
import type { RevealPhase } from "./useRevealOnce";

const FIRST_MS = 1600;
const FLIP_MS = 900;
const SETTLE_MS = 50;
const HOLD_MS = 3000;
const TOUR: BoardView[] = ["total", "current", "longest", "best", "year"];

// `from` is null while the board is at rest.
export type FlipCause = "tour" | "press";
export type TourState = "off" | "running" | "paused";
export type Flip = {
  id: number;
  from: BoardView | null;
  to: BoardView;
  ms: number;
  cause: FlipCause | null;
};

type BoardFlipOptions = {
  phase: RevealPhase;
  onScreen: boolean;
  onFlip: (from: BoardView, to: BoardView, ms: number, cause: FlipCause) => void;
};

// The server renders the total; the browser tours each stat once and rests on the year.
export function useBoardFlip({ phase, onScreen, onFlip }: BoardFlipOptions) {
  const [flip, setFlip] = useState<Flip>({ id: 0, from: null, to: "total", ms: 0, cause: null });
  const [tour, setTour] = useState<TourState>("off");
  const [settled, setSettled] = useState(false);
  // How long until the tour moves on, set only while its timer runs
  const [countdown, setCountdown] = useState<number | null>(null);
  const current = useRef<BoardView>("total");
  const started = useRef(false);
  const landsAt = useRef(0);
  const report = useRef(onFlip);

  useEffect(() => {
    report.current = onFlip;
  });

  const start = useCallback((to: BoardView, ms: number, cause: FlipCause) => {
    const from = current.current;
    started.current = true;
    current.current = to;
    landsAt.current = Date.now() + ms;
    setFlip(({ id }) => ({ id: id + 1, from: from === to ? null : from, to, ms, cause }));
    if (from !== to) report.current(from, to, ms, cause);
  }, []);

  // The year is the last stop, so the tour is over as soon as the board heads there.
  const advance = useCallback(() => {
    const next = TOUR[TOUR.indexOf(current.current) + 1];
    if (!next) return;
    if (next === "year") setTour("off");
    start(next, FLIP_MS, "tour");
  }, [start]);

  // Back to rest once a flip ends, or showing a hidden layout (rotating a phone) would replay it.
  useEffect(() => {
    if (!flip.from) return;
    const timer = setTimeout(
      () => setFlip((now) => (now.id === flip.id ? { ...now, from: null } : now)),
      flip.ms + SETTLE_MS,
    );
    return () => clearTimeout(timer);
  }, [flip]);

  // Holds each stop. Leaving the screen or pausing drops the timer, and coming back starts it over.
  useEffect(() => {
    if (tour !== "running" || !onScreen) return;
    const wait = Math.max(0, landsAt.current - Date.now()) + HOLD_MS;
    setCountdown(wait);
    const timer = setTimeout(advance, wait);
    return () => {
      clearTimeout(timer);
      setCountdown(null);
    };
  }, [tour, onScreen, flip.id, advance]);

  // The board counts as settled once the tour is over and the flip on screen has landed.
  useEffect(() => {
    if (tour !== "off" || !flip.cause) return;
    const timer = setTimeout(() => setSettled(true), Math.max(0, landsAt.current - Date.now()));
    return () => clearTimeout(timer);
  }, [tour, flip.id, flip.cause]);

  useEffect(() => {
    if (started.current || phase === "waiting") return;
    if (phase === "play") {
      setTour("running");
      return start(TOUR[0], FIRST_MS, "tour");
    }

    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    current.current = calm || phase === "idle" ? "year" : "total";
    setFlip({ id: 0, from: null, to: current.current, ms: 0, cause: null });
    if (calm || phase === "done") setSettled(true);
  }, [phase, start]);

  const show = useCallback(
    (view: BoardView) => {
      setTour("off");
      start(view, FLIP_MS, "press");
    },
    [start],
  );

  // A paused tour is already still, so only a running one is ended.
  const stop = useCallback(() => setTour((now) => (now === "running" ? "off" : now)), []);
  const pause = useCallback(() => setTour((now) => (now === "running" ? "paused" : now)), []);
  const resume = useCallback(() => {
    setTour("running");
    advance();
  }, [advance]);

  return { flip, tour, countdown, settled, show, stop, pause, resume };
}
