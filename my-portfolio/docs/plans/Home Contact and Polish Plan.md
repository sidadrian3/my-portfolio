# Home Contact and Polish Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Read `AGENTS.md` first.

**Goal:** Make contact easy from the top and bottom of home, give every failure a next step, and clear the small critique findings.

**Architecture:** Content becomes visible by default: the page fade moves to CSS, and section reveals get a CSS safety net. Contact and retry reuse existing components. The board's automatic return lives in `useBoardFlip`, beside the first flip it follows.

**Tech Stack:** Next.js 15, React 19, Tailwind 3 (unchanged)

**Spec:** `docs/specs/Home Contact and Polish Design Spec.md`

## Global Constraints

- No new dependencies, no `any`, no changes to `app/api/`, env vars or colour tokens.
- Copy is exactly as in the spec.
- Text contrast is at least 4.5:1 in both themes.
- No sideways scroll at 320, 390 or 1440px.
- Animate transform and opacity only, and honour `prefers-reduced-motion`.
- Buttons and links this plan touches are at least 44px tall.
- Out of scope: F1, F2, F7, F8, F19, sound on by default, music section size, heading casing.
- Commits carry no co-author lines. Stage only this work's files.

## Review Focus

1. **Scripts that arrive after the 4 second safety net:** every section still ends visible. (Task 1)
2. **"try again" pressed twice quickly:** one set of requests is sent. (Task 3)
3. **Leaving home while the board holds the total, then coming back:** no console error, and one normal sequence. (Task 4)
4. **The résumé button once its file exists:** the intro row wraps cleanly at 320px. (Task 2)
5. **A very long artist name with no spaces:** it is cut with "…" and the block keeps its width. (Task 6)

## Checks

There is no test suite. Tests are throwaway Playwright scripts in the session scratchpad, not in the repo.

- Use the Playwright already in the npx cache against `http://localhost:3000`. Run scenarios in parallel contexts and keep each script under a minute.
- Start the dev server yourself only if port 3000 is free, and stop only the one you started.
- Never run `npm run build` in this folder while a dev server runs here: they share `.next`. Build in a temporary copy.
- Scroll reveals hide content until it has been on screen. Scroll to a section and wait before measuring it.
- "Scripts blocked" means aborting every `/_next/**/*.js` request. "JavaScript off" means a context with `javaScriptEnabled: false`.

---

### Task 1: Show content without scripts, and add a skip link

**Files:**
- Modify: `app/components/ClientLayout.tsx`, `app/components/useRevealOnce.ts`, `app/global.css:73-79` and `:274-314`, `tailwind.config.js`

**Reuses:** the `reveal-rise` and `fade-in` keyframes, the `[data-reveal]` contract.

**Interfaces:**
- Produces: `RevealPhase = "waiting" | "idle" | "play" | "done"`, where the server renders `"waiting"`
- Produces: the Tailwind variant `no-js:`, which is `@media (scripting: none)`

- [ ] **Step 1: Write the failing test.**
  - Scripts blocked, on all four pages: `main` has opacity 1 within 1 second. After 5 seconds, every `.reveal-rise` and `.tl-text` has opacity 1.
  - JavaScript off, on all four pages: the same elements have opacity 1 at once.
  - Scripts delayed by 6 seconds: after scrolling through home, every `.reveal-rise` ends at opacity 1.
  - Normal load: Experience rows have opacity 0 while below the screen, even after 5 seconds, and rise when scrolled to.
  - First Tab on each page focuses a visible "skip to content" link. Enter moves focus to `main`, and the page heading is not under the nav.
  - Reduced motion: no animation runs on `main`.

- [ ] **Step 2: Run it.** Expected: FAIL. `main` stays at opacity 0 with scripts blocked, and there is no skip link.

- [ ] **Step 3: Move the page fade to CSS.** Replace `motion.main` with `<main key={pathname} id="content" tabIndex={-1}>`, keeping its classes and adding `page-in scroll-mt-20 focus-visible:outline-none`. Add `.page-in` to `global.css` under `prefers-reduced-motion: no-preference`: from opacity 0 and `translateY(10px)`, 300ms `ease-out`, `backwards` fill. Remove `MotionConfig`, the framer-motion import and the `scripting: none` rule on `main`. `ComposeCard` keeps its own `useReducedMotion`, which reads the system setting directly.

- [ ] **Step 4: Add the safety net.** `useRevealOnce` starts at `"waiting"` and sets `"idle"` in its effect just before observing. In the existing `scripting: enabled` blocks, `[data-reveal="waiting"]` plays `reveal-rise` on `.reveal-rise`, and `fade-in` on `.tl-text`, `.tl-dot` and `.tl-line`: 560ms, 4s delay, `backwards` fill, no stagger. `useBoardFlip` needs no change for this.

- [ ] **Step 5: Add the skip link and variant.** The link is the first child in `ClientLayout`: `<a href="#content">skip to content</a>`, `sr-only` until focused, then fixed at the top left above the nav (`z-50`) as a filled `ink` pill at least 44px tall. Register `no-js` with `addVariant` in the Tailwind plugins list.

- [ ] **Step 6: Run the test.** Expected: PASS. Also move between all four pages: the fade plays each time.

- [ ] **Step 7: Check and commit.** `npm run typecheck` passes, and the build passes in a temporary copy.

```bash
git add app/components/ClientLayout.tsx app/components/useRevealOnce.ts app/global.css tailwind.config.js
git commit -m "feat(layout): show pages without scripts and add a skip link"
```

---

### Task 2: Contact at the top and bottom of home

**Files:**
- Create: `app/components/EmailButton.tsx`
- Modify: `app/components/Hero.tsx`, `SayHi.tsx`, `CopyEmailButton.tsx`, `Section.tsx`, `app/page.tsx`

**Reuses:** `CopyEmailButton`, the intro's pill classes, `ASIDE_LINK`, `no-js:` from Task 1.

**Interfaces:**
- Produces: `PILL: string` and `EmailButton({ email }: { email: string })` from `EmailButton.tsx`
- Produces: `CopyEmailButton({ email, label, className }: { email: string; label?: string; className?: string })`, where `label` defaults to `"copy"`
- Produces: `SECTION_LINK: string` from `Section.tsx`

- [ ] **Step 1: Write the failing test.** On `/`, at 320, 390 and 1440px in both themes:
  - The intro has a paragraph whose full text is "looking for a full-time developer role.", in the `ink` colour. The paragraph before it ends "off the clock, i lift and run."
  - The intro's "copy email" button puts the address on the clipboard and shows "copied".
  - Say hi has a filled "email me" link to `mailto:sidadrian3@gmail.com`, the address as a link, and a "copy" button. Its line is 20px.
  - The last line of Say hi's text has more than one word.
  - Below 640px the address sits under the button. From 640px all three share a row. The address never breaks across lines at 390px.
  - The four section links and both copy buttons are at least 44px tall, and section headings sit at the same position as before.
  - JavaScript off: no copy button is visible.
  - With `resumePath` temporarily set to `"/resume.pdf"`, the intro row wraps at 320px without sideways scroll. Set it back to `null`.

- [ ] **Step 2: Run it.** Expected: FAIL.

- [ ] **Step 3: Share the email button.** Move `PILL` and the filled "email me" link from `Hero.tsx` to `EmailButton.tsx`, with no change to how they look.

- [ ] **Step 4: Extend `CopyEmailButton`.** It is 44px tall everywhere and hidden with `no-js:hidden`. `className` defaults to today's spacing and size, `-mr-2 justify-items-end px-2 text-[15px]`, and a caller's value replaces it, so classes never conflict.

- [ ] **Step 5: Update the intro and Say hi** to match the spec's sketches. "copy email" sits straight after "email me" and matches the 14px links beside it, including the underline on hover. Say hi wraps: the pill first, then the address and copy button as one group.

- [ ] **Step 6: Enlarge the section links.** `SECTION_LINK` is `ASIDE_LINK` plus `-my-3 py-3`. Use it for the four links in `app/page.tsx`. `Hero.tsx` keeps `ASIDE_LINK`.

- [ ] **Step 7: Run the test.** Expected: PASS. Check `/contact` too: the "to" row keeps its height.

- [ ] **Step 8: Check and commit.** `npm run typecheck` passes.

```bash
git add app/components/EmailButton.tsx app/components/Hero.tsx app/components/SayHi.tsx app/components/CopyEmailButton.tsx app/components/Section.tsx app/page.tsx
git commit -m "feat(home): make contact easy from the intro and say hi"
```

---

### Task 3: Failures with a next step

**Files:**
- Create: `app/components/on-repeat/RetryMessage.tsx`
- Modify: `app/components/on-repeat/useOnRepeat.ts`, `OnRepeatCard.tsx`, `CurrentTrack.tsx`, `OnRepeat.tsx`, `Podium.tsx`, `NowStrip.tsx`, `app/components/ContributionGraph.tsx`, `docs/Setup and Follow-ups.md` (the `GITHUB_TOKEN` row's "If missing" text)

**Reuses:** `fetchNowPlaying`, `fetchLastPlayed`, `fetchRanking`, `PodiumMessage`, `socialLinks.github`, `no-js:`.

**Interfaces:**
- Produces: `RetryState = "idle" | "trying" | "failed" | "done"`
- Produces: `useOnRepeat` also returns `retry: () => void` and `retryState: RetryState`
- Produces: `RetryMessage({ children, onRetry, retryState }: { children: React.ReactNode; onRetry: () => void; retryState: RetryState })`

- [ ] **Step 1: Write the failing test.** Intercept `/api/spotify/*` in the browser:
  - Rankings fail, now playing works: home and About both show "couldn't load these." with a "try again" button, and "try another one" is gone.
  - Everything fails: "spotify's taking a break." with "try again", on both pages.
  - Press "try again" by keyboard with a slow failing answer: the button stays, reads "trying…" and keeps focus, then reads "try again" again.
  - Press it twice quickly: each address is requested once more, not twice.
  - Press it when the answer now works: the podium appears, focus is on the card, and the page does not scroll.
  - A `role="status"` element reads "trying again…", then "music loaded." or "still couldn't load."
  - On About, pressing a time range that failed earlier still fetches it again.
  - JavaScript off: the card reads "my music needs javascript to load." and shows no placeholders or time range buttons.
  - Placeholders measure at least 1.4:1 against the card in both themes.
  - In a temporary copy without `GITHUB_TOKEN`: Shipping reads "couldn't load the graph right now. it's all on github ↗", and the link opens Sid's GitHub.

- [ ] **Step 2: Run it.** Expected: FAIL.

- [ ] **Step 3: Add `retry` to the hook.** It asks again for now playing, last played, and every ranking that is `null`. Current values stay until each answer arrives, so nothing returns to a placeholder. It ignores calls while `"trying"`. It ends `"failed"` if now playing is unreachable or a retried ranking is still `null`, otherwise `"done"`. `load` keeps its current behaviour for the time range buttons.

- [ ] **Step 4: Build `RetryMessage` and use it** for the whole-card failure and inside `PodiumMessage` on both pages. While trying, the button has `aria-disabled` and is not `disabled`, because a disabled button loses focus. It is underlined `ink` text, at least 44px tall.

- [ ] **Step 5: Keep one outer element in `OnRepeatCard`** for every status, with `tabIndex={-1}` and the `role="status"` line. When `retryState` becomes `"done"` and focus has fallen back to `document.body`, focus that element with `preventScroll`.

- [ ] **Step 6: Add the JavaScript-off note, the lighter placeholders and the Shipping link.** Placeholders change from `bg-line` to `bg-ink/[0.16]` in `Podium.tsx` and `NowStrip.tsx`. Album covers keep `bg-line`.

- [ ] **Step 7: Run the test.** Expected: PASS.

- [ ] **Step 8: Check and commit.** `npm run typecheck` passes, and the build passes in a temporary copy.

```bash
git add app/components/on-repeat app/components/ContributionGraph.tsx "docs/Setup and Follow-ups.md"
git commit -m "feat(home): give every failure a next step"
```

---

### Task 4: The board returns to the year

**Files:**
- Modify: `app/components/useBoardFlip.ts`, `ShippingPanel.tsx`, `ShippingStats.tsx`, `ShippingHint.tsx`, `docs/specs/Shipping Flip Board Design Spec.md` (a note at the top)

**Reuses:** `start` in `useBoardFlip`, `turningColumns`, `playFlipSound`, `no-js:`.

**Interfaces:**
- Consumes: `RevealPhase` with `"waiting"` from Task 1
- Produces: `Flip` gains `cause: FlipCause | null`
- Produces: `useBoardFlip` returns `{ flip, show, settled }`. `settled` is true once the automatic sequence has ended, a visitor's flip has ended, or motion is reduced

- [ ] **Step 1: Write the failing test.** Read `data-view`, the line of text and the button at 390 and 1440px:
  - After scrolling to the board: `total` by 1.7s, still `total` at 3.4s, `year` by 4.7s, and still `year` at 8s. The button then reads "show the total".
  - Pressing a stat during the first flip, the hold, or the return leaves the board on that stat 6 seconds later. An arrow key during the hold leaves it on the year with a day picked.
  - Leaving for About during the hold and coming back: no console error, and one normal sequence.
  - The visually hidden live line stays empty through the automatic sequence, and gets the right text after a press and after an arrow key.
  - With sound on and the page already clicked, the hint never appears. With no click, it appears only after the board rests, and reads "psst, click to hear it", or "psst, tap to hear it" on touch.
  - Reduced motion: the board is on the year, no flip runs, and the text starts "every dot is a day."
  - JavaScript off: the board shows the total, "show the year" and the stat arrows are hidden, and the stats cannot be pressed.
  - Resting stat edges measure at least 3:1 against the card in both themes. A pressed stat has an `ink` edge and a turned arrow.

- [ ] **Step 2: Run it.** Expected: FAIL. The board stays on the total.

- [ ] **Step 3: Add the return to `useBoardFlip`.** `HOLD_MS = 2000`. After the first flip ends, wait, then `start("year", PRESS_MS, "reveal")`. `show` and unmounting cancel it. With reduced motion the board goes straight to the year and is settled. Ignore the `"waiting"` phase. Update the comment above the hook.

- [ ] **Step 4: Update `ShippingPanel`.** Before any flip, the words describe the total unless the board is settled. The hint arms when `settled` becomes true, which replaces `armTimer`. The visible line loses `aria-live`. A `sr-only` line beside it has `aria-live="polite"` and repeats the text only when a day is picked or the last flip's cause is `"press"`. "show the year" gets `no-js:hidden`.

- [ ] **Step 5: Make the stats look pressable.** Resting edge `border-faint`, active `border-ink`. Each number has an `aria-hidden` "↑" in `mute` beside it that turns 180 degrees when active: 150ms, transform only, instant with reduced motion. With JavaScript off the arrows are hidden and the stats ignore presses. Change the hint text.

- [ ] **Step 6: Note the change in the old spec.** At the top of the Shipping Flip Board spec: "**Changed on 2026-12-27:** after its first flip the board returns to the year, and the hint text is new. See `Home Contact and Polish Design Spec.md`."

- [ ] **Step 7: Run the test.** Expected: PASS.

- [ ] **Step 8: Check and commit.** `npm run typecheck` passes.

```bash
git add app/components/useBoardFlip.ts app/components/ShippingPanel.tsx app/components/ShippingStats.tsx app/components/ShippingHint.tsx "docs/specs/Shipping Flip Board Design Spec.md"
git commit -m "feat(shipping): rest the board on the year and show that stats can be pressed"
```

---

### Task 5: Calmer project cards

**Files:**
- Modify: `app/lib/content/projects.ts`, `app/components/projects/ProjectMeta.tsx`, `ProjectLinks.tsx`, `app/global.css:518-562`

**Reuses:** `.tech-pill`, `.pr-live`, `techColors`.

- [ ] **Step 1: Write the failing test.** On `/`, in both themes:
  - Both open descriptions equal the spec's text exactly.
  - Every pill has the same background and border colour, and its text measures at least 4.5:1 against that background over the card.
  - `.pr-live` has no running animation, and "beta" and "2026" share a baseline to within 0.5px.
  - The "open app" underline is the `faint` colour.

- [ ] **Step 2: Run it.** Expected: FAIL.

- [ ] **Step 3: Implement.**
  - `projects.ts`: both descriptions from the spec, word for word.
  - `.tech-pill`: background `ink` at 6%, border `ink` at 14%. The light theme's `--tech-mix` goes from 45% to 40%, because Drizzle's text would measure 4.35:1 on the grey fill.
  - `ProjectMeta`: align the "beta" group on the baseline and centre only the dot. Delete the `pr-ping` animation and keyframes.
  - `ProjectLinks`: `decoration-faint`.

- [ ] **Step 4: Run the test and the detector.** Expected: PASS, and `impeccable detect` on the home URL no longer reports the pulsing dot.

- [ ] **Step 5: Check and commit.** `npm run typecheck` passes.

```bash
git add app/lib/content/projects.ts app/components/projects/ProjectMeta.tsx app/components/projects/ProjectLinks.tsx app/global.css
git commit -m "feat(projects): calm the pills and the beta dot, and match the site's voice"
```

---

### Task 6: Artists on the podium

**Files:**
- Modify: `app/components/on-repeat/PodiumPlace.tsx`

**Reuses:** `blockInk`, `BLOCK_HEIGHT`, which `PodiumSkeleton` also reads.

- [ ] **Step 1: Write the failing test.** On `/` and `/about` at 320, 390 and 1440px, with real data and with stand-in data (two-line titles, and a 60-letter artist name with no spaces):
  - Each block shows its artist under the title, 12px, on one line, cut with "…" when too long.
  - Artist text measures at least 4.5:1 on its block.
  - First place is taller than second, and second is taller than third, by at least 10px each.
  - First place's block is the same height as before, and no block is wider than its column.
  - The page does not move when placeholders give way to the podium.

- [ ] **Step 2: Run it.** Expected: FAIL.

- [ ] **Step 3: Implement.** Add the artist line at normal weight in the block's own text colour at full strength. The link's name already includes the artist, so nothing changes for screen readers. New heights:

| Place | Home | About, phones | About, 640px and up |
|---|---|---|---|
| 1 | 136px, `sm` 132px | 152px | 172px |
| 2 | 118px | 124px | 134px |
| 3 | 100px | 100px | 100px |

- [ ] **Step 4: Run the test.** Expected: PASS.

- [ ] **Step 5: Check and commit.** `npm run typecheck` passes.

```bash
git add app/components/on-repeat/PodiumPlace.tsx
git commit -m "feat(on-repeat): show artists on the podium"
```

---

## After the last task

- [ ] `npm run typecheck`, and `npm run build` in a temporary copy.
- [ ] All four pages at 320, 390 and 1440px, dark and light: screenshots, no sideways scroll, no console errors.
- [ ] Impeccable detector on the changed files and the home URL.
- [ ] `/impeccable critique` on home, compared with 23/32.
- [ ] Two-axis code review from the base commit, then the `## Outcome` section.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Contact from the intro and Say hi, a next step for every failure, pages visible without scripts with a skip link, a board that rests on the year, calmer project cards and artists on the podium.
**Decisions made:**
- The skip link moves focus in code: a bare `#content` hash left the wrong page on screen after Back.
- A retry is judged by the rankings it asked for; a missed now playing check no longer reports failure (differs from Task 3's rule).
- The whole-card failure stays until its retry settles, so the pressed button keeps focus.
- Stats are disabled until scripts take over.
- The return flip keeps running if the board is scrolled away or hovered; the spec cancels it only on press or arrow key.
**Verification:** UI verified: `/`, `/about`, `/photos`, `/contact` × 320, 390, 1440px × dark and light, no sideways scroll or console errors. Typecheck and build pass (build run in a temporary copy, before the review fixes). Two-axis review ran and its real findings are fixed. Impeccable critique: 23/32 before, 24/32 after. Escalations: none
**Notes:**
- Not checked: Safari, a real iPhone, a screen reader, and how the sound is heard.
- Open from the third critique: BLOOM sign-in, résumé, `baseUrl`, unreadable screenshot, no timeout on Spotify fetches, a failed retry that looks unchanged, blank areas when printing.
- With a résumé the intro row reads "email me, copy email, résumé".
