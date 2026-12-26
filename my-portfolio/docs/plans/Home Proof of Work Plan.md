# Home Proof of Work Implementation Plan

**Goal:** Put real work near the top of the home page, with a clear intro and a contact ending, without changing the visual identity.

**Architecture:** The page stays a server component. New sections are server components wrapped in the existing `RevealOnce` where they animate. The Spotify logic in `OnRepeat` is split into a shared hook, so home can show one track while About shows the full section.

**Tech Stack:** Next.js 15 App Router, React 19, TypeScript, Tailwind 3. No new dependencies.

**Spec:** `docs/specs/Home Proof of Work Design Spec.md`

## Global Constraints

- Copy is fixed by the spec. Use it exactly, in lowercase.
- Server components by default. No `any`, no new dependencies, and inline styles only for dynamic values.
- Animate transform and opacity only. Hidden start states live inside both `prefers-reduced-motion: no-preference` and `scripting: enabled`.
- Never run `npm run build` while `npm run dev` is running: they share `.next`.
- There is no test suite. Each task is proved by `npm run typecheck` plus the browser checks it lists.
- No co-author or attribution lines in commits.

## Review Focus

1. **Spotify is down or returns empty lists:** home shows "spotify's taking a break.", never a heading over nothing (Task 1).
2. **Removing "Now" breaks the project row animation:** `now-rise` and `now-fade` are shared with it (Task 4).
3. **A large image loads blurry:** `ProjectPoster` hard-codes `sizes="220px"` (Task 2).
4. **No résumé configured:** no button and no gap (Task 4).
5. **360px screens:** long roles and the email address wrap without horizontal scroll (Tasks 3 and 5).

---

### Task 1: One song on home, full section on About

**Files**
- Create: `app/components/on-repeat/feeds.ts`, `useFeaturedTrack.ts`, `CurrentTrack.tsx` (same folder)
- Modify: `app/components/on-repeat/OnRepeat.tsx`, `CoverShelf.tsx`, `app/page.tsx`, `app/about/page.tsx`

**Reuse:** `FeaturedTrack`, `FeaturedTrackSkeleton`, `useLampTint`, `useDominantColor`, `Section` (`id`, `aside`)

**Produces**

```ts
// feeds.ts
export const SHELF_COUNT = 5; // moved from CoverShelf so home doesn't import the shelf
export type TabId = "recent" | "short_term" | "medium_term" | "long_term";
export type Feeds = Partial<Record<TabId, SpotifyTrack[] | null>>; // undefined = loading, null = failed
export const TABS: { id: TabId; label: string; url: string }[];
export function fetchTracks(url: string): Promise<SpotifyTrack[] | null>;
export function fetchNowPlaying(): Promise<NowPlayingData | null>;

// useFeaturedTrack.ts
export type Featured = { label: string; track: SpotifyTrack; live: boolean };
export function useFeaturedTrack(): {
  status: "loading" | "ready" | "failed";
  featured: Featured | null;
  feeds: Feeds;
  load: (tab: TabId) => void;
};
```

- [ ] **Step 1:** Move the constants, types and fetchers from `OnRepeat.tsx` into `feeds.ts` unchanged. Import `SHELF_COUNT` from there in `CoverShelf.tsx`.
- [ ] **Step 2:** Move the polling, feed loading and track choice into `useFeaturedTrack`. Keep the 30s poll, the hidden-tab pause, and the order now playing → last played → #1 this month. `failed` keeps today's `everythingFailed` condition, and `loading` is the inverse of today's `headerSettled`.
- [ ] **Step 3:** Create `CurrentTrack`. Loading shows the skeleton. `failed`, or `ready` with no track, shows "spotify's taking a break." Otherwise show `FeaturedTrack`. It tints the lamp only while `featured.live`.
- [ ] **Step 4:** Make `OnRepeat` use the hook. Remove its lamp tint and the closing Daniel Caesar paragraph.
- [ ] **Step 5:** On home, render `CurrentTrack` with a `more music →` link to `/about#on-repeat`. On About, add `<Section label="On repeat" id="on-repeat"><OnRepeat /></Section>` last.
- [ ] **Step 6:** Run `npm run typecheck`. In the browser:
  - Home shows one track and no tabs. About shows the track, tabs and five covers, and every tab loads.
  - With `/api/spotify/*` blocked, home shows the fallback sentence.
  - With those routes returning `{"items":[]}`, home shows the same sentence.
- [ ] **Step 7:** Commit: `feat(home): show one current track and move the full shelf to about`

### Task 2: Featured project card

**Files**
- Create: `app/components/projects/FeaturedProject.tsx`
- Modify: `app/lib/content/projects.ts`, `ProjectPoster.tsx`, `ProjectRow.tsx`, `app/components/ShippingStats.tsx`, `app/global.css`, `app/page.tsx`, `docs/Setup and Follow-ups.md`

**Reuse:** `ProjectPoster`, `TechPills`, `RevealOnce`, `.pr-row` accent variables, `.pr-live`

**Produces**

```ts
// Project gains:
featured?: boolean;
imageAlt?: string;

export function FeaturedProject({ project }: { project: Project }): JSX.Element;
// ProjectPoster gains: large?: boolean
```

CSS class `.reveal-rise`, staggered by `--i`, which Task 3 also uses.

- [ ] **Step 1:** Rename `.ship-stat` to `.reveal-rise` and `ship-rise` to `reveal-rise` in `global.css`, and update `ShippingStats.tsx`.
- [ ] **Step 2:** In `projects.ts`, add the two fields, set `featured: true` on Finance App, use the spec's summary, and relabel its link `open app`.
- [ ] **Step 3:** Add `large` to `ProjectPoster`:
  - `sizes="(min-width: 720px) 664px, 100vw"`
  - ratio 16:10 with an image and 5:2 without
  - fallback title `clamp(24px, 6cqw, 40px)` and 13px meta text
  - `alt={project.imageAlt ?? ""}`, and `aria-hidden` on the fallback
- [ ] **Step 4:** Build `FeaturedProject` as an `<article>` on `bg-surface rounded-2xl` in the spec's order: h3 title, status and year, `summary` in ink, `description` in mute, pills, links at least 44px tall. Set the accent variables as `ProjectList` does. Wrap it in `RevealOnce` with `.reveal-rise`.
- [ ] **Step 5:** Remove the row number from `ProjectRow` along with its `index` prop, and remove `.pr-idx` from `global.css`. `ProjectList` still sets `--i`.
- [ ] **Step 6:** On home, render each featured project, then `ProjectList` with the rest, 12px apart.
- [ ] **Step 7:** Update the screenshot instructions in the setup doc: `public/projects/finance-app.png`, 1600×1000, sample data only, plus `image` and `imageAlt`.
- [ ] **Step 8:** Run `npm run typecheck`. In the browser:
  - The card is fully visible without a click, and its link opens the app.
  - Apartment System still peeks, scrambles, opens, and closes with Escape.
  - Shipping stats still rise and count up.
  - With a temporary local test image, the browser picks a source at least 664px wide. Remove the image afterwards.
- [ ] **Step 9:** Commit: `feat(projects): feature finance app in a large open card`

### Task 3: Experience rows

**Files**
- Create: `app/components/ExperienceRows.tsx`
- Modify: `app/page.tsx`, `app/about/page.tsx`

**Reuse:** `TimelineEntry` and `experience` from `app/lib/content/experience.ts`, `RevealOnce`, `.reveal-rise`

**Produces:** `export function ExperienceRows({ entries }: { entries: TimelineEntry[] }): JSX.Element`

- [ ] **Step 1:** Build an `<ol>` in one `bg-surface rounded-2xl` block. Each row shows `start` (faint, tabular numbers), `role` (ink) and `org` (mute, right-aligned from `sm`, under the role below it). Rows are not links, so they get no hover effect.
- [ ] **Step 2:** Add the section to home between Projects and Shipping, with a `full history →` link to `/about#experience`. Add `id="experience"` to About's section.
- [ ] **Step 3:** Run `npm run typecheck`. In the browser: three rows in data order, the link lands with the heading below the sticky nav, and nothing overflows at 360px.
- [ ] **Step 4:** Commit: `feat(home): add compact experience rows`

### Task 4: New intro, and remove Now

**Files**
- Create: `public/portrait.jpg`
- Modify: `app/components/Hero.tsx`, `app/config.ts`, `app/page.tsx`, `app/global.css`, `docs/Setup and Follow-ups.md`
- Delete: `app/components/NowLine.tsx`

**Produces:** `export const resumePath: string | null = null;` in `config.ts`

- [ ] **Step 1:** Create the crop: `sips -c 600 600 --cropOffset 470 240 public/myprofile.jpg --out public/portrait.jpg`. Expected: 600×600 with the face in the upper middle.
- [ ] **Step 2:** Update `Hero`: 112px portrait, the spec's copy, and the action row. Pills are `min-h-11 rounded-full` with the `press` class. Render `résumé` only when `resumePath` is set.
- [ ] **Step 3:** Delete `NowLine.tsx`, its home section, `NowPiece`, `now` and `nowUpdated`. Update `metaData.description`.
- [ ] **Step 4:** In `global.css`, delete the `.now-*` rules, `now-ink` and `now-underline`. **Keep** `now-rise` and `now-fade`, which project rows use, renamed `mask-rise` and `fade-in` everywhere.
- [ ] **Step 5:** In the setup doc, remove the `metaData.now` row and add how to set the résumé: put the PDF in `public/` and set `resumePath`.
- [ ] **Step 6:** Run `npm run typecheck`, and `grep -rnE "now-(rise|fade|ink|underline|word|hl|stamp)|NowLine|nowUpdated" app` (expected: no matches). In the browser:
  - No résumé button or gap. With `resumePath` set temporarily, the button appears.
  - Apartment System's title still rises into place.
- [ ] **Step 7:** Commit: `feat(home): rewrite the intro and fold now into it`

### Task 5: Say hi

**Files**
- Create: `app/components/SayHi.tsx`
- Move: `app/contact/CopyEmailButton.tsx` → `app/components/CopyEmailButton.tsx` (`git mv`)
- Modify: `app/contact/ComposeCard.tsx` (import path), `app/page.tsx`

**Produces:** `export function SayHi({ email }: { email: string }): JSX.Element`

- [ ] **Step 1:** Move the button and update the import.
- [ ] **Step 2:** Build `SayHi` on `bg-surface rounded-2xl`: the spec's sentence, then the email link (`min-h-11`, `break-all`) beside `CopyEmailButton`.
- [ ] **Step 3:** Add it as the last home section, labelled "Say hi", with a `write me a note →` link to `/contact`.
- [ ] **Step 4:** Run `npm run typecheck`. In the browser: copy works on home and on Contact, and nothing overflows at 360px.
- [ ] **Step 5:** Commit: `feat(home): end with a say hi block`

---

## Final verification

- [ ] `npm run typecheck && npm run build`, with the dev server stopped
- [ ] `/`, `/about` and `/contact` at 360, 390 and 1440px, in dark and light: section order, no horizontal scroll, no console errors
- [ ] Reduced motion and JavaScript off: nothing stays hidden
- [ ] Text contrast at least 4.5:1 on the featured card in both themes
- [ ] Two-axis code review against the spec, then add the `## Outcome` section

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Home now runs intro, Projects (Finance App as an open card), Experience, Shipping, On repeat (one track) and Say hi. The full On repeat section moved to About, and Now is folded into the intro.
**Decisions made:**
- The featured card reveals at `threshold={0}`: at the default 30% it left a blank area on a 360×800 first load.
- Home stays loading until top tracks settle when the recent list is empty. This differs from the plan's "inverse of `headerSettled`", which flashed the fallback sentence before "#1 this month".
- `main` is forced visible under `scripting: none` and reduced motion. The page transition server-rendered it at opacity 0, which predates this work.
- `ProjectMeta`, `ProjectLinks`, `accentVars` and `ASIDE_LINK` are shared to avoid duplicate markup.
- Not changed: side-link tap targets (existing pattern), `public/myprofile.jpg` (the spec keeps it).
**Verification:** `npm run typecheck` and `npm run build` pass. UI verified in headless Chromium against the production build: `/`, `/about`, `/contact` × 360, 390, 1440 px × dark and light, with no horizontal scroll or console errors. Reduced motion and JavaScript off checked. Featured card text contrast is at least 4.75:1. Escalations: none.
**Notes:**
- With JavaScript off, On repeat stays on its skeleton, because the track is fetched in the browser.
- With all Spotify lists empty, About still shows the tabs with nothing under them, as before.
- When a real screenshot is added, Next may warn that the featured image is the largest paint and wants `priority`.
- The build logged one Spotify 401 while prerendering now-playing; the live routes returned 200 afterwards.
