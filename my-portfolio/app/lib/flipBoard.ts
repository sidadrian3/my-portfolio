import type { ContributionCalendar } from "./github";
import { GLYPHS, GLYPH_WIDTH } from "./dotFont";

export const BOARD_ROWS = 17;
// One dot turns for part of a flip; the start of each turn sweeps across the columns in the rest.
export const TURN_SHARE = 1 / 2.4;
export const SWEEP_SHARE = 1.4 / 2.4;

export type StatKey = "total" | "current" | "longest" | "best";
export type BoardView = "year" | StatKey;
export type BoardLayout = { cols: number; bands: 1 | 2 };
export type Cell = { w: number; d: number };
export type Spot = { col: number; row: number };
export type Face = number[];
export type TurningColumn = { col: number; moved: number };

const DAYS_IN_WEEK = 7;
const BAND_STEP = 8;
const LETTER_GAP = 1;
const SPACE_WIDTH = 3;
const MARK_WIDTH = 2;
const TOP_ROW = 1;
const LIT = 4;

const MARKS: Record<string, [number, number][]> = {
  ",": [
    [1, 5],
    [1, 6],
    [0, 7],
  ],
  ".": [[0, 6]],
};

export function wideLayout(weeks: number): BoardLayout {
  return { cols: weeks, bands: 1 };
}

export function compactLayout(weeks: number): BoardLayout {
  return { cols: Math.ceil(weeks / 2), bands: 2 };
}

const firstRow = ({ bands }: BoardLayout) => (bands === 1 ? 5 : TOP_ROW);

export function spotOf({ w, d }: Cell, layout: BoardLayout): Spot {
  const band = Math.floor(w / layout.cols);
  return { col: w % layout.cols, row: firstRow(layout) + band * BAND_STEP + d };
}

export function cellAt(
  { col, row }: Spot,
  { weeks }: ContributionCalendar,
  layout: BoardLayout,
): Cell | null {
  const inBoard = row - firstRow(layout);
  const band = Math.floor(inBoard / BAND_STEP);
  const d = inBoard - band * BAND_STEP;
  if (col < 0 || col >= layout.cols || band < 0 || band >= layout.bands || d >= DAYS_IN_WEEK) return null;
  const w = band * layout.cols + col;
  return weeks[w]?.days[d] ? { w, d } : null;
}

function advanceOf(character: string): number {
  if (character === " ") return SPACE_WIDTH;
  return (character in MARKS ? MARK_WIDTH : GLYPH_WIDTH) + LETTER_GAP;
}

export function wordWidth(word: string): number {
  return word.split("").reduce((width, character) => width + advanceOf(character), 0) - LETTER_GAP;
}

function dotsOf(character: string): [number, number][] {
  if (character in MARKS) return MARKS[character];
  return (GLYPHS[character] ?? "")
    .split("")
    .flatMap((bit, i): [number, number][] =>
      bit === "1" ? [[i % GLYPH_WIDTH, Math.floor(i / GLYPH_WIDTH)]] : [],
    );
}

const blankFace = ({ cols }: BoardLayout): Face => new Array(cols * BOARD_ROWS).fill(0);

export function yearFace({ weeks }: ContributionCalendar, layout: BoardLayout): Face {
  const face = blankFace(layout);
  weeks.forEach(({ days }, w) =>
    days.forEach(({ level }, d) => {
      const { col, row } = spotOf({ w, d }, layout);
      face[col + row * layout.cols] = level;
    }),
  );
  return face;
}

export function wordFace(lines: string[], layout: BoardLayout): Face {
  const face = blankFace(layout);
  const zoomY = lines.length === 1 ? 2 : 1;

  lines.forEach((word, line) => {
    const zoomX = lines.length === 1 && wordWidth(word) * 2 <= layout.cols ? 2 : 1;
    const top = TOP_ROW + line * BAND_STEP;
    let left = Math.floor((layout.cols - wordWidth(word) * zoomX) / 2);

    for (const character of word.split("")) {
      for (const [x, y] of dotsOf(character)) {
        for (let dy = 0; dy < zoomY; dy++) {
          for (let dx = 0; dx < zoomX; dx++) {
            face[left + x * zoomX + dx + (top + y * zoomY + dy) * layout.cols] = LIT;
          }
        }
      }
      left += advanceOf(character) * zoomX;
    }
  });
  return face;
}

const monthName = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

// A month is labelled at the week holding its first day.
export function monthLabels(
  { weeks }: ContributionCalendar,
  { cols }: BoardLayout,
): { name: string; col: number; band: number; end: boolean }[] {
  return weeks.flatMap(({ days }, w) => {
    const first = days.find(({ date }) => date.endsWith("-01"));
    if (!first) return [];
    const name = monthName.format(new Date(`${first.date}T00:00:00Z`)).toLowerCase();
    const col = w % cols;
    // A label in the last column has to grow leftwards or the board's edge cuts it off.
    return [{ name, col, band: Math.floor(w / cols), end: col === cols - 1 }];
  });
}

export function turningColumns(from: Face, to: Face, { cols }: BoardLayout): TurningColumn[] {
  const moved: number[] = new Array(cols).fill(0);
  to.forEach((level, i) => {
    if (level !== from[i]) moved[i % cols]++;
  });
  return moved.flatMap((count, col) => (count > 0 ? [{ col, moved: count }] : []));
}
