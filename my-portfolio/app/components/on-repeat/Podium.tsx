import type { SpotifyTrack } from "app/lib/spotify";
import { AlbumArt } from "./AlbumArt";
import { BLOCK_HEIGHT, COVER_WIDTH, PLACE_COLUMN, PodiumPlace, type PlaceRank } from "./PodiumPlace";

const RANKS: PlaceRank[] = [1, 2, 3];
const LIST_RANKS = [4, 5, 6, 7, 8, 9, 10];
const PLACE = "row-start-1 min-w-0";

// One list for all ten: on wide screens the three places span the seven rows beside them
const LIST = {
  home: "grid grid-cols-3 items-end gap-x-2 border-b-2 border-ink/10 sm:border-b-0",
  full: "grid grid-cols-3 items-end gap-x-2 sm:grid-cols-[124px_124px_124px_minmax(0,1fr)] sm:grid-rows-[repeat(7,minmax(43px,auto))]",
};
const SPAN = { home: "", full: "sm:row-end-8" };

const ROW = "col-span-3 min-w-0 sm:col-span-1 sm:col-start-4 sm:pl-4";
// On phones a line separates the podium from the rows below it
const FIRST_ROW = "mt-2.5 border-t-2 border-ink/10 pt-2 sm:mt-0 sm:border-t-0 sm:pt-0";

function PodiumRow({ track, rank }: { track: SpotifyTrack; rank: number }) {
  const name = `${track.title} by ${track.artist}`;
  return (
    <a
      href={track.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={name}
      className="group flex h-[46px] items-center gap-2.5 rounded sm:h-[43px]"
    >
      <span className="w-5 shrink-0 text-right text-[15px] font-[650] text-mute">{rank}</span>
      <AlbumArt key={track.albumImageUrl} track={track} sizes="34px" className="w-[34px] shrink-0 rounded" />
      <span className="min-w-0">
        <span className="block truncate text-[14px] leading-[18px] text-ink decoration-1 underline-offset-2 group-hover:underline">
          {track.title}
        </span>
        <span className="block truncate text-[12px] leading-4 text-mute">{track.artist}</span>
      </span>
    </a>
  );
}

export function Podium({
  tracks,
  full = false,
  dimmed = false,
}: {
  tracks: SpotifyTrack[];
  full?: boolean;
  dimmed?: boolean;
}) {
  const size = full ? "full" : "home";
  return (
    <ol
      role="list"
      aria-busy={dimmed}
      className={`transition-opacity duration-200 motion-reduce:transition-none ${dimmed ? "opacity-60" : ""} ${LIST[size]}`}
    >
      {RANKS.map((rank) => {
        const track = tracks[rank - 1];
        if (!track) return null;
        return (
          <li key={rank} className={`${PLACE} ${SPAN[size]} ${PLACE_COLUMN[rank]}`}>
            <PodiumPlace track={track} rank={rank} size={size} />
          </li>
        );
      })}
      {full &&
        LIST_RANKS.map((rank) => {
          const track = tracks[rank - 1];
          if (!track) return null;
          return (
            <li key={rank} className={`${ROW} ${rank === 4 ? FIRST_ROW : ""}`}>
              <PodiumRow track={track} rank={rank} />
            </li>
          );
        })}
    </ol>
  );
}

export function PodiumSkeleton({ full = false }: { full?: boolean }) {
  const size = full ? "full" : "home";
  const block = "bg-line motion-safe:animate-pulse";
  return (
    <div aria-hidden="true" className={LIST[size]}>
      {RANKS.map((rank) => (
        <div key={rank} className={`flex flex-col items-center gap-2 ${PLACE} ${SPAN[size]} ${PLACE_COLUMN[rank]}`}>
          <div className={`aspect-square w-full rounded-lg ${COVER_WIDTH[size]} ${block}`} />
          <div className={`w-full rounded-t-lg ${BLOCK_HEIGHT[size][rank]} ${block}`} />
        </div>
      ))}
      {full &&
        LIST_RANKS.map((rank) => (
          <div key={rank} className={`${ROW} ${rank === 4 ? FIRST_ROW : ""}`}>
            <div className="flex h-[46px] items-center gap-2.5 sm:h-[43px]">
              <div className="w-5 shrink-0" />
              <div className={`h-[34px] w-[34px] shrink-0 rounded ${block}`} />
              <div className={`h-3 w-2/5 rounded-[4px] ${block}`} />
            </div>
          </div>
        ))}
    </div>
  );
}

// Holds the podium's height, so a failure does not move the page
export function PodiumMessage({ full = false, children }: { full?: boolean; children: React.ReactNode }) {
  return (
    <div className="relative">
      <div className="invisible">
        <PodiumSkeleton full={full} />
      </div>
      <p className="absolute inset-0 text-[15px] text-mute">{children}</p>
    </div>
  );
}
