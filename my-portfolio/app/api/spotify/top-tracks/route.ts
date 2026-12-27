import { NextRequest, NextResponse } from "next/server";
import { getTopTracks, topTracksWaitSeconds } from "../../../lib/spotify";

const TIME_RANGES = ["short_term", "medium_term", "long_term"];

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const requestedRange = searchParams.get("time_range") ?? "";
  const timeRange = TIME_RANGES.includes(requestedRange) ? requestedRange : "short_term";
  const requested = parseInt(searchParams.get("limit") ?? "10", 10);
  const limit = Math.min(10, Math.max(1, Number.isNaN(requested) ? 10 : requested));

  try {
    const tracks = await getTopTracks(timeRange, limit);
    return NextResponse.json({ items: tracks });
  } catch (error) {
    console.error("Spotify top tracks error:", error);
    const wait = topTracksWaitSeconds();
    if (wait) {
      return NextResponse.json(
        { error: "Rate limited" },
        { status: 429, headers: { "Retry-After": String(wait) } }
      );
    }
    return NextResponse.json(
      { error: "Failed to fetch top tracks" },
      { status: 500 }
    );
  }
}
