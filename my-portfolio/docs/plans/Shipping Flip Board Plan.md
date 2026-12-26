# Shipping Flip Board Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Read `AGENTS.md` first.

**Goal:** Replace the Shipping contribution graph with a flip-dot board that shows the year, spells the stats and bubbles as it flips, and turn the site's speaker on by default.

**Architecture:** A pure module, `app/lib/flipBoard.ts`, turns the GitHub calendar into dot grids for two layouts. The server renders both layouts as SVG and CSS shows one, so nothing mismatches on load. A flip mounts only the dots that change and animates them with CSS. `app/lib/flipSound.ts` schedules the pops from the same column timing, and asks `app/lib/sound.ts` whether the speaker is on.

**Tech Stack:** Next.js 15, React 19, Tailwind 3, Web Audio, Cuelume 0.2.10 (unchanged)

**Spec:** `docs/specs/Shipping Flip Board Design Spec.md`

## Global Constraints

- No new dependencies. No `any`. No inline `style` unless the value is dynamic (per-column delays are).
- Every number, word and date comes from the live calendar. Copy is lowercase and exactly as in the spec.
- Lit steps: `#1f6b42`, `#2fa562`, `#55dd88`, `#d4f76e`. Unlit `#2a2a2a`. Panel `#0b0b0b` in both themes.
- First flip 1600ms, presses 900ms. One turn takes `1/2.4` of the flip; the sweep across the columns takes `1.4/2.4`.
- Layouts switch at 640px (`sm`).
- Animate transform only, with no React render per frame.
- One sound per press. None with the speaker off. None queued to play late.
- `tsconfig` targets ES5: don't loop over a `Map` or `Set` with `for…of`.
- Commits follow `feat(scope):` and carry no co-author lines. Stage only this work's files.

## Review Focus

1. **A press during a flip:** the board ends on the last thing pressed, with one sound still playing. (Task 3, Task 4)
2. **Speaker switched off mid-flip:** the pops stop at once. (Task 4)
3. **Storage blocked:** the speaker is on, can be turned off until reload, and throws no error. (Task 2)
4. **Hint pressed by keyboard:** it disappears, so focus moves to the board instead of being lost. (Task 5)
5. **Scrolling a phone with a finger on the board:** nothing flips, no day is picked and no sound plays. (Task 3)

## Checks

There is no test suite. Tests are throwaway scripts kept in the session scratchpad, not in the repo.

- **Logic:** run with Node 24, which reads TypeScript directly. Imports without an extension need a small `module.registerHooks` resolver in the scratchpad.
- **Browser:** Playwright from the npx cache against `http://localhost:3000`, which is Sid's own dev server. Don't stop or restart it. Run scenarios in parallel contexts and keep each script under a minute.
- **Sound:** wrap `start` on `OscillatorNode` in an init script to count and time pops. Tell the board's pops from Cuelume's by audio context.
- **Build:** never run `npm run build` in this folder while the dev server runs, because they share `.next`. Build in a temporary copy.

---

### Task 1: Dot grids and words

**Files:**
- Create: `app/lib/dotFont.ts`, `app/lib/flipBoard.ts`, `app/lib/shippingText.ts`

**Interfaces:**
- Consumes: `ContributionCalendar` (`app/lib/github.ts`), `ContributionSummary` (`app/lib/contributions.ts`), `formatNumber`.
- Produces:

```ts
// dotFont.ts: 5×7 glyphs as 35-character "0"/"1" strings, for 0-9 K and the letters in DAYS and the month names.
// Space is 3 columns wide. Comma and full stop are 2 wide plus a 1-column gap.
export const GLYPHS: Record<string, string>;

// flipBoard.ts
export const BOARD_ROWS = 17;
export const TURN_SHARE = 1 / 2.4;
export const SWEEP_SHARE = 1.4 / 2.4;
export type StatKey = "total" | "current" | "longest" | "best";
export type BoardView = "year" | StatKey;
export type BoardLayout = { cols: number; bands: 1 | 2 };
export type Cell = { w: number; d: number };        // week and day index in the calendar
export type Spot = { col: number; row: number };
export type Face = number[];                         // cols × BOARD_ROWS, values 0-4
export type TurningColumn = { col: number; moved: number }; // moved = dots that change

export function wideLayout(weeks: number): BoardLayout;    // cols = weeks, 1 band
export function compactLayout(weeks: number): BoardLayout; // cols = ceil(weeks / 2), 2 bands
export function spotOf(cell: Cell, layout: BoardLayout): Spot;
export function cellAt(spot: Spot, calendar: ContributionCalendar, layout: BoardLayout): Cell | null;
export function wordWidth(word: string): number;
export function yearFace(calendar: ContributionCalendar, layout: BoardLayout): Face;
export function wordFace(lines: string[], layout: BoardLayout): Face;
export function monthLabels(calendar: ContributionCalendar, layout: BoardLayout): { name: string; col: number; band: number }[];
export function turningColumns(from: Face, to: Face, layout: BoardLayout): TurningColumn[];

// shippingText.ts
export type Stat = { key: StatKey; value: number; label: string; sub: string };
export function monthDay(iso: string): string;              // "oct 7"
export function statsOf(summary: ContributionSummary): Stat[]; // labels and sub-lines as they are today
export function boardWords(key: StatKey, summary: ContributionSummary, layout: BoardLayout): string[];
export function viewNote(key: StatKey, summary: ContributionSummary): string;
export function dayNote(count: number, iso: string): string; // "100 contributions on oct 7"
```

Placement: one band starts at row 5. Two bands start at rows 1 and 9. A single line of words uses height zoom 2 from row 1, and width zoom 2 when it fits, else 1. Two lines use zoom 1 at rows 1 and 9. Words are centred, and a comma may hang to row 16.

- [ ] **Step 1: Write the failing logic script** with a fixture of 53 weeks ending 2026-12-26 (100 on oct 7, streak jul 30 to oct 11) and these assertions:

```ts
eq(compactLayout(53), { cols: 27, bands: 2 });
eq(spotOf({ w: 41, d: 3 }, wide), { col: 41, row: 8 });
eq(spotOf({ w: 41, d: 3 }, compact), { col: 14, row: 12 });
eq(cellAt({ col: 14, row: 12 }, calendar, compact), { w: 41, d: 3 });
eq(cellAt({ col: 0, row: 0 }, calendar, compact), null);
eq(wordWidth("3,454"), 26);
eq(wordWidth("100 NOV 14"), 53);
eq(boardWords("total", summary, compact), ["3,454"]);
eq(boardWords("total", { ...summary, total: 12345 }, compact), ["12.3K"]);
eq(boardWords("total", { ...summary, total: 12345 }, wide), ["12,345"]);
eq(boardWords("longest", summary, wide), ["74 DAYS"]);
eq(boardWords("longest", summary, compact), ["74", "DAYS"]);
eq(boardWords("current", oneDay, wide), ["1 DAY"]);
eq(boardWords("current", noStreak, wide), ["0 DAYS"]);
eq(boardWords("best", summary, compact), ["100", "OCT 7"]);
eq(boardWords("best", { ...summary, best: { date: "2026-11-14", count: 100 } }, compact), ["100", "NOV"]);
eq(boardWords("best", { ...summary, best: null }, wide), ["0"]);
eq(viewNote("total", summary), "contributions in the last 12 months");
eq(viewNote("current", summary), "current streak, since dec 22");
eq(viewNote("longest", summary), "longest streak, jul 30 to oct 11");
eq(viewNote("best", summary), "best day: 100 contributions on oct 7");
eq(viewNote("current", noStreak), "no current streak");
eq(viewNote("longest", noStreakEver), "no streak yet");
eq(viewNote("best", { ...summary, best: null }), "no contributions yet");
eq(dayNote(1, "2026-10-07"), "1 contribution on oct 7");
```

  Also assert: `yearFace` places every day's level at its spot in both layouts; `wordFace` never writes outside the grid for each case above; every letter of every month name has a 35-character glyph; `turningColumns(face, face)` is empty.
- [ ] **Step 2: Run it.** Expected: fails, modules not found.
- [ ] **Step 3: Implement the three modules** to the signatures above. A best-day date that does not fit its line drops the day number. A total that does not fit uses `Intl.NumberFormat` compact notation with one decimal.
- [ ] **Step 4: Run it.** Expected: all pass. `npm run typecheck` is clean.
- [ ] **Step 5: Commit** `feat(shipping): turn the calendar and stats into dot grids`

---

### Task 2: Speaker on by default

**Files:**
- Modify: `app/lib/sound.ts`, `docs/specs/Click Sounds Design Spec.md`
- Create: `app/components/useSoundOn.ts`

**Interfaces:**
- Produces:

```ts
// sound.ts, added
export function isSoundOn(): boolean;                          // false until restoreSound() has run
export function subscribeSound(listener: () => void): () => void; // fires after restoreSound and setSound
// useSoundOn.ts
export function useSoundOn(): boolean;                         // useSyncExternalStore, false on the server
```

- [ ] **Step 1: Write the failing browser script**, one context per case:
  - New visitor: button is labelled "Turn sounds off", Cuelume is requested, one press on a nav link starts one tap.
  - Turn off, reload: label is "Turn sounds on", `localStorage.sound === "off"`, a press starts nothing, Cuelume is not requested after the reload.
  - Turn on again, reload: on, and `localStorage.sound` is `null`.
  - `localStorage.sound` preset to `"on"`: on.
  - `localStorage` getters and setters throw: on, can be turned off, no page error.
- [ ] **Step 2: Run it.** Expected: the new visitor, saved "off" and blocked storage cases fail.
- [ ] **Step 3: Change `readChoice` to `getItem(...) !== "off"`** with `true` when storage throws, make `saveChoice` store `"off"` or remove the key, and add the two exports and the hook.
- [ ] **Step 4: Add a note under the Click Sounds spec's title:** sound is on by default since 2026-12-26, and a hint is allowed; link this spec.
- [ ] **Step 5: Run the script and typecheck.** Expected: pass.
- [ ] **Step 6: Commit** `feat(sound): turn the speaker on by default`

---

### Task 3: The board, silent

**Files:**
- Create: `app/components/FlipBoard.tsx` (draws one layout), `app/components/useBoardFlip.ts` (what is shown and the flip in progress)
- Modify: `app/components/ShippingPanel.tsx`, `app/components/ShippingStats.tsx`, `app/components/ContributionGraph.tsx`, `app/global.css`, `tailwind.config.js`
- Delete: `app/components/ContributionGrid.tsx`, `app/components/useCountUp.ts`

**Interfaces:**
- Consumes: everything from Task 1, `useRevealOnce`, `clamp`.
- Produces:

```ts
// useBoardFlip.ts
export type Flip = { id: number; from: BoardView | null; to: BoardView; ms: number }; // from null = at rest
export type FlipCause = "reveal" | "press";
export function useBoardFlip(options: {
  phase: RevealPhase;
  onFlip: (from: BoardView, to: BoardView, ms: number, cause: FlipCause) => void;
}): { flip: Flip; show: (view: BoardView) => void };

// FlipBoard.tsx
type FlipBoardProps = {
  layout: BoardLayout;
  calendar: ContributionCalendar;
  faces: Record<BoardView, Face>;
  flip: Flip;
  active: Cell | null;
  onPick: (cell: Cell | null) => void;   // mouse move over the year
  onPress: (cell: Cell | null) => void;  // click or tap
};

// ShippingStats.tsx
type ShippingStatsProps = { stats: Stat[]; phase: RevealPhase; active: BoardView; onPress: (key: StatKey) => void };
```

Decisions the implementer needs:

- **Resting state:** the server renders the total. After mount, while `phase` is `idle` and motion is allowed, the board shows the year. When `phase` becomes `play` it flips year → total in 1600ms. With reduced motion `phase` becomes `done` and it stays on the total. The line of text shows the total's note throughout, so nothing is announced on load.
- **Drawing:** pitch 10 units, radius 4.1. Unlit dots are one `<path>`. Lit dots that stay are plain circles. Each changing dot is an outgoing circle (`scaleY` 1 → 0, first half of its turn) and an incoming one (0 → 1, second half), keyed by `flip.id`, with `--col` for the delay and `--flip-ms` on the `<svg>`. With reduced motion outgoing dots are not displayed and incoming ones are not animated.
- **Layouts:** render both, `hidden sm:block` and `sm:hidden`. The compact one has `max-w-[420px] mx-auto`.
- **Touch:** pick a day on `click`, never on `pointerdown` or touch move. A tap outside the board clears the day.
- **Keyboard:** one `role="group"`, `tabIndex={0}` wrapper holds both layouts. Its label is "Contribution board, {total} contributions in the last year. Use the arrow keys to explore days." Carry over the key handling from `ContributionGrid.tsx`; an arrow, Home or End while words are up calls `show("year")` first and picks the day at once.
- **Stats:** `aria-pressed`, a 2px top border that is `ink` when active and `line` otherwise, at least 44px tall. Keep `reveal-rise`. Accessible name: "{label}, {value}, show on the board".
- **Text and button row:** the text is `aria-live="polite"`. The hint is "every dot is a day. point at one", with "tap one" swapped in by a `(hover: none)` media query. The button is a 44px outlined pill.
- **Colours:** replace the `--contrib-*` tokens with `--board-panel`, `--board-off` and `--board-1` to `--board-4`, defined once in `:root`. Delete every `.contrib-*` rule and keyframe. Keep `--accent-now`.
- **Skeleton:** same panel, row and stat boxes, so its height matches the loaded card at 390 and 1440px.

- [ ] **Step 1: Write the failing browser script** for `/` at 390 (touch) and 1440px. Read the shown word through `data-view` on the group. Assertions:
  - Scroll to the section: `data-view` goes `year` → `total` once, and does not repeat after scrolling away and back.
  - Each stat press gives its view, `aria-pressed` and exact `viewNote`; pressing it again gives `year`.
  - Button text alternates "show the year" / "show the total"; pressing the board while words are up gives `year`.
  - Hover (1440) and tap (390) on the oct 7 dot: text is that day's real `dayNote`. Leaving, or tapping outside, restores the hint.
  - Arrow Left twice from the board's focus shows the day before yesterday's note; Home and End reach the first and last day; Escape clears.
  - Two different stats pressed 100ms apart: ends on the second.
  - A touch drag that starts on the board and scrolls the page: `data-view` and the text do not change.
  - `document.documentElement.scrollWidth` equals the viewport at 360, 390 and 1440. No console errors.
  - Reduced motion: `total` from the start, and a press shows its view within 50ms. JavaScript off: the total's dots and all four stats are visible.
- [ ] **Step 2: Run it.** Expected: fails, no board.
- [ ] **Step 3: Build the hook, the board and the panel** as decided above, and delete the two old files.
- [ ] **Step 4: Run the script and typecheck.** Expected: pass. `grep -rn "contrib-" app tailwind.config.js` finds nothing.
- [ ] **Step 5: Look at screenshots** of every view at 390 and 1440px in both themes, plus one mid-flip, beside the mockups. Fix what looks wrong.
- [ ] **Step 6: Commit** `feat(shipping): replace the graph with a flip board`

---

### Task 4: The bubbles

**Files:**
- Create: `app/lib/flipSound.ts`
- Modify: `app/components/PressSounds.tsx`, `app/components/ShippingPanel.tsx`, `app/components/ShippingStats.tsx`

**Interfaces:**
- Consumes: `isSoundOn`, `subscribeSound`, `playCue`, `TurningColumn`, `TURN_SHARE`, `SWEEP_SHARE`.
- Produces:

```ts
// flipSound.ts
export function primeFlipSound(): void; // call inside a press; creates or resumes the context when the speaker is on
export function playFlipSound(options: {
  columns: TurningColumn[]; cols: number; ms: number; cause: FlipCause;
}): boolean; // true if it will be heard
```

The sound, taken from the approved mockup. `share = col / cols`, `edge = (0.5 * TURN_SHARE + share * SWEEP_SHARE) * ms`:

- A pop on every third changing column, at `edge`: a sine from `260 + 360 * share + jitter(0-60)` Hz to 1.9 times that over 63ms, lasting 90ms.
- Level `(0.08 + 0.12 * sqrt(moved / BOARD_ROWS)) * (0.3 + 0.7 * share)`, 2ms attack, exponential fall. Pan `(share - 0.5) * 1.1`.
- A last pop 100ms after the sweep ends: 420 → 880 Hz, level 0.16, 140ms, centred.
- Output gain is one constant, `VOLUME = 2`.

Rules: a new flip fades the previous one out over about 60ms, and so does switching the speaker off. A `reveal` plays only if the context is already `running`. A `press` resumes the context and plays. If Web Audio is missing, return `false`.

`PressSounds` calls `primeFlipSound()` on click and keydown, so an earlier press anywhere lets the first flip be heard on Safari too. Stats and the button get `data-own-sound`. With reduced motion a press calls `playCue("tap")` instead. The panel passes the columns of the layout on screen, using `matchMedia("(min-width: 640px)")`.

- [ ] **Step 1: Write the failing browser script.** Launch with the autoplay policy that requires a gesture. Assertions:
  - Scroll to the section without pressing: no pops during the flip or in the 3 seconds after it.
  - Press the page's nav first, then scroll: pops start with the first flip, in time order, within its 1600ms plus the last pop.
  - Each stat press, the button and the board: pops play, and Cuelume's tap does not. Pops are done within 1.1s.
  - Speaker off: no pops for any of these. Switched off 200ms into a flip: the output gain reaches 0 within 150ms.
  - Two presses 100ms apart: the first output's gain is falling to 0.
  - Reduced motion: a stat press gives one tap and no pops.
- [ ] **Step 2: Run it.** Expected: fails, no pops.
- [ ] **Step 3: Implement `flipSound.ts` and wire it in.**
- [ ] **Step 4: Run it, Task 2's script and typecheck.** Expected: pass.
- [ ] **Step 5: Render both layouts offline** with `OfflineAudioContext`. Expected: peak between 0.2 and 0.9, and loudness that rises across the sweep.
- [ ] **Step 6: Commit** `feat(shipping): bubble as the board flips`

---

### Task 5: The hint

**Files:**
- Create: `app/components/ShippingHint.tsx`
- Modify: `app/components/Section.tsx`, `app/components/ShippingPanel.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: `useSoundOn`, `playFlipSound`'s return value, `show` from `useBoardFlip`.
- Produces:

```ts
// ShippingHint.tsx, client
export function ShippingHintProvider({ children }: { children: React.ReactNode }): JSX.Element;
export function ShippingHint(): JSX.Element;
export function useShippingHint(): {
  arm: () => void;                                  // the first flip has finished
  markHeard: () => void;                            // a flip was heard: hide for good
  setPress: (press: (() => void) | null) => void;   // what pressing the hint does
};
// Section.tsx: new optional prop, rendered right after the h2 on the same baseline
note?: React.ReactNode;
```

Visible when armed, not heard, the speaker is on and motion is not reduced. Hidden means `invisible opacity-0`, which keeps its space and takes it out of the tab order. Fades over 300ms. Style: `text-[13px] text-mute`, `whitespace-nowrap`, no underline until hover, `data-own-sound`, padding that gives it a 44px tall press area without moving the row. Two spans hold "psst, click for sounds" and "psst, tap for sounds", swapped by `(hover: none)`. The panel calls `arm` 1600ms after the first flip starts and clears that timer on unmount.

- [ ] **Step 1: Write the failing browser script.** Assertions:
  - No earlier press: hidden before and during the first flip, visible after it, with the exact text for mouse and for touch.
  - Pressing it: the board goes to `year`, pops play, no tap plays, and it is hidden and stays hidden after more flips.
  - Pressed with Enter: focus lands on the board.
  - An earlier press on the page: never visible.
  - Speaker off: hidden. Turned on afterwards: visible. Reduced motion: never visible.
  - Heading row height and the "github ↗" position are the same hidden and visible. One line, no sideways scroll at 360px.
  - Hidden: not reachable with Tab, and absent from the accessibility tree.
- [ ] **Step 2: Run it.** Expected: fails, no hint.
- [ ] **Step 3: Implement** the provider around the Shipping `Section` in `page.tsx`, the `note` prop and the panel's calls.
- [ ] **Step 4: Run it and typecheck.** Expected: pass.
- [ ] **Step 5: Commit** `feat(shipping): hint that the board makes sounds`

---

### Task 6: Verify and record

- [ ] **Step 1: Run at the same time:** all browser scripts, the logic script, `npm run typecheck`, and `npm run build` in a temporary copy.
- [ ] **Step 2: Run the browser scripts once against the production build** in the copy, on another port.
- [ ] **Step 3: Check the page with a large word set:** the logic script's five-digit total and `NOV 14` cases drawn at 390 and 1440px.
- [ ] **Step 4: Screenshots** at 360, 390 and 1440px in both themes. Text contrast is at least 4.5:1, including month labels on the panel.
- [ ] **Step 5: Two-axis code review** with the `code-review` skill against `main`. Fix what holds up.
- [ ] **Step 6: Add `## Outcome`** to this plan (decisions, verification, notes), and commit the spec and plan: `docs: shipping flip board spec, plan and outcome`.
- [ ] **Step 7: Sid listens** on a computer and a real iPhone. `VOLUME` in `flipSound.ts` is the one number to change.

## Outcome

**Pipeline outcome:** built in one session on `feat/shipping-flip-board`
**What was built:** The Shipping graph is now a flip-dot board that shows the year, flips to each stat and bubbles as it turns. The speaker is on by default, and a hint beside the heading says there is sound.

**Decisions made:**
- Left/Right move a week and Up/Down a day, as the old graph did. The plan's "Arrow Left twice" check was wrong.
- The Suspense boundary and loading placeholder around the graph are gone. The page is prebuilt, but the boundary shipped the content hidden, so nothing showed without JavaScript. The spec's placeholder line no longer applies.
- The zero is plain, not slashed as in the mockup: stretched, it read as "Ø".
- The hint's press callback takes `fromKeyboard`, so focus can move to the board.

**Verification:** Throwaway scripts, run against the dev server and a production build in a copy: logic 161, speaker 18, board 79 (84 in production, with JavaScript off), sound 34, hint 34, review fixes 11. Text contrast at least 4.5:1 and no sideways scroll at 360, 390 and 1440px in both themes. Five-digit totals and a two-digit best date drawn correctly. The speaker script's "library requested" check fails only in production, where the library file is renamed; the tap itself sounds. After the last fixes the speaker script ran on the dev server only.

**Review:** Two reviewers (standards, spec). Fixed: the flip replaying after a phone rotated, the speaker button not unlocking the first flip, "contributions" doing nothing before the first flip, clipped or duplicate month labels in the last column, and redraws while the pointer stayed on one dot.

**Left as they are:**
- The first flip and the hint replay after moving to another page and back; "once per page load" is per visit to the page.
- Screen readers hear a stat's label and number but not its date; the line of text announces the date on press.
- `FlipCause` is a type imported by `app/lib/flipSound.ts` from a component file.
- Any click or key press prepares the board's audio, even on pages without the board.
- The month label colour is written in `FlipBoard.tsx`, not a token. `ShippingStats.tsx` has a `"use client"` it does not need.
- A calendar whose first week did not start on Sunday would draw that week one day high, as the old graph did.

**Still to do:** Listen on a computer and a real iPhone. `VOLUME` in `app/lib/flipSound.ts` is the number to change.
