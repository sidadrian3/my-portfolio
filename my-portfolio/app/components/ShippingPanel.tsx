"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { ContributionSummary } from "app/lib/contributions";
import {
  compactLayout,
  wideLayout,
  wordFace,
  yearFace,
  type BoardLayout,
  type BoardView,
  turningColumns,
  type Cell,
  type Face,
  type StatKey,
} from "app/lib/flipBoard";
import { playFlipSound } from "app/lib/flipSound";
import { formatNumber } from "app/lib/format";
import type { ContributionCalendar } from "app/lib/github";
import { clamp } from "app/lib/math";
import { boardWords, dayNote, statsOf, viewNote } from "app/lib/shippingText";
import { playCue, playHover } from "app/lib/sound";
import { BoardLegend } from "./BoardLegend";
import { FlipBoard } from "./FlipBoard";
import { useShippingHint } from "./ShippingHint";
import { ShippingStats } from "./ShippingStats";
import { useBoardFlip, type FlipCause } from "./useBoardFlip";
import { useRevealOnce } from "./useRevealOnce";

type ShippingPanelProps = { calendar: ContributionCalendar; summary: ContributionSummary };

const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

function facesOf(
  calendar: ContributionCalendar,
  summary: ContributionSummary,
  layout: BoardLayout,
): Record<BoardView, Face> {
  const spell = (key: StatKey) => wordFace(boardWords(key, summary, layout), layout);
  return {
    year: yearFace(calendar, layout),
    total: spell("total"),
    current: spell("current"),
    longest: spell("longest"),
    best: spell("best"),
  };
}

function cellForKey(key: string, active: Cell | null, { weeks }: ContributionCalendar): Cell | null {
  const lastWeek = weeks.length - 1;
  const last = { w: lastWeek, d: weeks[lastWeek].days.length - 1 };
  if (key === "Home") return { w: 0, d: 0 };
  if (key === "End") return last;

  const step = ARROWS[key];
  if (!step) return null;
  const from = active ?? last;
  const w = clamp(from.w + step[0], 0, lastWeek);
  return { w, d: clamp(from.d + step[1], 0, weeks[w].days.length - 1) };
}

const isSameCell = (a: Cell | null, b: Cell | null) => a?.w === b?.w && a?.d === b?.d;

export function ShippingPanel({ calendar, summary }: ShippingPanelProps) {
  const board = useRef<HTMLDivElement>(null);
  const phase = useRevealOnce(board);
  const [active, setActive] = useState<Cell | null>(null);
  const [byKeyboard, setByKeyboard] = useState(false);
  const { arm, markHeard, setPress } = useShippingHint();
  const [wide, compact] = useMemo(
    () =>
      [wideLayout(calendar.weeks.length), compactLayout(calendar.weeks.length)].map((layout) => ({
        layout,
        faces: facesOf(calendar, summary, layout),
      })),
    [calendar, summary],
  );

  const sound = (from: BoardView, to: BoardView, ms: number, cause: FlipCause) => {
    // With reduced motion there is no flip to follow, so a press just taps.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      if (cause === "press") playCue("tap");
      return;
    }
    const { layout, faces } = window.matchMedia("(min-width: 640px)").matches ? wide : compact;
    const columns = turningColumns(faces[from], faces[to], layout);
    if (playFlipSound({ columns, cols: layout.cols, ms, cause })) markHeard();
  };
  const { flip, show, hold, settled } = useBoardFlip({ phase, onFlip: sound });

  // Until something flips, the words around the board already describe the total it opens on.
  const view = flip.id === 0 && !settled ? "total" : flip.to;

  // The hint waits until the board is at rest, and stays away if a flip was heard.
  useEffect(() => {
    if (settled) arm();
  }, [settled, arm]);

  // Touch has no hover, so a tap elsewhere is what clears the picked day.
  useEffect(() => {
    if (!active) return;
    const clear = (event: PointerEvent) => {
      if (!board.current?.contains(event.target as Node)) setActive(null);
    };
    document.addEventListener("pointerdown", clear);
    return () => document.removeEventListener("pointerdown", clear);
  }, [active]);

  const pick = (cell: Cell | null, held = false) => {
    if (isSameCell(active, cell)) return;
    setActive(cell);
    // A flip already has a sound of its own
    if (cell && !held && !flip.from) playHover();
  };

  const flipTo = (next: BoardView) => {
    setActive(null);
    show(next);
  };

  // For controls that hide once used: keyboard focus moves to the board they flipped.
  const flipFromControl = (next: BoardView, fromKeyboard: boolean) => {
    if (fromKeyboard) board.current?.focus({ preventScroll: true });
    flipTo(next);
  };

  useEffect(() => {
    setPress((fromKeyboard) => flipFromControl(view === "year" ? "total" : "year", fromKeyboard));
    return () => setPress(null);
  });

  const onKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === "Escape") return setActive(null);
    const next = cellForKey(event.key, active, calendar);
    if (!next) return;
    event.preventDefault();
    if (view !== "year") show("year");
    setActive(next);
  };

  const boardProps = {
    calendar,
    flip,
    active,
    onPick: (cell: Cell | null, held?: boolean) => {
      if (view === "year") pick(cell, held);
    },
    onPress: (cell: Cell | null) => {
      if (view === "year") setActive(cell);
      else flipTo("year");
    },
  };

  const activeDay = active && calendar.weeks[active.w].days[active.d];
  const note =
    view !== "year" ? (
      viewNote(view, summary)
    ) : activeDay ? (
      dayNote(activeDay.count, activeDay.date)
    ) : byKeyboard ? (
      "use the arrow keys to explore days"
    ) : (
      <>
        every dot is a day. <span className="[@media(hover:none)]:hidden">point at one</span>
        <span className="hidden [@media(hover:none)]:inline">tap one</span>
      </>
    );
  // The automatic flips stay quiet: only what the visitor did is announced.
  const announced = (view === "year" && activeDay) || flip.cause === "press";

  return (
    <>
      <div
        ref={board}
        role="group"
        tabIndex={0}
        aria-label={`Contribution board, ${formatNumber(summary.total)} contributions in the last year. Use the arrow keys to explore days.`}
        data-view={flip.to}
        className="-mx-1.5 -mt-1.5 cursor-pointer rounded-[10px] bg-board-panel px-3 py-2 sm:-mx-2 sm:-mt-2 sm:px-3.5 sm:pb-2.5 sm:pt-[18px]"
        onKeyDown={onKeyDown}
        onFocus={(event) => setByKeyboard(event.target.matches(":focus-visible"))}
        onBlur={() => {
          setActive(null);
          setByKeyboard(false);
        }}
        onPointerMove={(event) => {
          if (event.pointerType !== "touch") hold();
        }}
      >
        <div className="hidden sm:block">
          <FlipBoard {...wide} {...boardProps} />
        </div>
        <div className="mx-auto max-w-[420px] sm:hidden">
          <FlipBoard {...compact} {...boardProps} />
        </div>
      </div>

      <div className="mb-3.5 mt-3 flex min-h-11 items-center justify-between gap-3">
        <p className="text-[14px] leading-snug text-mute">{note}</p>
        <p aria-live="polite" className="sr-only">
          {announced && note}
        </p>
        {view === "year" && <BoardLegend />}
        {view !== "year" && (settled || flip.cause === "press") && (
          <button
            type="button"
            data-own-sound
            className="press h-11 flex-none rounded-full border border-faint px-4 text-[14px] text-ink"
            onClick={(event) => flipFromControl("year", event.detail === 0)}
          >
            show the year
          </button>
        )}
      </div>

      <ShippingStats
        stats={statsOf(summary)}
        phase={phase}
        active={view}
        // Compared with the board itself, which shows the year before its first flip.
        onPress={(key) => flipTo(flip.to === key ? "year" : key)}
      />
    </>
  );
}
