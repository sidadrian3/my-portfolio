import type { NowPlayingData, RecentTrack, SpotifyTrack } from "app/lib/spotify";

export const POLL_MS = 30_000;
const TIMEOUT_MS = 10_000;

export type RankingId = "short_term" | "medium_term" | "long_term";

export const RANKINGS: { id: RankingId; label: string }[] = [
  { id: "short_term", label: "last 4 weeks" },
  { id: "medium_term", label: "last 6 months" },
  { id: "long_term", label: "all time" },
];

// missing = not loaded, null = failed
export type Rankings = Partial<Record<RankingId, SpotifyTrack[] | null>>;

// A request that never answers would leave the loading placeholders up for good
// AbortSignal.timeout is missing before Safari 16, which Next still supports
function fetchWithTimeout(url: string) {
  const controller = new AbortController();
  setTimeout(() => controller.abort(), TIMEOUT_MS);
  return fetch(url, { signal: controller.signal });
}

async function fetchTracks(url: string): Promise<SpotifyTrack[] | null> {
  try {
    const res = await fetchWithTimeout(url);
    if (!res.ok) return null;
    const json: { items?: SpotifyTrack[] } = await res.json();
    return json.items ?? null;
  } catch {
    return null;
  }
}

export async function fetchNowPlaying(): Promise<NowPlayingData | null> {
  try {
    const res = await fetchWithTimeout("/api/spotify/now-playing");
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
    const res = await fetchWithTimeout("/api/spotify/recently-played?limit=1");
    if (!res.ok) return null;
    const json: { items?: RecentTrack[] } = await res.json();
    return json.items?.[0] ?? null;
  } catch {
    return null;
  }
}
