import { yearsLabel, type TimelineEntry } from "app/lib/content/experience";
import { RevealOnce } from "./RevealOnce";

export function ExperienceRows({ entries }: { entries: TimelineEntry[] }) {
  return (
    <RevealOnce>
      <ol className="rounded-2xl bg-surface px-4 py-2 sm:px-5">
        {entries.map((entry, index) => (
          <li
            key={entry.org}
            style={{ "--i": index } as React.CSSProperties}
            className="reveal-rise grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-3 py-3.5 text-[15px] sm:grid-cols-[4.75rem_minmax(0,1fr)]"
          >
            <p className="text-ink sm:col-start-2 sm:row-start-1">{entry.role}</p>
            <p className="whitespace-nowrap text-[13px] tabular-nums text-faint sm:col-start-1 sm:row-start-1">
              {yearsLabel(entry)}
            </p>
            <p className="col-span-2 text-mute sm:col-span-1 sm:col-start-2">
              {entry.org}
              {entry.status && (
                <span className="text-faint">
                  {"\u00a0· "}
                  <span className="whitespace-nowrap">{entry.status}</span>
                </span>
              )}
            </p>
            {entry.summary && (
              <p className="col-span-2 mt-1 text-pretty text-mute sm:col-span-1 sm:col-start-2">
                {entry.summary}
              </p>
            )}
          </li>
        ))}
      </ol>
    </RevealOnce>
  );
}
