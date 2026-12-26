import type { SpotifyTrack } from "app/lib/spotify";
import { BLOCK_HEIGHT, COVER_WIDTH, PLACE_COLUMN, PodiumPlace, type PlaceRank } from "./PodiumPlace";

const RANKS: PlaceRank[] = [1, 2, 3];
const LIST = "grid grid-cols-3 items-end gap-x-2 border-b-2 border-line sm:border-b-0";
const PLACE = "row-start-1 min-w-0";

export function Podium({ tracks }: { tracks: SpotifyTrack[] }) {
  return (
    <ol role="list" className={LIST}>
      {RANKS.map((rank) => {
        const track = tracks[rank - 1];
        if (!track) return null;
        return (
          <li key={rank} className={`${PLACE} ${PLACE_COLUMN[rank]}`}>
            <PodiumPlace track={track} rank={rank} size="home" />
          </li>
        );
      })}
    </ol>
  );
}

export function PodiumSkeleton() {
  const block = "bg-line motion-safe:animate-pulse";
  return (
    <div aria-hidden="true" className={LIST}>
      {RANKS.map((rank) => (
        <div key={rank} className={`flex flex-col items-center gap-2 ${PLACE} ${PLACE_COLUMN[rank]}`}>
          <div className={`aspect-square w-full rounded-lg ${COVER_WIDTH.home} ${block}`} />
          <div className={`w-full rounded-t-lg ${BLOCK_HEIGHT.home[rank]} ${block}`} />
        </div>
      ))}
    </div>
  );
}
