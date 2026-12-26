"use client";

import { useLampTint } from "../useLampTint";
import { useDominantColor } from "./coverColor";
import { FeaturedTrack, FeaturedTrackSkeleton } from "./FeaturedTrack";
import { useFeaturedTrack } from "./useFeaturedTrack";

export function SpotifyBreak() {
  return <p className="text-[15px] text-mute">spotify&apos;s taking a break.</p>;
}

export function CurrentTrack() {
  const { status, featured } = useFeaturedTrack();
  const liveArtUrl = featured?.live ? featured.track.albumImageUrl : undefined;
  useLampTint(useDominantColor(liveArtUrl));

  if (status === "loading") return <FeaturedTrackSkeleton />;
  if (status === "failed" || !featured) return <SpotifyBreak />;
  return <FeaturedTrack {...featured} />;
}
