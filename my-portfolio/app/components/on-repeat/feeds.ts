import type { NowPlayingData, RecentTrack, SpotifyTrack } from "app/lib/spotify";

export const SHELF_COUNT = 5;

export type TabId = "recent" | "short_term" | "medium_term" | "long_term";

export const TABS: { id: TabId; label: string; url: string }[] = [
  { id: "recent", label: "Recently played", url: `/api/spotify/recently-played?limit=${SHELF_COUNT}` },
  { id: "short_term", label: "4 weeks", url: `/api/spotify/top-tracks?time_range=short_term&limit=${SHELF_COUNT}` },
  { id: "medium_term", label: "6 months", url: `/api/spotify/top-tracks?time_range=medium_term&limit=${SHELF_COUNT}` },
  { id: "long_term", label: "All time", url: `/api/spotify/top-tracks?time_range=long_term&limit=${SHELF_COUNT}` },
];

export const POLL_MS = 30_000;

export type RankingId = "short_term" | "medium_term" | "long_term";

export const RANKINGS: { id: RankingId; label: string }[] = [
  { id: "short_term", label: "last 4 weeks" },
  { id: "medium_term", label: "last 6 months" },
  { id: "long_term", label: "all time" },
];

// missing = not loaded, null = failed
export type Rankings = Partial<Record<RankingId, SpotifyTrack[] | null>>;

// undefined = not loaded yet, null = failed
export type Feeds = Partial<Record<TabId, SpotifyTrack[] | null>>;

export async function fetchTracks(url: string): Promise<SpotifyTrack[] | null> {
  try {
    const res = await fetch(url);
    if (!res.ok) return null;
    const json: { items?: SpotifyTrack[] } = await res.json();
    return json.items ?? null;
  } catch {
    return null;
  }
}

export async function fetchNowPlaying(): Promise<NowPlayingData | null> {
  try {
    const res = await fetch("/api/spotify/now-playing");
    if (!res.ok) return null;
    return (await res.json()) as NowPlayingData;
  } catch {
    return null;
  }
}

export async function fetchRanking(id: RankingId, limit: number): Promise<SpotifyTrack[] | null> {
  const tracks = await fetchTracks(`/api/spotify/top-tracks?time_range=${id}&limit=${limit}`);
  return tracks?.length ? tracks : null;
}

export async function fetchLastPlayed(): Promise<RecentTrack | null> {
  try {
    const res = await fetch("/api/spotify/recently-played?limit=1");
    if (!res.ok) return null;
    const json: { items?: RecentTrack[] } = await res.json();
    return json.items?.[0] ?? null;
  } catch {
    return null;
  }
}
