"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { NowPlayingData, SpotifyTrack } from "app/lib/spotify";
import { fetchNowPlaying, fetchTracks, POLL_MS, TABS, type Feeds, type TabId } from "./feeds";

export type Featured = { label: string; track: SpotifyTrack; live: boolean };

function useNowPlaying() {
  const [now, setNow] = useState<NowPlayingData | null>(null);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const poll = async () => {
      if (document.hidden) return;
      const data = await fetchNowPlaying();
      if (cancelled) return;
      setNow(data);
      setSettled(true);
    };

    const onVisibility = () => {
      if (!document.hidden) void poll();
    };

    void poll();
    const interval = setInterval(poll, POLL_MS);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      cancelled = true;
      clearInterval(interval);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return { now, settled };
}

function pickFeatured(nowTrack: SpotifyTrack | null, feeds: Feeds): Featured | null {
  if (nowTrack) return { label: "Now playing", track: nowTrack, live: true };
  const lastPlayed = feeds.recent?.[0];
  if (lastPlayed) return { label: "Last played", track: lastPlayed, live: false };
  const topThisMonth = feeds.short_term?.[0];
  if (topThisMonth) return { label: "#1 this month", track: topThisMonth, live: false };
  return null;
}

export function useFeaturedTrack(): {
  status: "loading" | "ready" | "failed";
  featured: Featured | null;
  feeds: Feeds;
  load: (tab: TabId) => void;
} {
  const { now, settled: nowSettled } = useNowPlaying();
  const [feeds, setFeeds] = useState<Feeds>({});
  const requested = useRef(new Set<TabId>());

  const load = useCallback((tab: TabId) => {
    if (requested.current.has(tab)) return;
    requested.current.add(tab);
    const url = TABS.find((t) => t.id === tab)?.url;
    if (!url) return;
    void fetchTracks(url).then((tracks) => setFeeds((prev) => ({ ...prev, [tab]: tracks })));
  }, []);

  useEffect(() => {
    load("recent");
    load("short_term");
  }, [load]);

  const isPlaying = Boolean(now?.isPlaying && now.title && now.songUrl);
  const featured = pickFeatured(isPlaying ? (now as SpotifyTrack) : null, feeds);

  const recentSettled = feeds.recent !== undefined;
  const recentOk = Boolean(feeds.recent);
  const everythingFailed = recentSettled && feeds.short_term === null && !recentOk && !isPlaying;
  // An empty recent list still has to wait for the top tracks, or the fallback flashes first
  const headerSettled =
    nowSettled && recentSettled && (Boolean(feeds.recent?.[0]) || feeds.short_term !== undefined);

  const status = everythingFailed ? "failed" : headerSettled ? "ready" : "loading";

  return { status, featured, feeds, load };
}
