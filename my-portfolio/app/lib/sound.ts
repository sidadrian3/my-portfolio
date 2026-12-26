export type Cue = "tap" | "toggle" | "success";

type Cuelume = typeof import("cuelume");

const STORAGE_KEY = "sound";
const VOLUME = 0.8;
const EMPHASIS = { tap: "subtle", toggle: "normal", success: "subtle" } as const;

let enabled: boolean | null = null;
let library: Cuelume | null = null;
let loading: Promise<Cuelume | null> | null = null;
let latestRequest = 0;

function readChoice(): boolean {
  try {
    return localStorage.getItem(STORAGE_KEY) === "on";
  } catch {
    return false;
  }
}

function saveChoice(on: boolean) {
  try {
    if (on) localStorage.setItem(STORAGE_KEY, "on");
    else localStorage.removeItem(STORAGE_KEY);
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

export function restoreSound() {
  enabled ??= readChoice();
  if (enabled) void load();
  return enabled;
}

export async function setSound(on: boolean) {
  const request = ++latestRequest;
  enabled = on;
  saveChoice(on);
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

// iOS only starts audio inside a press, so call this before any awaited work.
export function primeAudio() {
  if (enabled) void library?.unlock();
}
