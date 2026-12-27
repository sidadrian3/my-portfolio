import {
  BOARD_ROWS,
  SWEEP_SHARE,
  TURN_SHARE,
  cellAt,
  monthLabels,
  spotOf,
  type BoardLayout,
  type BoardView,
  type Cell,
  type Face,
} from "app/lib/flipBoard";
import type { ContributionCalendar } from "app/lib/github";
import type { Flip } from "./useBoardFlip";

const PITCH = 10;
const RADIUS = 4.1;
const ACTIVE_RADIUS = 5.8;
const LABEL_ROW = 16;
const LEVEL_FILL = ["", "fill-board-1", "fill-board-2", "fill-board-3", "fill-board-4"];

const centre = (index: number) => index * PITCH + PITCH / 2;

type FlipBoardProps = {
  layout: BoardLayout;
  calendar: ContributionCalendar;
  faces: Record<BoardView, Face>;
  flip: Flip;
  active: Cell | null;
  onPick: (cell: Cell | null, held?: boolean) => void;
  onPress: (cell: Cell | null) => void;
};

export function FlipBoard({ layout, calendar, faces, flip, active, onPick, onPress }: FlipBoardProps) {
  const { cols, bands } = layout;
  const top = bands === 2 ? LABEL_ROW : 0;
  const width = cols * PITCH;
  const height = top + BOARD_ROWS * PITCH + LABEL_ROW;
  const to = faces[flip.to];
  const from = flip.from ? faces[flip.from] : to;
  const activeSpot = active && spotOf(active, layout);
  // Sizes are in board units, which shrink with the screen; these keep the month names at 12px or more
  const monthSize =
    bands === 2 ? "text-[13.5px] min-[360px]:text-[12px] min-[390px]:text-[10.5px] min-[460px]:text-[9px]" : "text-[12.5px] md:text-[11px]";

  const cellUnder = (event: React.MouseEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const scale = box.width / width;
    const col = Math.floor((event.clientX - box.left) / scale / PITCH);
    const row = Math.floor(((event.clientY - box.top) / scale - top) / PITCH);
    return cellAt({ col, row }, calendar, layout);
  };

  const dot = (index: number, level: number, motion = "") => {
    if (level === 0) return null;
    const col = index % cols;
    return (
      <circle
        key={`${motion}${index}`}
        className={`${LEVEL_FILL[level]} ${motion}`}
        cx={centre(col)}
        cy={top + centre(Math.floor(index / cols))}
        r={RADIUS}
        style={motion ? ({ "--col": col / cols } as React.CSSProperties) : undefined}
      />
    );
  };

  return (
    <svg
      aria-hidden="true"
      viewBox={`0 0 ${width} ${height}`}
      data-cols={cols}
      data-top={top}
      className="block h-auto w-full"
      style={
        {
          "--half-turn": `${(flip.ms * TURN_SHARE) / 2}ms`,
          "--sweep": `${flip.ms * SWEEP_SHARE}ms`,
        } as React.CSSProperties
      }
      onPointerMove={(event) => {
        if (event.pointerType !== "touch") onPick(cellUnder(event), event.buttons !== 0);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== "touch") onPick(null);
      }}
      onClick={(event) => onPress(cellUnder(event))}
    >
      {/* Zero-length dashes with round caps draw every unlit dot in one path */}
      <path
        className="fill-none stroke-board-off"
        strokeWidth={RADIUS * 2}
        strokeLinecap="round"
        strokeDasharray={`0 ${PITCH}`}
        d={Array.from({ length: BOARD_ROWS }, (_, row) => `M${PITCH / 2} ${top + centre(row)}H${width}`).join("")}
      />
      <g key={flip.id}>
        {to.map((level, i) => (level === from[i] ? dot(i, level) : null))}
        {to.map((level, i) => (level === from[i] ? null : dot(i, from[i], "board-out")))}
        {to.map((level, i) => (level === from[i] ? null : dot(i, level, "board-in")))}
        {flip.to === "year" &&
          monthLabels(calendar, layout).map(({ name, col, band, end }) => (
            <text
              key={`${band}-${col}`}
              className={`fill-[#a0a0a0] ${monthSize} ${flip.from ? "board-month" : ""}`}
              x={end ? (col + 1) * PITCH - 1 : col * PITCH + 1}
              textAnchor={end ? "end" : "start"}
              y={bands === 2 && band === 0 ? LABEL_ROW - 5 : height - 3}
            >
              {name}
            </text>
          ))}
      </g>
      {activeSpot && (
        <circle
          className="fill-white"
          cx={centre(activeSpot.col)}
          cy={top + centre(activeSpot.row)}
          r={ACTIVE_RADIUS}
        />
      )}
    </svg>
  );
}
