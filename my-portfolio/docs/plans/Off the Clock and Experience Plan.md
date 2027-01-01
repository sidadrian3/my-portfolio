# Off the Clock and Experience Plan

## Design

**What.**

- Off the clock: remove Food. Add "Running makes me feel free, and it challenges my mental endurance too." to Gym & running. Music becomes "My liked songs, always on shuffle."
- Three columns from `sm`, one column below, so no item sits alone on a row.
- Remove BANSAG from Experience on the home page and About, with the "On hold" label that only it used.

**Why.** The owner wants the section and the history to match how things are now.

**Assumptions.** Older specs and plans keep their BANSAG mentions, as records of past work.

## Tasks

- [x] Edit `hobbies.ts`, `experience.ts`, `ExperienceRows.tsx`, `about/page.tsx` and `PRODUCT.md`; typecheck and build; check `/` and `/about`.
  - Commit: `feat(about): update off the clock and remove BANSAG`

## Outcome

**Pipeline outcome:** agentic
**Lane:** small-change
**What was built:** Off the clock has three items with the new Gym and Music lines, and BANSAG is gone from the site and `PRODUCT.md`.
**Decisions made:**
- The chicken and steak sentence stays, and the new running sentence follows it.
- The Daniel Caesar mention was dropped.
- Home and About now read the same `experience` list.
- Hobby lines use `text-pretty`, so no word sits alone on a last line.

**Verification:** UI verified: `/` and `/about` at 320, 390 and 1440 (390 and 1440 in dark and light, 320 in light), no sideways scroll or console errors. Typecheck and build pass. Escalations: none.
**Notes:** Older specs and plans still mention BANSAG, as records of past work.
