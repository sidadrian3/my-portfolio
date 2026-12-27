"use client";

import { FiGrid } from "react-icons/fi";
import type { BoardView, StatKey } from "app/lib/flipBoard";
import { formatNumber } from "app/lib/format";
import type { Stat } from "app/lib/shippingText";
import type { RevealPhase } from "./useRevealOnce";

type ShippingStatsProps = {
  stats: Stat[];
  phase: RevealPhase;
  active: BoardView;
  onPress: (key: StatKey) => void;
};

export function ShippingStats({ stats, phase, active, onPress }: ShippingStatsProps) {
  return (
    <div data-reveal={phase} className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      {stats.map(({ key, value, label, sub }, index) => (
        <button
          key={key}
          type="button"
          data-own-sound
          aria-pressed={active === key}
          aria-label={`${label}, ${formatNumber(value)}, show on the board`}
          style={{ "--i": index } as React.CSSProperties}
          className={`reveal-rise min-h-11 border-t-2 pt-3 text-left transition-colors duration-200 no-js:border-line ${
            active === key ? "border-ink" : "border-faint"
          }`}
          disabled={phase === "waiting"}
          onClick={() => onPress(key)}
        >
          <span className="flex items-center gap-1.5">
            <span className="text-[26px] font-[650] leading-tight tracking-[-0.03em] tabular-nums text-ink">
              {formatNumber(value)}
            </span>
            <FiGrid
              aria-hidden="true"
              size={14}
              className={`transition-colors duration-150 motion-reduce:transition-none no-js:hidden ${
                active === key ? "text-ink" : "text-faint"
              }`}
            />
          </span>
          <span className="block text-[13px] text-mute">{label}</span>
          <span className="block text-[13px] text-faint">{sub}</span>
        </button>
      ))}
    </div>
  );
}
