"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { NowPlayingData, RecentTrack, SpotifyTrack } from "app/lib/spotify";
import { timeAgo } from "app/lib/timeAgo";
import {
  fetchLastPlayed,
  fetchNowPlaying,
  fetchRanking,
  POLL_MS,
  type RankingId,
  type Rankings,
} from "./feeds";

export type Featured = { label: string; track: SpotifyTrack; live: boolean };
export type OnRepeatStatus = "loading" | "ready" | "failed";

type Seen = { track: SpotifyTrack; at: number };
type Check = { playing: SpotifyTrack | null; seen: Seen | null; at: number; reached: boolean };

function playingTrack(data: NowPlayingData | null): SpotifyTrack | null {
  return data?.isPlaying && data.title && data.songUrl ? (data as SpotifyTrack) : null;
}

function useListening() {
  const [check, setCheck] = useState<Check | null>(null);
  const [lastPlayed, setLastPlayed] = useState<RecentTrack | null | undefined>(undefined);

  useEffect(() => {
    let cancelled = false;
    let misses = 0;

    const checkNow = async () => {
      if (document.hidden) return;
      const data = await fetchNowPlaying();
      if (cancelled) return;
      const at = Date.now();
      const playing = playingTrack(data);
      misses = data ? 0 : misses + 1;
      // One failed check is not the end of a song
      const keepPrevious = misses === 1;
      setCheck((prev) =>
        prev && keepPrevious
          ? prev
          : {
              playing,
              seen: playing ? { track: playing, at } : (prev?.seen ?? null),
              at,
              reached: data !== null,
            }
      );
    };

    const checkLastPlayed = async () => {
      if (document.hidden) return;
      const track = await fetchLastPlayed();
      if (!cancelled) setLastPlayed((prev) => track ?? prev ?? null);
    };

    const checkBoth = () => {
      void checkNow();
      void checkLastPlayed();
    };

    checkBoth();
    const interval = setInterval(checkNow, POLL_MS);
    document.addEventListener("visibilitychange", checkBoth);

    return () => {
      cancelled = true;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", checkBoth);
    };
  }, []);

  return { check, lastPlayed };
}

function pickFeatured(
  { playing, seen, at }: Check,
  lastPlayed: RecentTrack | null | undefined,
  topTrack: SpotifyTrack | undefined
): Featured | null {
  if (playing) return { label: "now playing", track: playing, live: true };

  const played = lastPlayed ? { track: lastPlayed, at: Date.parse(lastPlayed.playedAt) } : null;
  const latest = seen && (!played || seen.at > played.at) ? seen : played;
  if (latest) {
    return { label: `last played ${timeAgo(latest.at, at)}`, track: latest.track, live: false };
  }
  return topTrack ? { label: "#1, last 4 weeks", track: topTrack, live: false } : null;
}

export function useOnRepeat(limit: number): {
  status: OnRepeatStatus;
  featured: Featured | null;
  rankings: Rankings;
  load: (id: RankingId) => void;
} {
  const { check, lastPlayed } = useListening();
  const [rankings, setRankings] = useState<Rankings>({});
  const requested = useRef(new Set<RankingId>());

  const load = useCallback(
    (id: RankingId) => {
      if (requested.current.has(id)) return;
      requested.current.add(id);
      // A retry goes back to loading instead of showing the old failure
      setRankings((prev) => (prev[id] === null ? { ...prev, [id]: undefined } : prev));
      void fetchRanking(id, limit).then((tracks) => {
        if (!tracks) requested.current.delete(id);
        setRankings((prev) => ({ ...prev, [id]: tracks }));
      });
    },
    [limit]
  );

  useEffect(() => load("short_term"), [load]);

  const featured = check && pickFeatured(check, lastPlayed, rankings.short_term?.[0]);

  // A song that is not live can still be replaced until both earlier sources have answered
  const certain =
    check &&
    (check.playing ||
      (lastPlayed !== undefined && (featured || rankings.short_term !== undefined)));
  const unreachable = check && !featured && !check.reached && rankings.short_term === null;
  const status = !certain ? "loading" : unreachable ? "failed" : "ready";

  return { status, featured: status === "ready" ? featured : null, rankings, load };
}
