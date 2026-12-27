const DOTS = ["bg-board-off", "bg-board-1", "bg-board-2", "bg-board-3", "bg-board-4"];

export function BoardLegend() {
  return (
    <div
      aria-hidden="true"
      className="flex flex-none items-center gap-1 whitespace-nowrap text-[13px] text-mute"
    >
      <span>Less</span>
      {/* Board black in both themes, because the lime is unreadable on light grey */}
      <span className="flex gap-0.5 rounded-full bg-board-panel p-1.5">
        {DOTS.map((dot) => (
          <span key={dot} className={`h-2 w-2 rounded-full ${dot}`} />
        ))}
      </span>
      <span>More</span>
    </div>
  );
}
