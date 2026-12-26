"use client";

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
          className={`reveal-rise min-h-11 border-t-2 pt-3 text-left transition-colors duration-200 ${
            active === key ? "border-ink" : "border-line hover:border-faint"
          }`}
          onClick={() => onPress(key)}
        >
          <span className="block text-[26px] font-[650] leading-tight tracking-[-0.03em] tabular-nums text-ink">
            {formatNumber(value)}
          </span>
          <span className="block text-[13px] text-mute">{label}</span>
          <span className="block text-[13px] text-faint">{sub}</span>
        </button>
      ))}
    </div>
  );
}
