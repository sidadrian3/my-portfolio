import Image from "next/image";
import { AlbumArt } from "./AlbumArt";
import type { Featured } from "./useOnRepeat";

// Below 390px the longest label does not fit beside the logo, so the logo takes its own line
const ROW = "flex gap-3 max-[389px]:min-h-[90px] max-[389px]:items-center sm:gap-4";
const COVER = "w-[72px] shrink-0 rounded-lg";
const LOGO = { width: 77, height: 21 };

function SpotifyLogo() {
  return (
    <>
      <Image src="/spotify/logo-white.svg" alt="Spotify" {...LOGO} className="shrink-0 max-[389px]:self-end print:hidden [.light_&]:hidden" />
      <Image src="/spotify/logo-black.svg" alt="Spotify" {...LOGO} className="hidden shrink-0 max-[389px]:self-end print:block [.light_&]:block" />
    </>
  );
}

// With no song to show, Spotify still has to be credited for the rankings
export function LogoRow() {
  return (
    <div className="flex flex-col items-end">
      <SpotifyLogo />
    </div>
  );
}

export function NowStrip({ label, track, live }: Featured) {
  return (
    <a
      href={track.songUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label}: ${track.title} by ${track.artist}`}
      title={`${track.title} by ${track.artist}`}
      className={`group rounded-lg ${ROW}`}
    >
      <AlbumArt key={track.albumImageUrl} track={track} sizes="72px" className={COVER} />
      <span className="min-w-0 flex-1">
        <span className="flex items-center justify-between gap-2 max-[389px]:flex-col-reverse max-[389px]:items-start max-[389px]:gap-0">
          <span className="flex items-center gap-2 text-[13px] leading-5 text-mute">
            {live && <span className="h-[7px] w-[7px] rounded-full bg-accent-now" aria-hidden="true" />}
            {label}
          </span>
          <SpotifyLogo />
        </span>
        <span className="mt-0.5 line-clamp-2 text-[18px] [overflow-wrap:anywhere] sm:block sm:truncate font-[650] leading-[27px] tracking-[-0.02em] text-ink decoration-1 underline-offset-4 group-hover:underline sm:text-[22px]">
          {track.title}
        </span>
        <span className="block truncate text-[14px] leading-5 text-mute">{track.artist}</span>
      </span>
    </a>
  );
}

export function NowStripSkeleton() {
  const bar = "rounded-[4px] bg-ink/[0.16] motion-safe:animate-pulse";
  return (
    <div aria-hidden="true" className={ROW}>
      <div className={`aspect-square bg-ink/[0.16] motion-safe:animate-pulse ${COVER}`} />
      <div className="flex-1 space-y-2.5 pt-1">
        <div className={`h-3 w-20 ${bar}`} />
        <div className={`h-5 w-3/5 ${bar}`} />
        <div className={`h-3.5 w-2/5 ${bar}`} />
      </div>
    </div>
  );
}
