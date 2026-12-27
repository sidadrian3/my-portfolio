# Home Critique Batch Implementation Plan

**Goal:** Add what the Home Polish Batch left from the third home page critique.

**Spec:** `docs/specs/Home Critique Batch Design Spec.md`

- [x] Fit longer names on the phone podium and shrink the failed card (`app/components/on-repeat/`).
- [x] Shorten the intro and lowercase nav, headings and roles.
- [x] Use one reveal for every section and remove the scroll-linked fade.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** A shorter intro, one casing rule, longer names on the phone podium, a smaller failed card on home and one fade for every section.
**Decisions made:**
- Rebuilt on `main` after #22 merged work from the same critique: where both fixed a finding, #22's version stays.
- The failed home card keeps "most played, last 4 weeks", so "these" still refers to something.
- The Shipping board card does not fade: its entrance is the flip.
**Verification:** UI verified: `/`, `/about`, `/contact`, `/photos` × 320, 390, 1440px × dark and light, no sideways scroll or console errors (Spotify responses faked). Failed ranking and no-JavaScript checked on `/` and `/about`. Typecheck and build pass (build run in a temporary copy). Two-axis review ran on the first version of these changes, before the rebuild. Escalations: none
**Notes:**
- At 320px podium blocks are about 80px wide, so ordinary words can still break or cut off.
- About's snapshots now stay hidden until scripts load (4 seconds at most).
- Not checked: Safari, Firefox, a real phone, a screen reader or the print dialog.
- Two sessions worked from the same critique at once: fetch `main` before starting a batch.
