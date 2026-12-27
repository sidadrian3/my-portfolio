"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { NowPlayingData, RecentTrack, SpotifyTrack } from "app/lib/spotify";
import { timeAgo } from "app/lib/timeAgo";
import {
  fetchLastPlayed,
  fetchNowPlaying,
  fetchRanking,
  POLL_MS,
  RANKINGS,
  type RankingId,
  type Rankings,
} from "./feeds";

export type Featured = { label: string; track: SpotifyTrack; live: boolean };
export type OnRepeatStatus = "loading" | "ready" | "failed";
export type RetryState = "idle" | "trying" | "failed" | "done";

type Seen = { track: SpotifyTrack; at: number };
type Check = { playing: SpotifyTrack | null; seen: Seen | null; at: number; reached: boolean };

function playingTrack(data: NowPlayingData | null): SpotifyTrack | null {
  return data?.isPlaying && data.title && data.songUrl ? (data as SpotifyTrack) : null;
}

function useListening() {
  const [check, setCheck] = useState<Check | null>(null);
  const [lastPlayed, setLastPlayed] = useState<RecentTrack | null | undefined>(undefined);
  // Asks both again, and answers whether now playing was reached
  const recheck = useRef<() => Promise<boolean>>(async () => false);

  useEffect(() => {
    let cancelled = false;
    let misses = 0;

    const checkNow = async () => {
      if (document.hidden) return false;
      const data = await fetchNowPlaying();
      if (cancelled) return false;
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
      return data !== null;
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

    recheck.current = async () => {
      const [reached] = await Promise.all([checkNow(), checkLastPlayed()]);
      return reached;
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

  return { check, lastPlayed, recheck };
}

function pickFeatured(
  { playing, seen, at }: Check,
  lastPlayed: RecentTrack | null | undefined,
  topTrack: SpotifyTrack | undefined
): Featured | null {
  if (playing) return { label: "Now playing", track: playing, live: true };

  const played = lastPlayed ? { track: lastPlayed, at: Date.parse(lastPlayed.playedAt) } : null;
  const latest = seen && (!played || seen.at > played.at) ? seen : played;
  if (latest) {
    return { label: `Last played ${timeAgo(latest.at, at)}`, track: latest.track, live: false };
  }
  return topTrack ? { label: "#1, last 4 weeks", track: topTrack, live: false } : null;
}

export function useOnRepeat(limit: number): {
  status: OnRepeatStatus;
  featured: Featured | null;
  rankings: Rankings;
  load: (id: RankingId) => void;
  retry: () => void;
  retryState: RetryState;
  retryAt: number | null;
} {
  const { check, lastPlayed, recheck } = useListening();
  const [rankings, setRankings] = useState<Rankings>({});
  const requested = useRef(new Set<RankingId>());
  const [retryState, setRetryState] = useState<RetryState>("idle");
  const retrying = useRef(false);
  const [holdBreak, setHoldBreak] = useState(false);
  const [retryAt, setRetryAt] = useState<number | null>(null);

  const request = useCallback(
    (id: RankingId) => {
      requested.current.add(id);
      return fetchRanking(id, limit).then(({ tracks, retryAt: until }) => {
        if (!tracks) requested.current.delete(id);
        // Never cleared: the rankings share one limit, and a cached one can still answer during it
        if (until) setRetryAt(until);
        setRankings((prev) => ({ ...prev, [id]: tracks }));
        return tracks;
      });
    },
    [limit]
  );

  const load = useCallback(
    (id: RankingId) => {
      if (requested.current.has(id)) return;
      // The last retry says nothing about this new request
      setRetryState((now) => (now === "failed" ? "idle" : now));
      // A retry goes back to loading instead of showing the old failure
      setRankings((prev) => (prev[id] === null ? { ...prev, [id]: undefined } : prev));
      void request(id);
    },
    [request]
  );

  const retry = async () => {
    if (retrying.current) return;
    retrying.current = true;
    setRetryState("trying");
    setHoldBreak(status === "failed");
    const failed = RANKINGS.filter(({ id }) => rankings[id] === null);
    const [reached, ...answers] = await Promise.all([
      recheck.current(),
      ...failed.map(({ id }) => request(id)),
    ]);
    retrying.current = false;
    // A missed now playing check must not report a ranking that did load as a failure
    const loaded = failed.length ? answers.every(Boolean) : reached;
    setRetryState(loaded ? "done" : "failed");
  };

  useEffect(() => load("short_term"), [load]);

  const featured = check && pickFeatured(check, lastPlayed, rankings.short_term?.[0]);

  // A song that is not live can still be replaced until both earlier sources have answered
  const certain =
    check &&
    (check.playing ||
      (lastPlayed !== undefined && (featured || rankings.short_term !== undefined)));
  const noRanking = rankings.short_term === null && !Object.values(rankings).some(Boolean);
  // Nothing to show: now playing is down, or it answered and there is no last played song either
  const unreachable =
    check && !featured && noRanking && (!check.reached || lastPlayed !== undefined);
  // The whole-card failure stays until its retry settles, so its button keeps focus
  const held = holdBreak && retryState === "trying";
  const status = held || unreachable ? "failed" : certain ? "ready" : "loading";

  return {
    status,
    featured: status === "ready" ? featured : null,
    rankings,
    load,
    retry: () => void retry(),
    retryState,
    retryAt,
  };
}
