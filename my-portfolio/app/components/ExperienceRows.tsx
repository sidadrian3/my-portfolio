import type { TimelineEntry } from "app/lib/content/experience";
import { RevealOnce } from "./RevealOnce";

export function ExperienceRows({ entries }: { entries: TimelineEntry[] }) {
  return (
    <RevealOnce>
      <ol className="rounded-2xl bg-surface px-4 py-2 sm:px-5">
        {entries.map((entry, index) => (
          <li
            key={entry.org}
            style={{ "--i": index } as React.CSSProperties}
            className="reveal-rise grid grid-cols-[3rem_minmax(0,1fr)] items-baseline gap-x-3 py-2.5 text-[15px] sm:grid-cols-[3rem_minmax(0,1fr)_auto]"
          >
            <span className="text-[13px] tabular-nums text-faint">{entry.start}</span>
            <span className="text-ink">{entry.role}</span>
            <span className="col-start-2 text-mute sm:col-start-3 sm:text-right">{entry.org}</span>
          </li>
        ))}
      </ol>
    </RevealOnce>
  );
}
