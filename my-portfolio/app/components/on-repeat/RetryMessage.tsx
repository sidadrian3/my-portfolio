import { formatWait } from "app/lib/format";
import type { RetryState } from "./useOnRepeat";

export function RetryMessage({
  children,
  onRetry,
  retryState,
  retryAt,
}: {
  children: React.ReactNode;
  onRetry: () => void;
  retryState: RetryState;
  retryAt: number | null;
}) {
  const trying = retryState === "trying";
  // The now playing checks re-render this, so the button comes back once the wait is over
  const wait = retryAt ? retryAt - Date.now() : 0;
  if (wait > 0) {
    return (
      <p className="text-[15px] text-mute">
        {children} Check back in {formatWait(wait)}.
      </p>
    );
  }
  return (
    <p className="text-[15px] text-mute">
      {children}{" "}
      {retryState === "failed" && "Still no luck. "}
      {/* aria-disabled, because a disabled button loses focus */}
      <button
        type="button"
        onClick={onRetry}
        aria-disabled={trying}
        className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
      >
        {trying ? "Trying…" : "Try again"}
      </button>
    </p>
  );
}
