import { useEffect, useRef } from "react";
import { LogoRow, NowStrip, NowStripSkeleton } from "./NowStrip";
import { RetryMessage } from "./RetryMessage";
import type { Featured, OnRepeatStatus, RetryState } from "./useOnRepeat";

const ANNOUNCEMENT: Record<RetryState, string> = {
  idle: "",
  trying: "trying again…",
  done: "music loaded.",
  failed: "still couldn't load.",
};

export function OnRepeatCard({
  status,
  featured,
  onRetry,
  retryState,
  retryAt,
  children,
}: {
  status: OnRepeatStatus;
  featured: Featured | null;
  onRetry: () => void;
  retryState: RetryState;
  retryAt: number | null;
  children: React.ReactNode;
}) {
  const card = useRef<HTMLDivElement>(null);

  // A retry can remove the focused button. A partial success does too, so "failed" is covered
  useEffect(() => {
    const settled = retryState === "done" || retryState === "failed";
    if (settled && document.activeElement === document.body) {
      card.current?.focus({ preventScroll: true });
    }
  }, [retryState]);

  return (
    <div
      ref={card}
      tabIndex={-1}
      className={`rounded-2xl ${status === "failed" ? "" : "bg-surface p-4 sm:p-6"}`}
    >
      <p role="status" className="sr-only">
        {ANNOUNCEMENT[retryState]}
      </p>
      {status === "failed" ? (
        <RetryMessage onRetry={onRetry} retryState={retryState} retryAt={retryAt}>
          spotify&apos;s taking a break.
        </RetryMessage>
      ) : (
        <>
          <p className="hidden text-[15px] text-mute no-js:block">my music needs javascript to load.</p>
          <div className="no-js:hidden">
            {status === "loading" && <NowStripSkeleton />}
            {status === "ready" && (featured ? <NowStrip {...featured} /> : <LogoRow />)}
            <div className="my-4 h-px bg-ink/10 sm:my-5" />
            {children}
          </div>
        </>
      )}
    </div>
  );
}
