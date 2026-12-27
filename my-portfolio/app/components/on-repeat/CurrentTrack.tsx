"use client";

import { useLampTint } from "../useLampTint";
import { useDominantColor } from "./coverColor";
import { OnRepeatCard } from "./OnRepeatCard";
import { Podium, PodiumMessage, PodiumSkeleton } from "./Podium";
import { RetryMessage } from "./RetryMessage";
import { useOnRepeat } from "./useOnRepeat";

export function CurrentTrack() {
  const { status, featured, rankings, retry, retryState } = useOnRepeat(3);
  const liveArtUrl = featured?.live ? featured.track.albumImageUrl : undefined;
  useLampTint(useDominantColor(liveArtUrl));
  const tracks = rankings.short_term;

  return (
    <OnRepeatCard status={status} featured={featured} onRetry={retry} retryState={retryState}>
      <p className="text-[14px] leading-5 text-mute">most played, last 4 weeks</p>
      <div className="mt-5">
        {tracks === undefined && <PodiumSkeleton />}
        {tracks === null && (
          <PodiumMessage>
            <RetryMessage onRetry={retry} retryState={retryState}>
              couldn&apos;t load these.
            </RetryMessage>
          </PodiumMessage>
        )}
        {tracks && <Podium tracks={tracks} />}
      </div>
    </OnRepeatCard>
  );
}
