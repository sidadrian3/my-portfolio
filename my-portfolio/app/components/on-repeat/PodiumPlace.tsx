"use client";

import type { SpotifyTrack } from "app/lib/spotify";
import { AlbumArt } from "./AlbumArt";
import { blockInk, useBlockColor } from "./blockColor";

export type PlaceRank = 1 | 2 | 3;

export const PLACE_COLUMN: Record<PlaceRank, string> = {
  1: "col-start-2",
  2: "col-start-1",
  3: "col-start-3",
};

export const COVER_WIDTH = { home: "sm:w-[104px]", full: "sm:w-[124px]" };

export const BLOCK_HEIGHT = {
  home: {
    1: "min-h-[164px] sm:min-h-[132px]",
    2: "min-h-[146px] sm:min-h-[118px]",
    3: "min-h-[128px] sm:min-h-[100px]",
  },
  full: {
    1: "min-h-[168px] sm:min-h-[172px]",
    2: "min-h-[148px] sm:min-h-[134px]",
    3: "min-h-[128px] sm:min-h-[100px]",
  },
};

const NUMBER_SIZE = {
  home: { 1: "text-[52px]", 2: "text-[40px]", 3: "text-[30px]" },
  full: { 1: "text-[56px] sm:text-[64px]", 2: "text-[40px] sm:text-[44px]", 3: "text-[30px] sm:text-[32px]" },
};

export function PodiumPlace({
  track,
  rank,
  size,
}: {
  track: SpotifyTrack;
  rank: PlaceRank;
  size: "home" | "full";
}) {
  const color = useBlockColor(track.albumImageUrl);
  const name = `${track.title} by ${track.artist}`;

  return (
    <a
      href={track.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={name}
      title={name}
      className="group flex w-full min-w-0 flex-col items-center gap-2 rounded-lg"
    >
      <AlbumArt
        key={track.albumImageUrl}
        track={track}
        sizes="(min-width: 640px) 124px, 33vw"
        className={`w-full rounded-lg ${COVER_WIDTH[size]}`}
      />
      <span
        data-block
        className={`flex w-full flex-col justify-between rounded-t-lg px-2.5 pb-2.5 pt-2 transition-colors duration-[280ms] motion-reduce:transition-none ${BLOCK_HEIGHT[size][rank]}`}
        // The colour is read from the cover, so it cannot be a class
        style={{ backgroundColor: color, color: blockInk(color) }}
      >
        <span className={`font-[650] leading-none tracking-[-0.04em] ${NUMBER_SIZE[size][rank]}`}>{rank}</span>
        <span>
          <span className="line-clamp-3 text-[13px] font-[650] leading-4 decoration-1 underline-offset-2 [overflow-wrap:anywhere] group-hover:underline sm:line-clamp-2">
            {track.title}
          </span>
          <span className="line-clamp-2 text-[12px] leading-4 [overflow-wrap:anywhere] sm:block sm:truncate">
            {track.artist}
          </span>
        </span>
      </span>
    </a>
  );
}
