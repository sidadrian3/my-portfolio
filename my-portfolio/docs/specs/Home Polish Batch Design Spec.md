# Home Polish Batch Design Spec

**Status:** design approved

Background: the third Impeccable critique of the home page (2026-12-27, 24/32). F numbers below are from its findings table.

## Intent

Clear the findings that need nothing from Sid, so what stays open is only material he has to supply. The note form becomes easy to find, the Experience rows and the board become easier to read, and small inconsistencies go.

## Goals

Fix F6, F7, F13, F15, F17 (the label), F18, F19, F20, F21, F23 and F26.

## Non-goals

- **Waiting for Sid:** F1, F2, F3, F4, F5.
- **Sid's call, not made yet:** F11, F12, F14, F16, F22, F27.
- **Accepted:** F24, F25, and the mixed heading casing in F17.
- About's mix of section animations.
- New dependencies, or changes to `app/api/`.

## Anti-goals

- An intro row that feels crowded with buttons.
- Losing the board's opening sequence for visitors who only scroll past.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **1. One batch in the existing components** | One review and one check of the page | **Chosen** |
| 2. Several small batches | Smaller diffs, but the same files are edited and checked repeatedly | No |

This replaces three earlier decisions:

- **Home Contact and Polish spec:** only a press or arrow key cancelled the board's return. Moving the pointer over the board now does too.
- **Home Contact and Polish spec:** the copy button in Say hi read "copy".
- **Home Work Sections:** the organisation sat in its own column on wide screens.

## Design

### Intro, Say hi and BLOOM (F7, F17, F6)

```
(email me)  write me a note →  copy email  github ↗  linkedin ↗
```

- "write me a note →" links to `/contact` and looks like the links beside it. "email me" stays the only filled button.
- Every copy button reads "copy email", including Contact's. It uses one text size, 14px, because the 15px version does not fit beside the address at 320px.
- BLOOM's note: "planned for me, my girlfriend and our family to use, maybe for everyone someday. expect bugs."

### Experience (F18, F19)

```
640px and up
2026–now   Full-stack developer
           BANSAG · on hold
           a few of us from school started it...

Below 640px
Full-stack developer        2026–now
BANSAG · on hold
a few of us from school started it...
```

The longest role is 183px wide and the row has 256px at a 320px screen, so role and years share a line everywhere.

### Shipping (F13, F21, F26)

```
Year view:   every dot is a day. point at one     less ● ● ● ● ● more
Stat view:   contributions in the last 12 months      (show the year)
```

- The legend shows in the year view. "show the year" shows in the stat views. "show the total" goes, because the contributions stat does the same.
- During the automatic sequence neither shows while the total is up, so nothing flashes past. The row keeps its height.
- The legend's dots sit on a small board-black pill in both themes, because the board's lime is unreadable on light grey. It is hidden from screen readers, which already get the count for each day.
- Pressing "show the year" with the keyboard moves focus to the board, because the button goes away.
- `--board-1` goes from `31 107 66` to `38 130 78`: 2.21:1 to 3.00:1 against an unlit dot. The next level stays 1.52:1 brighter.
- Moving a mouse or pen over the board while the total is showing, or turning to it, cancels the return. The board stays on the total and "show the year" appears.
- A resting pointer does not count. Checked in Chromium: scrolling the board under a still pointer sends no `pointermove`.
- Once the board has started turning back to the year, moving over it changes nothing.

### Page-wide (F15, F20, F23)

- **Section motion:** On repeat and Say hi rise in once, like the project cards, in place of the fade tied to scrolling.
- **Sticky nav:** the page gets 80px of scroll padding, and the per-section scroll margins go. Today 8 home items end up under the nav when tabbing backwards. With the padding none do, and `#projects` still lands at 80px.
- **Footer:** each icon gets a title and a 44px tap area. Below 640px the icons sit under the name, because 139px of name and 220px of icons do not fit in 358px.

## Files touched

| Area | Files |
|---|---|
| Contact and copy | `Hero.tsx`, `SayHi.tsx`, `CopyEmailButton.tsx`, `lib/content/projects.ts` |
| Experience | `ExperienceRows.tsx` |
| Shipping | `ShippingPanel.tsx`, `useBoardFlip.ts`, new `BoardLegend.tsx`, `global.css` |
| Page-wide | `app/page.tsx`, `Section.tsx`, `ClientLayout.tsx`, `footer.tsx`, `global.css` |

**Pages affected:** home gets everything. Every page gets the footer and scroll padding. Contact gets the copy label.

## Design pass

Reviewed inline with Impeccable, and with `emil-design-eng` for motion. `ui-styling` was not used: it is built around shadcn/ui, which this site does not have.

| Before | After | Why |
|---|---|---|
| Home sections use two kinds of entrance | One: the existing 560ms rise | Same motion for the same event |
| Board turns under a moving pointer | The visitor's movement stops the automatic change | The visitor is in control, not the timer |
| Button always present, relabelled | Legend or button, swapped instantly | The board's flip is the motion; a second one would compete |

## Readiness

- **Open questions:** none.
- **Assumptions:**
  - Years sit beside the role on phones.
  - The legend reads "less" and "more", as GitHub's does.
  - The icon titles are the names screen readers already get.
- **Riskiest part:** cancelling the return, because the board's timing, sound hint and button all depend on when it is at rest.
