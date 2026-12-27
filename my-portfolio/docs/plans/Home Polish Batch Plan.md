# Home Polish Batch Plan

**Goal:** Fix the 11 findings of the third home page critique that need nothing from Sid.

**Architecture:** Small edits to existing components. One new presentational component, `BoardLegend`, and one new function, `hold`, on the existing `useBoardFlip` hook.

**Tech stack:** Next.js 15, React 19, TypeScript, Tailwind 3. No new packages.

**Spec:** `docs/specs/Home Polish Batch Design Spec.md`

## Global constraints

- Tailwind and the tokens in `app/global.css` first. No `any`. Comments only for a non-obvious why.
- Site copy is lowercase. Use the spec's wording exactly.
- `prefers-reduced-motion` is respected, and content stays readable without JavaScript.
- No sideways scroll at 320px. Tap areas are at least 44px.
- There is no test suite: checks are `npm run typecheck` and throwaway Playwright scripts kept outside the repo, run against `http://localhost:3000`.
- Never run `npm run build` in the project while the dev server runs; use a temporary copy.
- Commits carry no co-author or tool attribution.

## Review focus

1. Pointer moves over the board during the first flip: it finishes on the total and stays there (Task 3).
2. "show the year" pressed by keyboard: focus lands on the board, not the page body (Task 3).
3. 320px screen: Say hi's address and "copy email" stay on one line (Task 1).
4. JavaScript off: On repeat and Say hi are visible, and the row under the board has no button (Tasks 3 and 4).
5. `/about#experience` and the skip link still land clear of the nav once the scroll margins are gone (Task 4).

## Tasks

### Task 1: Contact links and copy (F6, F7, F17)

**Files:** `app/components/Hero.tsx`, `SayHi.tsx`, `CopyEmailButton.tsx`, `app/lib/content/projects.ts`
**Builds on:** `TEXT_LINK` in `Hero.tsx`, `CopyEmailButton`, `next/link`

- [x] `CopyEmailButton`: remove the `label` prop; the text is always "copy email". Default classes use `text-[14px]` and `whitespace-nowrap`.
- [x] `Hero`: add `<Link href="/contact">write me a note →</Link>` with `TEXT_LINK` between "email me" and the copy button. Drop the `label` prop there.
- [x] `SayHi`: narrow the gap between the address and the copy button to `gap-x-2`.
- [x] `projects.ts`: BLOOM's `note` becomes "planned for me, my girlfriend and our family to use, maybe for everyone someday. expect bugs."
- [x] Check at 320, 390 and 1440px: the intro row's order, no sideways scroll, and Say hi's address and copy button on one line. `/contact` shows "copy email". Pressing it still shows "copied".
- [x] `npm run typecheck`, then commit: `feat(home): offer the note form in the intro and use one copy label`

### Task 2: Experience rows (F18, F19)

**Files:** `app/components/ExperienceRows.tsx`
**Builds on:** `RevealOnce`, `yearsLabel`

- [x] 640px and up: two columns, `4.75rem` and the rest. Years in the first; role, organisation with status, and summary stacked in the second.
- [x] Below 640px: role on the left and years on the right of one line, then organisation with status, then summary. Remove the "·" that came before the years.
- [x] Render the years once per row, so screen readers do not hear them twice.
- [x] Check at 320, 390 and 1440px: every role and its years share a line, and no line ends in "·".
- [x] `npm run typecheck`, then commit: `feat(experience): keep each organisation with its role`

### Task 3: Shipping legend, button and return (F13, F21, F26)

**Files:** create `app/components/BoardLegend.tsx`; modify `ShippingPanel.tsx`, `useBoardFlip.ts`, `app/global.css`
**Builds on:** the `board` colours in `tailwind.config.js`, `useShippingHint`
**Produces:** `BoardLegend(): JSX.Element`; `useBoardFlip` also returns `hold: () => void`

- [x] `useBoardFlip.hold`: acts only while the current flip's cause is "reveal" and its target is "total". It cancels the pending return and sets `settled` to true, without restarting the flip on screen. Otherwise it does nothing.
- [x] `ShippingPanel`: call `hold` from `onPointerMove` on the board's group element, for any `pointerType` except "touch".
- [x] `ShippingPanel`: show `BoardLegend` when `view` is "year". Show the "show the year" button when `view` is not "year" and either `settled` is true or the flip's cause is "press". Remove "show the total". The row keeps `min-h-11`.
- [x] The button moves focus to the board when pressed by keyboard (`event.detail === 0`), the same way the hint does. Share that code between them.
- [x] `BoardLegend`: `aria-hidden`, "less" and "more" in `text-mute` at 13px, and five dots (`board-off`, then levels 1 to 4) on a `bg-board-panel` pill. It does not shrink or wrap.
- [x] `global.css`: `--board-1: 38 130 78`.
- [x] Check with a script: untouched, the board goes year, total, year. A move during the first flip, and one during the hold, both leave it on the total with "show the year" showing. A move during the return changes nothing. Scrolling under a still pointer plays the full sequence.
- [x] Check: each stat, arrow keys, the sound hint, reduced motion, JavaScript off, touch, and focus after a keyboard press. The row under the board keeps its height at 320px.
- [x] `npm run typecheck`, then commit: `feat(shipping): add a legend and let the pointer hold the board`

### Task 4: Section motion, sticky nav and footer (F15, F20, F23)

**Files:** `app/page.tsx`, `app/components/Section.tsx`, `ClientLayout.tsx`, `footer.tsx`, `app/global.css`
**Builds on:** `RevealOnce` and `.reveal-rise`

- [x] `page.tsx`: On repeat and Say hi get `[animation:none]`, and their content sits in `RevealOnce` around a `reveal-rise` element. On repeat uses `threshold={0}`, because its card is tall on phones.
- [x] `global.css`: `scroll-padding-top: 5rem` on `html`. Remove `scroll-mt-20` from `Section.tsx` and `ClientLayout.tsx`, or the two add up.
- [x] `footer.tsx`: links are `h-11 w-11` with `title={label}`. Below 640px the name and icons stack, with the icons' left edge lined up with the name.
- [x] Check: Shift+Tab from the footer to the top leaves nothing under the nav on all four pages. `/#projects`, `/about#experience`, `/about#on-repeat` and the skip link land clear of it.
- [x] Check: On repeat and Say hi rise once, and are visible with JavaScript off, with reduced motion and in print.
- [x] `npm run typecheck`, then commit: `feat(layout): one section entrance, clear focus under the nav and larger footer icons`

### Task 5: Verify, review and record

- [x] `npm run typecheck`, and `npm run build` in a temporary copy.
- [x] `/`, `/about`, `/photos` and `/contact` at 320, 390 and 1440px, dark and light: no sideways scroll or console errors. Look at the screenshots.
- [x] Impeccable detector on the changed files and the home URL. `review-animations` over Tasks 3 and 4.
- [x] Two-axis code review from the base commit, then the `## Outcome` section.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** The note form is linked from the intro, Experience keeps each organisation with its role, the board has a legend and stays on the total when pointed at, On repeat and Say hi rise like the other sections, nothing hides under the sticky nav, and footer icons are 44px with titles.
**Decisions made:**
- The pointer cancels the return at once, but the board counts as settled only when the flip lands, so the hint and button never appear mid-turn (changes Task 3's rule).
- Nav links get `scroll-margin-top: -5rem`: with scroll padding alone, tabbing into the sticky nav scrolled the page up (not in the plan).
- Contact's address row uses a 4px gap on phones, or the longer "copy email" label wraps the address at 320px (from review).
- On phones, screen readers now hear a role's years before its organisation.
**Verification:** UI verified: `/`, `/about`, `/photos`, `/contact` × 320, 390, 1440px × dark and light, no sideways scroll or console errors. Board timing, keyboard focus under the nav, JavaScript off and reduced motion checked in Chromium. Typecheck passes; build passes in a temporary copy, before the two review fixes. Two-axis review ran and its two real findings are fixed. Impeccable detector: no new findings. Escalations: none
**Notes:**
- Not checked: Safari, a real phone, a screen reader, and how the sound is heard. The Impeccable critique was not re-run.
- Older, left as they are: at 320px a long "best day" note wraps to three lines and grows the row under the board; the URL scan flags the skip link changing size on focus.
- Review style points left as they are: repeated `[animation:none]` and `RevealOnce` wrappers on home, and the `5rem` value written twice in `global.css`.
