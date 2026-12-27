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
            className="reveal-rise py-3.5 text-[15px] sm:grid sm:grid-cols-[4.75rem_minmax(0,1fr)_auto] sm:items-baseline sm:gap-x-3"
          >
            <p className="text-ink sm:col-start-2 sm:row-start-1">{entry.role}</p>
            {/* sm:contents lets the organisation and years take their own grid columns */}
            <p className="text-mute sm:contents">
              <span className="sm:col-start-3 sm:row-start-1 sm:text-right">
                {entry.org}
                {entry.status && (
                  <span className="text-faint">
                    {"\u00a0· "}
                    <span className="whitespace-nowrap">{entry.status}</span>
                  </span>
                )}
              </span>
              <span className="text-faint sm:hidden">{"\u00a0· "}</span>
              <span className="whitespace-nowrap text-[13px] tabular-nums text-faint sm:col-start-1 sm:row-start-1">
                {yearsLabel(entry)}
              </span>
            </p>
            {entry.summary && (
              <p className="mt-1 text-pretty text-mute sm:col-span-2 sm:col-start-2">
                {entry.summary}
              </p>
            )}
          </li>
        ))}
      </ol>
    </RevealOnce>
  );
}
