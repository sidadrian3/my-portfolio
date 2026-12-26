"use client";

import { useEffect, useState } from "react";
import { FeaturedTrack, FeaturedTrackSkeleton } from "./FeaturedTrack";
import { CoverShelf, CoverShelfSkeleton } from "./CoverShelf";
import { SpotifyBreak } from "./CurrentTrack";
import { TABS, type TabId } from "./feeds";
import { useFeaturedTrack } from "./useFeaturedTrack";

export function OnRepeat() {
  const { status, featured, feeds, load } = useFeaturedTrack();
  const [selected, setSelected] = useState<TabId | null>(null);

  useEffect(() => {
    if (selected) load(selected);
  }, [selected, load]);

  if (status === "failed") return <SpotifyBreak />;

  const recentSettled = feeds.recent !== undefined;
  const recentOk = Boolean(feeds.recent);
  const active: TabId | null = selected ?? (recentSettled ? (recentOk ? "recent" : "short_term") : null);
  const visibleTabs = recentOk ? TABS : TABS.filter((t) => t.id !== "recent");
  const activeFeed = active ? feeds[active] : undefined;

  return (
    <div>
      {status === "loading" ? <FeaturedTrackSkeleton /> : featured && <FeaturedTrack {...featured} />}

      <div
        role="group"
        aria-label="Track list"
        className="mt-5 flex min-h-10 flex-wrap items-center gap-x-5"
      >
        {recentSettled &&
          visibleTabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              aria-pressed={active === tab.id}
              onClick={() => setSelected(tab.id)}
              className={`min-h-10 text-[14px] underline-offset-[10px] decoration-1 [@media(hover:hover)_and_(pointer:fine)]:hover:text-ink ${
                active === tab.id ? "text-ink underline" : "text-mute"
              }`}
            >
              {tab.label}
            </button>
          ))}
      </div>

      <div className="mt-4">
        {activeFeed === undefined && <CoverShelfSkeleton />}
        {activeFeed === null && (
          <p className="text-[15px] text-mute">couldn&apos;t load these. try another tab.</p>
        )}
        {activeFeed && <CoverShelf tracks={activeFeed} />}
      </div>
    </div>
  );
}
