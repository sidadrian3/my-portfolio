# Home Work Sections Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Read `AGENTS.md` first.

**Goal:** Give Apartment System the same card as BLOOM, make Experience say what Sid did and what is on hold, and close two WCAG AA gaps.

**Architecture:** One server-rendered `ProjectCard` replaces the featured card and the interactive row, so home loses a client component and its hover code. Experience content stays in `experience.ts`, which gains two optional fields and the shared year formatter. The 320px fix is a few classes that apply only below 344px.

**Tech Stack:** Next.js 15, React 19, Tailwind 3 (unchanged)

**Spec:** `docs/specs/Home Work Sections Design Spec.md`

## Global Constraints

- No new dependencies, no new motion, no `any`. No changes to `app/api/`, env vars or colour tokens.
- Copy is exactly as in the spec. Project descriptions, summaries and notes are not edited.
- BLOOM's card does not change visually.
- Layouts switch at 640px (`sm`). The small-screen fixes use `max-[343px]:` and change nothing at 344px and up.
- Text contrast is at least 4.5:1 in both themes.
- Sound on by default and the music section's size stay as they are.
- Commits carry no co-author lines. Stage only this work's files.

## Review Focus

1. **A phone between 344 and 360px wide:** the nav looks as it does today, with no tightened text. (Task 3)
2. **A long organisation name with a status and years on a phone:** it wraps between parts, and "2025–2026" never splits across lines. (Task 2)
3. **An entry without a home line or status, such as Education:** no empty paragraph and no stray " · ". (Task 2)
4. **JavaScript off:** both cards and all three roles are visible, and both "how it works" open. (Tasks 1 and 2)
5. **Reaching both "how it works" with a screen reader or keyboard:** each control's name says which project it belongs to. (Task 1)

## Checks

There is no test suite. Tests are throwaway Playwright scripts in the session scratchpad, not in the repo.

- Use the Playwright already in the npx cache against `http://localhost:3000`. Run scenarios in parallel contexts and keep each script under a minute.
- Start the dev server yourself only if port 3000 is free, and stop only the one you started.
- Never run `npm run build` while a dev server runs in this folder: they share `.next`.
- Scroll reveals hide content until it has been on screen. Scroll to a section and wait before measuring it.

---

### Task 1: One project card

**Files:**
- Rename: `app/components/projects/FeaturedProject.tsx` to `ProjectCard.tsx`
- Modify: `app/components/projects/ProjectPoster.tsx`, `TechPills.tsx`, `accentVars.ts`, `app/page.tsx`, `app/lib/content/projects.ts`, `app/global.css`, `docs/Setup and Follow-ups.md:77`
- Delete: `app/components/projects/ProjectList.tsx`, `ProjectRow.tsx`, `ProjectPeek.tsx`, `useScramble.ts`

**Reuses:** `RevealOnce`, `ProjectMeta`, `ProjectLinks`, `TechPills`, `accentVars`.

**Interfaces:**
- Produces: `ProjectCard({ project }: { project: Project })` and `ProjectPoster({ src, alt }: { src: string; alt: string })`

- [ ] **Step 1: Save the "before" state of BLOOM's card.** At 390 and 1440px in both themes, with reduced motion: a screenshot of the card closed and open, plus the computed `color`, `background-color`, `font-size` and box of its heading, meta, summary, note, pills and links.

- [ ] **Step 2: Write the failing test.** On `/`:
  - `#projects h3` texts equal `["BLOOM Finance App", "Apartment System"]`
  - `#projects details` count is 2, and each `summary`'s accessible name includes "how it works" and its project's title
  - the Apartment System card shows six tech pills while closed and contains no `img` and no `.poster`
  - with JavaScript off, clicking each `summary` shows that project's description
  - "in progress" measures at least 4.5:1 in both themes, at rest, on hover and with the summary focused

- [ ] **Step 3: Run it.** Expected: FAIL. There is one `h3` and one `details`.

- [ ] **Step 4: Build `ProjectCard`.** Rename the component and render `ProjectPoster` only when `project.image` is set. Inside `summary`, add `<span className="sr-only"> for {project.title}</span>` after "how it works". Keep `threshold={0}` and its comment.

- [ ] **Step 5: Reduce `ProjectPoster` to the picture.** Keep the 2:1 shape, `sizes="(min-width: 720px) 664px, 100vw"`, `priority`, `object-cover` and the dark background behind it. Remove `posterBackground`, `PosterBody` and the `framed` and `large` props. Remove `compact` from `TechPills`.

- [ ] **Step 6: Use it on the page.** `app/page.tsx` maps every project to a `ProjectCard` inside the existing `space-y-3` wrapper. Delete the four files. Remove `featured`, `kind` and `tint` from the `Project` type and both entries.

- [ ] **Step 7: Clear unused styles from `app/global.css`.**
  - Remove: `.tile-arrow`, every `.tiles` rule, `.pr-row-button`, `.pr-mask`, `.pr-title`, `.pr-body`, `.pr-summary`, `.pr-meta`, `mask-rise`, `.poster`, `.light .poster .tech-pill`, `--tech-base`, `--accent-text` and `--wash`
  - Keep: `.press`, `.pr-live`, `pr-ping`, `fade-in`, `reveal-rise`, and `.pr-row` with its `--accent` in both themes
  - Rename `.pr-row` to `.pr-card`, here, in `ProjectCard` and in the `accentVars` comment
  - Before removing each one, `grep -rn` its name in `app/` and confirm there is no other user

- [ ] **Step 8: Update the follow-ups doc.** Replace the "Other project screenshots" item with: "Same folder, with `image` and `imageAlt` on the project. The card shows it at 2:1, up to 664px wide, so use at least 1328px for sharp screens. A project without one shows no picture."

- [ ] **Step 9: Run the test and compare BLOOM.** Expected: PASS, and BLOOM's screenshots and values match Step 1. The only allowed difference is the hidden label text.

- [ ] **Step 10: Check and commit.** `npm run typecheck` passes.

```bash
git add app/components/projects app/page.tsx app/lib/content/projects.ts app/global.css "docs/Setup and Follow-ups.md"
git commit -m "feat(projects): show the apartment system in the same card as bloom"
```

---

### Task 2: Experience with lines, years and status

**Files:**
- Modify: `app/lib/content/experience.ts`, `app/components/ExperienceRows.tsx`, `app/about/page.tsx`, `PRODUCT.md:58`

**Reuses:** `RevealOnce`, the `reveal-rise` stagger, and About's existing `yearsLabel`.

**Interfaces:**
- Produces, in `experience.ts`: `TimelineEntry` with `summary?: string` and `status?: "on hold"`, and `yearsLabel({ start, end, current }: TimelineEntry): string`, moved unchanged from About

- [ ] **Step 1: Write the failing test.**
  - Home at 1440px: the three rows show years `2026`, `2025–2026` and `2025`, each on one line, and the spec's three lines exactly
  - Home at 390px: the BANSAG row reads "BANSAG · on hold · 2026", and "2025–2026" sits on one line
  - Home with JavaScript off: all three lines are visible
  - About: BANSAG's name is followed by " · on hold", "shelved" appears nowhere, and Education has no " · on hold" and no empty paragraph
  - Contrast of the years, "on hold" and the lines is at least 4.5:1 in both themes

- [ ] **Step 2: Run it.** Expected: FAIL. No lines and no status exist yet.

- [ ] **Step 3: Update the data.** Add the fields and move `yearsLabel`. Set `summary` on the three experience entries from the spec's table and `status: "on hold"` on BANSAG. BANSAG's `line` becomes "a startup a few of us from school started, to build systems for our community."

- [ ] **Step 4: Rebuild `ExperienceRows`.**
  - 640px and up: grid `4.75rem / minmax(0,1fr) / auto`. Years, role and organisation share a baseline, and the line starts under the role and spans the last two columns.
  - Below 640px: one column in the order role, organisation with status and years, line. The years are `whitespace-nowrap`.
  - 15px text, with years at 13px and `tabular-nums`. Role `text-ink`, organisation and line `text-mute`, years and status `text-faint`.
  - `py-3.5` on each row and `mt-1` on the line, so gaps between roles are clearly larger than gaps inside them.
  - The line uses `text-pretty`. `summary` and `status` render nothing when missing.

- [ ] **Step 5: Update About.** Import `yearsLabel`, and show the status after the organisation name in `text-faint` when there is one.

- [ ] **Step 6: Update `PRODUCT.md`.** "BANSAG (shelved)" becomes "BANSAG (on hold)".

- [ ] **Step 7: Run the test.** Expected: PASS. View both pages at 390 and 1440px in both themes.

- [ ] **Step 8: Check and commit.** `npm run typecheck` passes.

```bash
git add app/lib/content/experience.ts app/components/ExperienceRows.tsx app/about/page.tsx PRODUCT.md
git commit -m "feat(experience): say what each role involved and what is on hold"
```

---

### Task 3: Fit 320px screens

**Files:**
- Modify: `app/global.css:59`, `app/components/nav.tsx`, `app/components/Section.tsx`, `app/components/on-repeat/OnRepeat.tsx`

**Interfaces:** none.

Values below were measured at 320px on 2026-12-27.

- [ ] **Step 1: Write the failing test.** On `/`, `/about`, `/photos` and `/contact`, in normal and reduced motion:
  - at 320, 344, 360 and 390px, `document.documentElement.scrollWidth` equals the viewport width
  - at 320px, the last nav button ends at or before 314px
  - at 344px and up, nav links are 14px with 6px side padding, as today
  - at 320px on home with the sound hint visible, the Shipping heading row does not overflow (`scrollWidth === clientWidth`) and "github ↗" is on one line
  - at 320px on About, each time range label has at least 8px on both sides

- [ ] **Step 2: Run it.** Expected: FAIL at 320px, where the page is 360px wide.

- [ ] **Step 3: Apply the fixes.**

| File | Change |
|---|---|
| `global.css` | Remove `min-width: 360px` from `html` |
| `nav.tsx`, links | Add `max-[343px]:px-1 max-[343px]:text-[13px]` |
| `Section.tsx`, `ASIDE_LINK` | Add `whitespace-nowrap` |
| `Section.tsx`, heading row and its inner group | Add `max-[343px]:gap-2` to both |
| `OnRepeat.tsx`, button group | Add `max-[343px]:grid-cols-[auto_auto_auto]` |
| `OnRepeat.tsx`, buttons | Add `max-[343px]:text-[13px]` |

- [ ] **Step 4: Run the test.** Expected: PASS.

- [ ] **Step 5: Check and commit.** `npm run typecheck` passes.

```bash
git add app/global.css app/components/nav.tsx app/components/Section.tsx app/components/on-repeat/OnRepeat.tsx
git commit -m "fix(layout): fit 320px screens without sideways scroll"
```

---

## Before review

- [ ] Stop your dev server, then run `npm run typecheck && npm run build`. Start it again afterwards.
- [ ] Rerun all three test scripts together.
- [ ] View all four pages at 320, 390 and 1440px, dark and light. No console errors.
- [ ] Run the Impeccable detector on the changed `.tsx` files and on `http://localhost:3000` at 1440x900 and 390x844. The pulsing "beta" dot is a known older finding.
- [ ] After the code review, run `/impeccable critique` on the home page again and record the score beside 22/32 in the Outcome.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Apartment System now uses the same card as BLOOM, Experience on home says what each role involved with year ranges and "on hold", and no page scrolls sideways at 320px.
**Decisions made:**
- One server-rendered `ProjectCard`: it drops the row's scramble, wash and floating preview, and works without JavaScript.
- "on hold" instead of "shelved": it reads as paused, not failed or left.
- Only the first project card preloads its image (from code review).
- The small-screen classes use `max-[343px]:`, because `max-[344px]:` also matches at 344px.
**Verification:** UI verified: `/`, `/about`, `/photos`, `/contact` × 320, 390, 1440px × dark and light, no sideways scroll or console errors. Typecheck and build pass (build run in a temporary copy). BLOOM's card was pixel-identical before and after. Impeccable critique: 22/32 before, 23/32 after. Escalations: none
**Notes:**
- Left as they are: between 344 and 359px, "last 6 months" on About has 2 to 5px side padding; on phones the SAMAHAN years wrap and leave a "·" at the end of the line above.
- Open from the second critique: the sign-in wall on BLOOM, no résumé, the quiet contact card, the page staying blank below the nav if scripts fail to load, and the dead `baseUrl`.
