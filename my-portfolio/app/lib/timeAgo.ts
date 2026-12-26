const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

function counted(amount: number, unit: string): string {
  const count = Math.floor(amount);
  return `${count} ${unit}${count === 1 ? "" : "s"} ago`;
}

export function timeAgo(then: number, now: number): string {
  const elapsed = now - then;
  if (elapsed < MINUTE) return "just now";

  if (elapsed < HOUR) return counted(elapsed / MINUTE, "minute");
  if (elapsed < DAY) return counted(elapsed / HOUR, "hour");
  return counted(elapsed / DAY, "day");
}
