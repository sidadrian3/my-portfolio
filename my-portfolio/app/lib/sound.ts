export type Cue = "tap" | "toggle" | "success";

type Cuelume = typeof import("cuelume");

const STORAGE_KEY = "sound";
const VOLUME = 0.8;
// Next to a press. Hovers come in bursts, so they stay quieter and keep a gap.
const HOVER_VOLUME = 0.35;
const HOVER_GAP_MS = 60;
const EMPHASIS = { tap: "subtle", toggle: "normal", success: "subtle" } as const;

let enabled: boolean | null = null;
let library: Cuelume | null = null;
let loading: Promise<Cuelume | null> | null = null;
let latestRequest = 0;
let lastHoverAt = -HOVER_GAP_MS;
const listeners: (() => void)[] = [];

function readChoice(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

function saveChoice(on: boolean) {
  try {
    if (on) localStorage.removeItem(STORAGE_KEY);
    else localStorage.setItem(STORAGE_KEY, "off");
  } catch {
    // Blocked storage: the choice still holds until reload.
  }
}

function load() {
  loading ??= import("cuelume").then(
    (loaded) => {
      loaded.setTheme("bubble");
      loaded.setVolume(VOLUME);
      library = loaded;
      return loaded;
    },
    () => {
      loading = null;
      return null;
    },
  );
  return loading;
}

const notify = () => listeners.slice().forEach((listener) => listener());

// Off until restoreSound has read the saved choice.
export function isSoundOn(): boolean {
  return enabled ?? false;
}

export function subscribeSound(listener: () => void): () => void {
  listeners.push(listener);
  return () => {
    const index = listeners.indexOf(listener);
    if (index >= 0) listeners.splice(index, 1);
  };
}

export function restoreSound() {
  if (enabled === null) {
    enabled = readChoice();
    notify();
  }
  if (enabled) void load();
  return enabled;
}

export async function setSound(on: boolean) {
  const request = ++latestRequest;
  enabled = on;
  saveChoice(on);
  notify();
  if (!on) {
    library?.setEnabled(false);
    return;
  }
  // No await once loaded, so the confirmation stays inside the press that asked for it.
  const loaded = library ?? (await load());
  if (!loaded || request !== latestRequest) return;
  loaded.setEnabled(true);
  playCue("tap");
}

export function playCue(cue: Cue, direction?: "forward" | "back") {
  if (!enabled) return;
  library?.play(cue, { emphasis: EMPHASIS[cue], direction });
}

export function playHover() {
  if (!enabled) return;
  const now = performance.now();
  if (now - lastHoverAt < HOVER_GAP_MS) return;
  lastHoverAt = now;
  library?.play("tap", { emphasis: EMPHASIS.tap, volume: HOVER_VOLUME });
}

// iOS only starts audio inside a press, so call this before any awaited work.
export function primeAudio() {
  if (enabled) void library?.unlock();
}
