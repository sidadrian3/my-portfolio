import type { SpotifyTrack } from "app/lib/spotify";
import { AlbumArt } from "./AlbumArt";

const ROW = "flex items-center gap-4 rounded-2xl bg-surface p-4 sm:gap-6";
const COVER = "w-[120px] shrink-0 rounded-lg sm:w-[160px]";

export function FeaturedTrack({
  label,
  track,
  live,
}: {
  label: string;
  track: SpotifyTrack;
  live: boolean;
}) {
  return (
    <a
      href={track.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`group ${ROW}`}
    >
      <AlbumArt track={track} sizes="(min-width: 640px) 160px, 120px" className={COVER} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2 text-[13px] text-mute">
          {live && <span className="h-1.5 w-1.5 rounded-full bg-accent-now" aria-hidden="true" />}
          {label}
        </span>
        <span className="mt-1.5 line-clamp-2 text-[18px] font-semibold leading-tight tracking-[-0.01em] text-ink decoration-1 underline-offset-4 group-hover:underline sm:text-[24px]">
          {track.title}
        </span>
        <span className="mt-1.5 block truncate text-[15px] text-mute">{track.artist}</span>
        <span className="block truncate text-[13px] text-faint">{track.album}</span>
      </span>
    </a>
  );
}

export function FeaturedTrackSkeleton() {
  return (
    <div aria-hidden="true" className={ROW}>
      <div className={`aspect-square bg-line motion-safe:animate-pulse ${COVER}`} />
      <div className="flex-1 space-y-2.5">
        <div className="h-3 w-20 rounded-[4px] bg-line motion-safe:animate-pulse" />
        <div className="h-5 w-3/5 rounded-[4px] bg-line motion-safe:animate-pulse" />
        <div className="h-3.5 w-2/5 rounded-[4px] bg-line motion-safe:animate-pulse" />
      </div>
    </div>
  );
}
