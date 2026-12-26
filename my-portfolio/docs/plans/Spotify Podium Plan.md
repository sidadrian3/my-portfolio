# Spotify Podium Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Read `AGENTS.md` first.

**Goal:** Replace the "On repeat" card and cover shelf with a now playing strip above a podium: the top 3 on home, and the top 10 with three time ranges on About.

**Architecture:** One hook, `useOnRepeat`, polls now playing, loads the last played song and loads each ranking once. Both pages put the same strip and the same podium in the same card. The podium is a single ordered list in a CSS grid, so ranks 4 to 10 sit beside it or below it without a second list. Block colours are read from the covers in the browser by one pure, testable function.

**Tech Stack:** Next.js 15, React 19, Tailwind 3 (unchanged)

**Spec:** `docs/specs/Spotify Podium Design Spec.md`

## Global Constraints

- No new dependencies. No `any`. No inline `style` except the block's background and text colour, which come from the cover.
- No changes to `app/lib/spotify.ts`, `app/api/spotify/`, `app/page.tsx` or `app/about/page.tsx`. No token or secret reaches the client.
- Copy is lowercase and exactly as in the spec. Song titles, artists and covers are never altered.
- Covers: whole, nothing on top, no movement. Corners 8px, or 4px on the 34px covers.
- Layouts switch at 640px (`sm`). The site's minimum width is 360px.
- Text on a block is `#000000` or `#ffffff`, at least 4.5:1.
- `tsconfig` targets ES5: don't loop over a `Map` or `Set` with `for…of`.
- Commits follow `feat(scope):` and carry no co-author lines. Stage only this work's files.

## Review Focus

1. **Two rankings pressed quickly, the first answering last:** the podium shows the last one pressed. (Task 3)
2. **Coming back to the tab hours later:** the strip shows the newest song, not the one from before. (Task 2)
3. **A song with no cover, or a cover that fails to load:** a plain grey square and a grey block with readable text, no broken image icon. (Task 2)
4. **A very long title with no spaces, or in another script:** it ends in "…" and never widens the page. (Task 2)
5. **Larger text set in the browser:** blocks grow to fit the title instead of cutting it off. (Task 2)

## Checks

There is no test suite. Tests are throwaway scripts kept in the session scratchpad, not in the repo.

- **Logic:** run with Node 24, which reads TypeScript directly. Imports without an extension need a small `module.registerHooks` resolver in the scratchpad.
- **Browser:** Playwright from the npx cache against `http://localhost:3000`, which is Sid's own dev server. Don't stop or restart it. Run scenarios in parallel contexts and keep each script under a minute.
- **Stand-in data:** intercept `/api/spotify/*` in Playwright and answer with fixtures. Use Playwright's clock to move time.
- **Build:** never run `npm run build` in this folder while the dev server runs, because they share `.next`. Build in a temporary copy.

## File map

| File | Job |
|---|---|
| `app/lib/timeAgo.ts` | New. "5 hours ago" |
| `app/lib/color.ts` | Export the existing conversion helpers |
| `app/components/on-repeat/blockColor.ts` | New. Cover pixels to block colour, text colour, and the hook |
| `app/components/on-repeat/useOnRepeat.ts` | New. All data for the section. Replaces `useFeaturedTrack.ts` |
| `app/components/on-repeat/feeds.ts` | Ranking ids, labels and fetchers |
| `app/components/on-repeat/OnRepeatCard.tsx` | New. The card, strip, line and "taking a break" state |
| `app/components/on-repeat/NowStrip.tsx` | New. Cover, label, title, artist, Spotify logo |
| `app/components/on-repeat/Podium.tsx` | New. The ordered list and its placeholder |
| `app/components/on-repeat/PodiumPlace.tsx` | New. One cover and block |
| `public/spotify/logo-white.svg`, `logo-black.svg` | New. Official full logos |
| `CurrentTrack.tsx`, `OnRepeat.tsx` | The home and About versions |

---

### Task 1: Block colours and relative time

**Files:**
- Create: `app/lib/timeAgo.ts`, `app/components/on-repeat/blockColor.ts`
- Modify: `app/lib/color.ts` (export `parseHex`, `rgbToHsl`, `hslToRgb`; no behaviour change)

**Interfaces:**
- Produces:

```ts
// timeAgo.ts
export function timeAgo(then: number, now: number): string;   // both in ms

// blockColor.ts
export const NO_COLOR = "#8c8f94";                             // before a cover loads, or if it fails
export function blockColor(pixels: Uint8ClampedArray): string; // RGBA pixels in, hex out
export function blockInk(hex: string): "#000000" | "#ffffff";  // whichever contrasts more
export function useBlockColor(url: string): string;            // keeps the last colour until the new one is ready
```

`blockColor`, matched to the mockups:

1. For each pixel, chroma is `(max - min) / 255`. Skip it below `0.12`.
2. Add it to one of 24 hue buckets, weighted by chroma squared.
3. If the heaviest bucket's weight divided by the pixel count is under `0.002`, the cover has no real colour. Return `#dcd8d2` when its mean lightness is over 0.5, else `#8c8f94`.
4. Otherwise take that bucket's weighted average colour and set saturation to `min(0.92, s × 1.45 + 0.08)` and lightness to `l + 0.06`, kept between `0.5` and `0.66`.

- [ ] **Step 1: Write the failing logic script.** Fixtures are the 36 covers and mockup colours already in the scratchpad (`covers/`, and `SONGS[].p` in `canvas/project/PodiumNow.dc.html`), read with `sharp` at 50 × 50.

```ts
const m = 60_000, h = 60 * m, d = 24 * h;
eq(timeAgo(0, 59_000), "just now");
eq(timeAgo(5_000, 0), "just now");           // a clock that runs behind
eq(timeAgo(0, m), "1 minute ago");
eq(timeAgo(0, 59 * m), "59 minutes ago");
eq(timeAgo(0, h), "1 hour ago");
eq(timeAgo(0, 5 * h + 40 * m), "5 hours ago");
eq(timeAgo(0, d), "1 day ago");
eq(timeAgo(0, 3 * d), "3 days ago");

eq(blockColor(solid(0, 0, 0)), "#8c8f94");
eq(blockColor(solid(255, 255, 255)), "#dcd8d2");
eq(hueOf(blockColor(mostlyBlackWithTenPercentPink)), PINK_HUE, 5);
eq(blockInk("#ffffff"), "#000000");
eq(blockInk("#000000"), "#ffffff");
for (const cover of covers) {
  near(blockColor(cover.pixels), cover.mockup, 6);              // per channel
  atLeast(contrast(blockColor(cover.pixels), blockInk(blockColor(cover.pixels))), 4.5);
}
```

- [ ] **Step 2: Run it.** Expected: fails, modules not found.
- [ ] **Step 3: Implement.** `useBlockColor` draws the cover to a 50 × 50 canvas from a CORS image (`crossOrigin = "anonymous"`, as `AlbumArt` does, so the browser reuses the download). It remembers results by URL, ignores answers for an old URL, and returns `NO_COLOR` for an empty or failed URL.
- [ ] **Step 4: Run it.** Expected: all pass, and `npm run typecheck` is clean. If a grey cover lands on the other grey than the mockup, look at that cover and accept or adjust the threshold.
- [ ] **Step 5: Commit** `feat(on-repeat): read block colours from covers`

---

### Task 2: The home podium

**Files:**
- Create: `useOnRepeat.ts`, `OnRepeatCard.tsx`, `NowStrip.tsx`, `Podium.tsx`, `PodiumPlace.tsx` in `app/components/on-repeat/`; `public/spotify/logo-white.svg`, `public/spotify/logo-black.svg`
- Modify: `feeds.ts` (add, remove nothing yet), `CurrentTrack.tsx`, `AlbumArt.tsx`

**Interfaces:**
- Consumes: `timeAgo`, `useBlockColor`, `blockInk` (Task 1); `useDominantColor`, `useLampTint`, `fetchTracks`, `fetchNowPlaying`, `POLL_MS`.
- Produces:

```ts
// feeds.ts, added
export type RankingId = "short_term" | "medium_term" | "long_term";
export const RANKINGS: { id: RankingId; label: string }[];   // "last 4 weeks", "last 6 months", "all time"
export type Rankings = Partial<Record<RankingId, SpotifyTrack[] | null>>; // missing = not loaded, null = failed
export function fetchRanking(id: RankingId, limit: number): Promise<SpotifyTrack[] | null>; // an empty list counts as failed
export function fetchLastPlayed(): Promise<RecentTrack | null>;

// useOnRepeat.ts
export type Featured = { label: string; track: SpotifyTrack; live: boolean };
export type OnRepeatStatus = "loading" | "ready" | "failed";
export function useOnRepeat(limit: number): {
  status: OnRepeatStatus;
  featured: Featured | null;
  rankings: Rankings;                    // short_term loads by itself
  load: (id: RankingId) => void;         // each id is fetched once
};

// components
export function OnRepeatCard(props: { status: OnRepeatStatus; featured: Featured | null; children: React.ReactNode }): JSX.Element;
export function Podium(props: { tracks: SpotifyTrack[]; full?: boolean; dimmed?: boolean }): JSX.Element;
export function PodiumSkeleton(props: { full?: boolean }): JSX.Element;
```

**What the strip shows**, first match wins:

| Case | Label | Dot |
|---|---|---|
| A song is playing | `now playing` | yes |
| A song was seen playing on this page, and that is later than Spotify's last played time | `last played ` + `timeAgo` | no |
| Spotify has a last played song | `last played ` + `timeAgo` | no |
| The 4 week ranking loaded | `#1, last 4 weeks` | no |

`status` is `loading` until the strip's song is certain, `failed` when nothing in the table applies, else `ready`. When the tab becomes visible again, both now playing and last played are fetched.

**Layout values:**

| | Home, phone | Home, `sm` | About, phone | About, `sm` |
|---|---|---|---|---|
| Card padding | 16 | 24 | 16 | 24 |
| Grid columns | 3 equal, 8px gap | 3 equal, 8px gap | 3 equal, 8px gap | 124, 124, 124, rest, 8px gap |
| Cover | full column | 104, centred | full column | 124 |
| Block minimum height, ranks 1 / 2 / 3 | 136 / 104 / 82 | 132 / 104 / 86 | 152 / 112 / 84 | 172 / 124 / 92 |
| Number size, ranks 1 / 2 / 3 | 52 / 40 / 30 | 52 / 40 / 30 | 56 / 40 / 30 | 64 / 44 / 32 |

- Strip: cover 72px, title 18px on phones and 22px from `sm`, weight 650. The whole strip is one link. Logo 77px wide, both files present and CSS showing one by the `.light` class.
- Block: 8px below its cover, top corners 8px, padding 8/10/10, title 13px on 16px lines, two lines at most. Background and text colour fade over 280ms, not at all with reduced motion.
- Titles in the strip and on the blocks underline on hover, and only on devices with a mouse.
- Podium list: rank 1 is in column 2, rank 2 in column 1, rank 3 in column 3, all aligned to the bottom. From `sm` on About, they span the 7 rows that ranks 4 to 10 use in column 4.
- The `li` elements are keyed by rank so blocks stay and fade. The cover inside is keyed by its URL so an old cover never sits above a new title.
- `AlbumArt` loses its inner outline and uses `object-contain`.

- [ ] **Step 1: Write the failing browser script** for home, with stand-in data:

```ts
playing:      strip "now playing", dot, 3 podium links; reading order is ranks 1, 2, 3; left to right is 2, 1, 3
label:        "most played, last 4 weeks" visible, no ranking buttons, /top-tracks asked with limit=3 only
notPlaying:   "last played 5 hours ago", no dot
songEnds:     playing, then after 30s not playing -> same song, "last played just now"
tabReturns:   hidden for 2 hours -> no requests; back with a new last played song -> the strip shows it
noRecent:     recently-played answers 403 -> "#1, last 4 weeks"
rankingFails: strip still shows, "couldn't load these."
allFail:      only "spotify's taking a break."
twoSongs:     2 places, no empty step
noCover:      albumImageUrl "" and a cover that answers 404 -> block is #8c8f94, no broken image
longTitle:    200 letters with no spaces, and a Japanese title -> scrollWidth <= innerWidth at 360, 390, 1440
bigText:      block text forced to 200% -> each block's scrollHeight <= clientHeight
links:        every href is the song's Spotify link, target _blank, name "<title> by <artist>"
loading:      card height before and after data differs by at most 2px
lamp:         --lamp is set while playing and removed when not
reduced:      block transition-duration is 0s
```

- [ ] **Step 2: Run it.** Expected: fails, no podium on the page.
- [ ] **Step 3: Copy the two official logos** from the scratchpad's `logo/` folder to `public/spotify/`.
- [ ] **Step 4: Add the feeds and `useOnRepeat`**, with the strip's choice as a pure function so its rules sit in one place.
- [ ] **Step 5: Build `NowStrip`, `PodiumPlace`, `Podium` and `OnRepeatCard`**, then switch `CurrentTrack` to them with `limit` 3. `CurrentTrack` keeps the page tint. "couldn't load these." belongs to the page component, not to `Podium`.
- [ ] **Step 6: Run the script and `npm run typecheck`.** Expected: all pass.
- [ ] **Step 7: Look at it** at 360, 390 and 1440px in both themes, beside the mockups. Expected: it matches the "NO BUTTONS" frames, with no console errors.
- [ ] **Step 8: Commit** `feat(on-repeat): now playing and the top three on home`

---

### Task 3: The full ranking on About

**Files:**
- Modify: `app/components/on-repeat/OnRepeat.tsx`, `Podium.tsx`, `feeds.ts`, `coverColor.ts`, `app/global.css`, `docs/Setup and Follow-ups.md`
- Delete: `CoverShelf.tsx`, `FeaturedTrack.tsx`, `useFeaturedTrack.ts`

**Interfaces:**
- Consumes: everything Task 2 produces. `OnRepeat` uses `limit` 10 and `<Podium full>`.

**Values:** buttons are 3 equal columns, 44px tall, 8px gap, 10px corners, 14px text, with the existing `.press` class. Pressed: `bg-ink text-surface`. Not pressed: `bg-line text-ink`. Rows for ranks 4 to 10 are 43px tall from `sm` and 46px on phones, with a 34px cover, title 14px and artist 12px.

- [ ] **Step 1: Write the failing browser script** for About:

```ts
start:        "last 4 weeks" pressed; 10 songs in one <ol>, read 1 to 10; group name "Which ranking"
switch:       press "all time" -> pressed at once; old songs stay at reduced opacity until loaded; then all 10 change; no block turns grey in between
fast:         press "last 6 months" (slow answer) then "all time" (fast) -> all time stays after both arrive
once:         going back and forth asks for each ranking once
rankingFails: "couldn't load these. try another one."; the other buttons still work
sixSongs:     3 places and 3 rows, no gaps
steady:       card height is the same in all three rankings (±2px)
keyboard:     Tab goes through strip, 3 buttons, then ranks 1 to 10; Enter on a button switches
sides:        from 640px rank 4 sits right of the podium; at 390px it sits below
overflow:     scrollWidth <= innerWidth at 360, 390, 640, 1440; "last 6 months" fits on one line at 360
sound:        a press on a ranking button plays one normal tap
gone:         no "Recently played" anywhere on the page
```

- [ ] **Step 2: Run it.** Expected: fails, the old tabs are there.
- [ ] **Step 3: Add the rows to `Podium`** for `full`, then rebuild `OnRepeat` with the buttons. The podium shows the selected ranking once it has an answer, and the previous one, dimmed, until then.
- [ ] **Step 4: Remove what nothing uses:** the three files above, `TABS`, `TabId`, `Feeds` and `SHELF_COUNT` in `feeds.ts`, and the `.shelf-*` styles. `coverColor.ts` keeps only what the page tint needs. Check with `grep -rn "shelf\|FeaturedTrack\|CoverShelf\|TabId" app`, expecting no matches.
- [ ] **Step 5: Update `docs/Setup and Follow-ups.md`:** section 1b is now about the last played song, not a tab, and names the new fallback. Section 1c points to `OnRepeatCard.tsx`.
- [ ] **Step 6: Run both browser scripts and `npm run typecheck`.** Expected: all pass.
- [ ] **Step 7: Look at it** at 360, 390 and 1440px in both themes, in all three rankings, beside the mockups.
- [ ] **Step 8: Commit** `feat(on-repeat): the full top ten on About`

---

### Task 4: Verify and record

- [ ] **Step 1: Build** in a temporary copy of the repo. Expected: `npm run build` succeeds. Run both browser scripts against it.
- [ ] **Step 2: Check with Sid's real data,** without stand-ins: both pages, all three rankings, both themes. Expected: at least 4.5:1 on every block, no console errors, and the rest of both pages unchanged.
- [ ] **Step 3: Run `review-animations`** over the block fade, dimming and press.
- [ ] **Step 4: Run `code-review`** from the commit before Task 1, against the spec. Fix what it confirms.
- [ ] **Step 5: Add `## Outcome`** to this plan and commit `docs: spotify podium outcome`.
- [ ] **Step 6: Sid checks** the strip while a song is really playing. Nothing was playing during design, so that state has only been seen with stand-in data.

## Outcome

**Pipeline outcome:** agentic, built in one session on `feat/spotify-podium`
**Lane:** full
**What was built:** "On repeat" is now a now playing strip above a podium: the top 3 of the last 4 weeks on home, and the top 10 with three time ranges on About. The cover shelf, tabs and Recently played list are gone, and the Spotify logo is on the card.

**Decisions made:**
- Below 390px the logo takes its own line at the top right: the longest label, "last played 59 minutes ago", does not fit beside it.
- Unpressed buttons use the page background in the light theme, and the thin lines use ink at 10%, to match the mockups.
- The line under the home podium on phones is kept from the mockups, though the spec's table does not list it.
- One failed now playing check keeps the live song; two in a row end it.
- A ranking that failed is fetched again when pressed again. A ranking that loaded is still fetched once.
- With no song to show but Spotify reachable, the card shows the logo alone and keeps the rankings. "spotify's taking a break." is only for when Spotify cannot be reached.
- A failure message holds the podium's height.

**Verification:** UI verified: home and About × 360, 390, 1440px × dark and light · Throwaway scripts: colours and time 89, home 56, About 68, against the dev server and a production build in a copy. Real data: all blocks at least 4.98:1, no console errors, no sideways scroll. Animations reviewed against `review-animations`: no changes. Escalations: none

**Review:** Two reviewers (standards, spec). No standards violations or security findings. Fixed: the card disappearing after a quiet month, collapsing on a failed ranking, showing an old error while the next ranking loaded, ending the live song on one failed check, and never retrying a failed ranking.

**Left as they are:**
- The three link components repeat their new-tab attributes and "title by artist" string.
- `feeds.ts` repeats its fetch and error handling three times.

**Still to do:** Check the strip while a song is really playing. That state has only been seen with stand-in data.
