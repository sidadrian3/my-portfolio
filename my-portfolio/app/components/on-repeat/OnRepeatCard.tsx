import { LogoRow, NowStrip, NowStripSkeleton } from "./NowStrip";
import type { Featured, OnRepeatStatus } from "./useOnRepeat";

export function SpotifyBreak() {
  return <p className="text-[15px] text-mute">spotify&apos;s taking a break.</p>;
}

export function OnRepeatCard({
  status,
  featured,
  children,
}: {
  status: OnRepeatStatus;
  featured: Featured | null;
  children: React.ReactNode;
}) {
  if (status === "failed") return <SpotifyBreak />;

  return (
    <div className="rounded-2xl bg-surface p-4 sm:p-6">
      {status === "loading" && <NowStripSkeleton />}
      {status === "ready" && (featured ? <NowStrip {...featured} /> : <LogoRow />)}
      <div className="my-4 h-px bg-ink/10 sm:my-5" />
      {children}
    </div>
  );
}
