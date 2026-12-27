import type { RetryState } from "./useOnRepeat";

export function RetryMessage({
  children,
  onRetry,
  retryState,
}: {
  children: React.ReactNode;
  onRetry: () => void;
  retryState: RetryState;
}) {
  const trying = retryState === "trying";
  return (
    <p className="text-[15px] text-mute">
      {children}{" "}
      {retryState === "failed" && "still no luck. "}
      {/* aria-disabled, because a disabled button loses focus */}
      <button
        type="button"
        onClick={onRetry}
        aria-disabled={trying}
        className="inline-flex min-h-11 items-center text-ink underline underline-offset-4"
      >
        {trying ? "trying…" : "try again"}
      </button>
    </p>
  );
}
