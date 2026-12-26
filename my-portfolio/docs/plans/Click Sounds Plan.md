# Click Sounds Implementation Plan

> **For agentic workers:** implement task by task. Steps use checkbox (`- [ ]`) syntax for tracking. Read `AGENTS.md` first.

**Goal:** A speaker button in the nav turns on quiet click sounds, off by default and remembered.

**Architecture:** `app/lib/sound.ts` owns the saved choice, loads Cuelume on demand and plays sounds. One page-wide listener gives links, buttons and Contact chips a tap. The theme toggle, copy button and speaker button play their own sounds and are skipped by the listener.

**Tech Stack:** Next.js 15, React 19, Tailwind 3, Cuelume 0.2.10 (Web Audio)

**Spec:** `docs/specs/Click Sounds Design Spec.md`

## Global Constraints

- Cuelume is pinned to exactly `0.2.10`, in `package.json`, `package-lock.json` and `pnpm-lock.yaml`.
- Style `bubble`, volume `0.8`. Strength: `tap` subtle, `toggle` normal, `success` subtle.
- Cuelume is only ever loaded with `import("cuelume")` inside `sound.ts`, and only when sound is on.
- One sound per action. None on hover, and none before the visitor turns sound on.
- Tailwind utilities only, no inline styles. No `any`.
- Commits carry no co-author lines.

## Review Focus

1. **Turned on, then off, before the library loads:** stays silent.
2. **Mouse clicks in browsers whose `click` event has no `pointerType`:** one sound, not two.
3. **Storage blocked:** the button still works until reload, with no error.
4. **Library request fails:** no error reaches the visitor, and the next toggle tries again.
5. **Mouse pressed on a link, dragged off, then the link activated by keyboard:** the keyboard press still sounds.

## Checks

There is no test suite. Behaviour is checked with a throwaway Playwright script kept outside the repo, against the dev server at `http://localhost:3000`. It counts sounds by wrapping `start` on `OscillatorNode` and `AudioBufferSourceNode` in an init script.

- Write each scenario so it runs in its own browser context, and run them in parallel. Keep the whole script to about a minute.
- **Don't run `npm run build` in this folder while the dev server is running.** They share `.next`, and the build breaks the dev server. Build in a temporary git worktree with its own `npm ci`, and remove it afterwards.
- `npm run typecheck`, the browser script and the worktree build don't depend on each other, so run them at the same time.

---

### Task 1: Speaker button that remembers

**Files:**
- Create: `app/lib/sound.ts`, `app/components/IconToggle.tsx`, `app/components/SoundToggle.tsx`
- Modify: `app/components/ThemeToggle.tsx`, `app/components/nav.tsx`, `package.json`, `package-lock.json`, `pnpm-lock.yaml`

**Builds on:** `ThemeToggle`'s markup and mounted placeholder, `.press` in `global.css`, `react-icons/fi`.

**Interfaces produced:**

```ts
// app/lib/sound.ts
export type Cue = "tap" | "toggle" | "success";
export function restoreSound(): boolean;            // reads the saved choice; starts loading if on
export function setSound(on: boolean): Promise<void>; // saves; on: load, then play "tap"; off: silence
export function playCue(cue: Cue, direction?: "forward" | "back"): void; // no-op unless on and loaded
export function primeAudio(): void;                 // Cuelume's unlock(); no-op unless on and loaded

// app/components/IconToggle.tsx
type IconToggleProps = {
  label: string;
  on: boolean;
  onIcon: IconType;
  offIcon: IconType;
  onClick: () => void;
};
export function IconToggle(props: IconToggleProps): JSX.Element; // sets data-own-sound on its button
export function IconTogglePlaceholder(): JSX.Element;            // the 40×40 aria-hidden span
```

- [x] **Step 1: Add the dependency to both lockfiles**

```bash
npm install --save-exact cuelume@0.2.10
npx --yes pnpm@9 install --lockfile-only --ignore-scripts
git diff --stat package.json package-lock.json pnpm-lock.yaml
```

Expected: `pnpm-lock.yaml` gains only `cuelume` entries and one deprecation note.

- [x] **Step 2: Write `app/lib/sound.ts`**

  - Storage key `sound`, value `"on"`; turning off removes the key. Every storage call is wrapped, so a blocked store falls back to the in-memory choice.
  - Keep one cached load promise so repeat calls share it. Clear it when the import fails, so the next toggle retries. A failure is swallowed: `setSound` never rejects.
  - On load: `setTheme("bubble")`, `setVolume(0.8)`.
  - After the load resolves, check that sound is still on before enabling or playing (Review Focus 1).
  - Off calls `setEnabled(false)`, which also cuts a sound that is still ringing.

- [x] **Step 3: Extract `IconToggle` and move `ThemeToggle` onto it**

  Same classes as today's button, except the hover colour becomes `[@media(hover:hover)_and_(pointer:fine)]:hover:text-ink`, the form `OnRepeat.tsx` already uses. `ThemeToggle` keeps its labels and icons: sun while dark, moon while light.

- [x] **Step 4: Write `SoundToggle` and place it in the nav**

  - State is `boolean | null`. `null` renders the placeholder; an effect sets it from `restoreSound()`.
  - Labels: "Turn sounds on" when off, "Turn sounds off" when on. Icons: `FiVolume2` on, `FiVolumeX` off.
  - In `nav.tsx`, render it directly before `<ThemeToggle />`.
  - Phones only: link padding `px-1.5 sm:px-2.5`, link row `gap-0 sm:gap-2`, and `max-sm:-mr-2.5` on the wrapper that holds the links and both buttons.

- [x] **Step 5: Check**

  Run typecheck and the browser script at the same time. The script asserts:

  - First visit: the label is "Turn sounds on", and no request contains Cuelume code after load and three link hovers.
  - Turning on plays one tap. The label becomes "Turn sounds off" and survives a reload.
  - Turning off plays nothing and survives a reload.
  - Off again before a delayed library request finishes: no sound (Review Focus 1).
  - `localStorage` throwing: the button still toggles, with no page error (Review Focus 3).
  - Library request aborted: no page error; with the request allowed again, turning off and on plays a tap (Review Focus 4).
  - At 360, 390 and 1440px, dark and light: no sideways scroll and no console errors. At 360px the gap after "sid." is about 18px.

- [x] **Step 6: Commit**

```bash
git add app/lib/sound.ts app/components/IconToggle.tsx app/components/SoundToggle.tsx app/components/ThemeToggle.tsx app/components/nav.tsx package.json package-lock.json pnpm-lock.yaml
git commit -m "feat(sound): add a speaker button that remembers the choice"
```

### Task 2: Sounds on presses, theme switch and copy

**Files:**
- Create: `app/components/PressSounds.tsx`
- Modify: `app/components/ClientLayout.tsx`, `app/components/ThemeToggle.tsx`, `app/components/CopyEmailButton.tsx`

**Builds on:** `playCue`, `primeAudio` and `data-own-sound` from Task 1.

**Interfaces produced:** `export function PressSounds(): null`, rendered once in `ClientLayout`.

- [x] **Step 1: Write `PressSounds`**

  An effect adds three capture listeners to `document` and removes them on cleanup. A control is `event.target.closest("a[href], button")`.

  | Event | Behaviour |
  |---|---|
  | `pointerdown` | Forget the last pressed control. For a mouse's main button on a control without `data-own-sound`: play `tap` and remember the control |
  | `click` | On a `data-own-sound` control: `primeAudio()`. If `event.detail > 0` and the control is the remembered one: forget it and play nothing. Otherwise play `tap` |
  | `change` | On `input[type="radio"]`: play `tap` |

  Remembering the control, instead of reading `pointerType` on `click`, covers Review Focus 2. The `detail` check covers Review Focus 5, because keyboard clicks report `0`.

- [x] **Step 2: Give the theme toggle and copy button their own sounds**

  - `ThemeToggle`: `playCue("toggle", isDark ? "forward" : "back")` in its click handler.
  - `CopyEmailButton`: add `data-own-sound` to the button, and call `playCue("success")` right after the clipboard write succeeds. The `mailto:` fallback stays silent.

- [x] **Step 3: Check**

  Run typecheck, the browser script and the worktree build at the same time. The script turns sound on, then asserts:

  - Mouse: a nav link, a project row and a footer icon each play one tap, on press.
  - Touch: tapping a link plays one tap, and a swipe that starts on a link plays none.
  - Keyboard: Enter on a link and Space on a button each play one tap.
  - A click whose `pointerType` is removed still plays once (Review Focus 2).
  - Press, drag off, then Enter on the same link: the Enter sounds (Review Focus 5).
  - Contact: choosing another topic plays one tap; clicking the current topic plays none.
  - Copy plays one `success` and no tap. With the clipboard denied, it plays nothing.
  - The theme switch plays one `toggle` and no tap.
  - Hovering over every nav link and project row plays nothing.
  - With sound off, none of these play.
  - `/`, `/about`, `/photos` and `/contact` at 360 and 1440px, dark and light: no console errors.

- [x] **Step 4: Commit**

```bash
git add app/components/PressSounds.tsx app/components/ClientLayout.tsx app/components/ThemeToggle.tsx app/components/CopyEmailButton.tsx
git commit -m "feat(sound): play sounds on presses, theme switch and email copied"
```

---

After both tasks: two-axis code review against the spec, then add the `## Outcome` section. Sid then listens on a computer and a real iPhone, because the script can only confirm that sounds start.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** A speaker button beside the theme toggle turns on click sounds (Cuelume 0.2.10, `bubble`, volume 0.8), off by default and remembered. Links, buttons and Contact chips tap; the theme switch and "email copied" have their own sounds.
**Decisions made:**
- One page-wide listener (`PressSounds`) instead of Cuelume's `bind()`, so new controls get the tap without any markup. A control that plays its own sound carries `data-own-sound` and must call `playCue` itself.
- A mouse Ctrl+press is silent, because on macOS it only opens a menu. Where it opens a tab instead, the click still sounds. Added after review.
- Middle-click stays silent: press sounds are for the main button only.
- Review notes not acted on: `IconToggle`'s `on` prop reads oddly for the theme, and `data-own-sound` is an implicit contract. Both have two users.
**Verification:** `npm run typecheck` and `npm run build` pass (build run in a temporary copy). UI verified in headless Chromium against the dev server: `/`, `/about`, `/photos`, `/contact` × 360 and 1440px × dark and light, plus the nav at 390px, with no sideways scroll or console errors. Mouse, touch, keyboard, swipe, hover, blocked storage and a failed download were checked. On the production build, Cuelume is not downloaded while sound is off. Escalations: none.
**Still to do:** Listen on a computer and a real iPhone. The checks only confirm that a sound starts.
**Notes:**
- The browser checks tell cues apart by how many sources the `bubble` style starts: tap 2, theme switch 3, copied 1. A style change breaks that.
- Changing the style or volume is two constants in `app/lib/sound.ts`.
