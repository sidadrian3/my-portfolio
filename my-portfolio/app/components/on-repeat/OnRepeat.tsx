"use client";

import { useState } from "react";
import { RANKINGS, type RankingId } from "./feeds";
import { OnRepeatCard } from "./OnRepeatCard";
import { Podium, PodiumMessage, PodiumSkeleton } from "./Podium";
import { RetryMessage } from "./RetryMessage";
import { useOnRepeat } from "./useOnRepeat";

export function OnRepeat() {
  const { status, featured, rankings, load, retry, retryState, retryAt } = useOnRepeat(10);
  const [selected, setSelected] = useState<RankingId>("short_term");
  const [shown, setShown] = useState<RankingId>("short_term");

  // The last ranking that loaded stays up until the selected one has an answer
  const waiting = rankings[selected] === undefined;
  if (rankings[selected] && shown !== selected) setShown(selected);
  const tracks = waiting ? (rankings[shown] ?? undefined) : rankings[selected];

  const select = (id: RankingId) => {
    setSelected(id);
    load(id);
  };

  return (
    <OnRepeatCard status={status} featured={featured} onRetry={retry} retryState={retryState} retryAt={retryAt}>
      <div role="group" aria-label="Which ranking" className="grid grid-cols-3 gap-2 max-[343px]:grid-cols-[auto_auto_auto]">
        {RANKINGS.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={selected === id}
            onClick={() => select(id)}
            className={`press h-11 whitespace-nowrap rounded-[10px] text-[14px] max-[343px]:text-[13px] ${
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
          <PodiumMessage>
            <RetryMessage onRetry={retry} retryState={retryState} retryAt={retryAt}>
              Couldn&apos;t load these.
            </RetryMessage>
          </PodiumMessage>
        )}
        {tracks && <Podium tracks={tracks} full dimmed={waiting} />}
      </div>
    </OnRepeatCard>
  );
}
