"use client";

import { useState } from "react";
import { RANKINGS, type RankingId } from "./feeds";
import { OnRepeatCard } from "./OnRepeatCard";
import { Podium, PodiumSkeleton } from "./Podium";
import { useOnRepeat } from "./useOnRepeat";

export function OnRepeat() {
  const { status, featured, rankings, load } = useOnRepeat(10);
  const [selected, setSelected] = useState<RankingId>("short_term");
  const [shown, setShown] = useState<RankingId>("short_term");

  // The previous ranking stays up until the selected one has an answer
  const waiting = rankings[selected] === undefined;
  if (!waiting && shown !== selected) setShown(selected);
  const tracks = rankings[waiting ? shown : selected];

  const select = (id: RankingId) => {
    setSelected(id);
    load(id);
  };

  return (
    <OnRepeatCard status={status} featured={featured}>
      <div role="group" aria-label="Which ranking" className="grid grid-cols-3 gap-2">
        {RANKINGS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => select(id)}
            className={`press h-11 whitespace-nowrap rounded-[10px] text-[14px] ${
              selected === id ? "bg-ink text-surface" : "bg-line text-ink [.light_&]:bg-bg"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="mt-5">
        {tracks === undefined && <PodiumSkeleton full />}
        {tracks === null && (
          <p className="text-[15px] text-mute">couldn&apos;t load these. try another one.</p>
        )}
        {tracks && <Podium tracks={tracks} full dimmed={waiting} />}
      </div>
    </OnRepeatCard>
  );
}
