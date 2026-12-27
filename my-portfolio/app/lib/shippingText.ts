import type { ContributionSummary, Streak } from "./contributions";
import { wordWidth, type BoardLayout, type StatKey } from "./flipBoard";
import { formatNumber } from "./format";

export type Stat = { key: StatKey; value: number; label: string; sub: string };

const dayFormat = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});
const compactFormat = new Intl.NumberFormat("en-US", {
  notation: "compact",
  maximumFractionDigits: 1,
});

export const monthDay = (iso: string) =>
  dayFormat.format(new Date(`${iso}T00:00:00Z`)).toLowerCase();

function streakRange({ from, to }: Streak, separator: string) {
  if (!from || !to) return "—";
  return from === to ? monthDay(from) : `${monthDay(from)}${separator}${monthDay(to)}`;
}

export function statsOf({ total, current, longest, best }: ContributionSummary): Stat[] {
  return [
    { key: "total", value: total, label: "github contributions", sub: "last 12 months" },
    {
      key: "current",
      value: current.length,
      label: "day streak",
      sub: current.from ? `since ${monthDay(current.from)}` : "—",
    },
    {
      key: "longest",
      value: longest.length,
      label: "longest streak",
      sub: streakRange(longest, " – "),
    },
    {
      key: "best",
      value: best?.count ?? 0,
      label: "best day",
      sub: best ? monthDay(best.date) : "—",
    },
  ];
}

const fits = (word: string, { cols }: BoardLayout) => wordWidth(word) <= cols;

// Two bands leave room for a second line, so a wide board joins the parts and a compact one stacks them.
const arrange = (value: string, unit: string, { bands }: BoardLayout) =>
  bands === 1 ? [`${value} ${unit}`] : [value, unit];

export function boardWords(
  key: StatKey,
  { total, current, longest, best }: ContributionSummary,
  layout: BoardLayout,
): string[] {
  switch (key) {
    case "total": {
      const full = formatNumber(total);
      return [fits(full, layout) ? full : compactFormat.format(total)];
    }
    case "current":
    case "longest": {
      const { length } = key === "current" ? current : longest;
      return arrange(formatNumber(length), length === 1 ? "DAY" : "DAYS", layout);
    }
    case "best": {
      if (!best) return ["0"];
      const count = formatNumber(best.count);
      const date = monthDay(best.date).toUpperCase();
      const full = arrange(count, date, layout);
      return full.every((line) => fits(line, layout))
        ? full
        : arrange(count, date.split(" ")[0], layout);
    }
  }
}

export function dayNote(count: number, iso: string): string {
  const noun = count === 1 ? "contribution" : "contributions";
  return `${formatNumber(count)} ${noun} on ${monthDay(iso)}`;
}

export function viewNote(key: StatKey, { current, longest, best }: ContributionSummary): string {
  switch (key) {
    case "total":
      return "github contributions in the last 12 months";
    case "current":
      return current.from ? `current streak, since ${monthDay(current.from)}` : "no current streak";
    case "longest":
      return longest.from ? `longest streak, ${streakRange(longest, " to ")}` : "no streak yet";
    case "best":
      return best ? `best day: ${dayNote(best.count, best.date)}` : "no contributions yet";
  }
}
