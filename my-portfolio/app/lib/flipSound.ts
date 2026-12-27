import type { FlipCause } from "app/components/useBoardFlip";
import { BOARD_ROWS, SWEEP_SHARE, TURN_SHARE, type TurningColumn } from "./flipBoard";
import { isSoundOn, subscribeSound } from "./sound";

// A press sits level with the click sounds; the tour repeats by itself, so it stays well under.
const VOLUME: Record<FlipCause, number> = { press: 2, tour: 0.8 };
const COLUMNS_PER_POP = 3;
const FADE_CONSTANT_S = 0.02;
const ATTACK_S = 0.002;
const SILENT = 0.0001;

type Pop = { from: number; to: number; level: number; pan: number; at: number; length: number };

let context: AudioContext | null = null;
let output: GainNode | null = null;

// Cuelume keeps its audio context to itself, so the board has one of its own.
function createContext(): AudioContext | null {
  if (context) return context;
  const Context =
    window.AudioContext ??
    (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Context) return null;

  context = new Context();
  subscribeSound(() => {
    if (!isSoundOn()) fadeOut();
  });
  return context;
}

function fadeOut() {
  if (context && output) output.gain.setTargetAtTime(0, context.currentTime, FADE_CONSTANT_S);
  output = null;
}

function playPop(ctx: BaseAudioContext, out: AudioNode, { from, to, level, pan, at, length }: Pop) {
  const tone = ctx.createOscillator();
  const gain = ctx.createGain();
  const panner = ctx.createStereoPanner();

  tone.frequency.setValueAtTime(from, at);
  tone.frequency.exponentialRampToValueAtTime(to, at + length * 0.7);
  gain.gain.setValueAtTime(SILENT, at);
  gain.gain.exponentialRampToValueAtTime(level, at + ATTACK_S);
  gain.gain.exponentialRampToValueAtTime(SILENT, at + length);
  panner.pan.value = pan;

  tone.connect(gain).connect(panner).connect(out);
  tone.start(at);
  tone.stop(at + length + 0.02);
}

// A repeatable scatter, so pops don't climb in a ruler-straight line.
const jitter = (seed: number) => (Math.abs(Math.sin(seed * 127.1) * 43758.5453) % 1) * 60;

export function scheduleFlip(
  ctx: BaseAudioContext,
  out: AudioNode,
  columns: TurningColumn[],
  cols: number,
  ms: number,
  start: number,
) {
  // When the column at this share of the board is edge-on, matching the CSS sweep.
  const edgeAt = (share: number) => start + ((0.5 * TURN_SHARE + share * SWEEP_SHARE) * ms) / 1000;

  columns
    .filter((_, i) => i % COLUMNS_PER_POP === 0)
    .forEach(({ col, moved }) => {
      const share = col / cols;
      const pitch = 260 + 360 * share + jitter(col);
      playPop(ctx, out, {
        from: pitch,
        to: pitch * 1.9,
        level: (0.08 + 0.12 * Math.sqrt(moved / BOARD_ROWS)) * (0.3 + 0.7 * share),
        pan: (share - 0.5) * 1.1,
        at: edgeAt(share),
        length: 0.09,
      });
    });
  playPop(ctx, out, { from: 420, to: 880, level: 0.16, pan: 0, at: edgeAt(1) + 0.1, length: 0.14 });
}

// Browsers only let audio start from inside a press.
export function primeFlipSound() {
  if (isSoundOn()) void createContext()?.resume();
}

type FlipSoundOptions = {
  columns: TurningColumn[];
  cols: number;
  ms: number;
  cause: FlipCause;
};

// Returns whether the flip will be heard. A flip nobody pressed is never queued for later.
export function playFlipSound({ columns, cols, ms, cause }: FlipSoundOptions): boolean {
  fadeOut();
  if (!isSoundOn() || columns.length === 0) return false;

  const ctx = cause === "press" ? createContext() : context;
  if (!ctx) return false;
  if (cause === "press") void ctx.resume();
  else if (ctx.state !== "running") return false;

  output = ctx.createGain();
  output.gain.value = VOLUME[cause];
  output.connect(ctx.destination);
  scheduleFlip(ctx, output, columns, cols, ms, ctx.currentTime + 0.02);
  return true;
}
