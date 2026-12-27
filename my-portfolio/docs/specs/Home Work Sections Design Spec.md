# Home Work Sections Design Spec

**Status:** approved

Background: GitHub issue #12 and the first Impeccable critique of the home page (2026-12-27, 22/32).

## Intent

The home page starts strong, then goes thin exactly where a hiring person looks for substance. Apartment System is a small row that gives touch visitors no sign it opens. Experience is three job titles with no detail, and BANSAG reads as a current job. This change gives both sections real content at a glance and closes two WCAG AA gaps.

## Goals

- Both projects look and work the same way, and their tech stacks show without a click.
- Each role on home says what Sid did, for how long, and whether it is still running.
- Project details open without JavaScript.
- Text contrast meets AA in every state, and no page scrolls sideways at 320px.

## Non-goals

- The contact path, the phone version of the BLOOM screenshot and the project story page. Each is a later task.
- Sound on by default and the size of the music section. Both stay by decision.
- Rewriting project descriptions, or changing the "beta" dot, heading casing or text sizes.
- New motion, new dependencies, or changes to `app/api/`.

## Anti-goals

- Reading as if Sid still works at BANSAG, or as if he left or was let go.
- Invented facts, dates or claims.
- A generated poster standing in for a real picture.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **A. Use BLOOM's card without a picture** | Stack visible at once, one pattern, works without JavaScript, less code. Loses three hover effects: title scramble, colour wash and floating preview | **Chosen** |
| B. Keep the row and add a visible "how it works ↓" | Keeps the scramble and wash. The stack stays hidden, the projects still differ, and contrast needs its own fix | Rejected |

This replaces two earlier decisions: the row hover effects in the Home Motion and Projects spec, and the expanding row in the Home Proof of Work spec.

## Design

### Projects

One card component, used for every project in the order of the `projects` data.

```
┌────────────────────────────────────────────────┐
│ Apartment System            in progress · 2026 │
│ rent and metered water billing, built for one  │
│ client's rental property.                      │
│ [Next.js] [NestJS] [Supabase] [Drizzle] …      │
│                                 how it works ↓ │
└────────────────────────────────────────────────┘
```

- `FeaturedProject` becomes `ProjectCard`. BLOOM's card does not change visually.
- A project without an `image` shows no picture area. There is no generated fallback.
- The title is an `h3` on both cards, at the same size.
- "how it works" stays a native `<details>`. With no project link beside it, it keeps its place on the right.
- Two controls now share the label "how it works", so each gets hidden text naming its project for screen readers.
- Copy stays as it is.

### Experience on home

```
2026        Full-stack developer             BANSAG · on hold
            a few of us from school started it to build systems
            for our community.

2025–2026   Back-end developer        SAMAHAN Systems and …
            back end and admin features for ADTO, where ateneo de
            davao students find and join university events.

2025        Software engineering intern      Orange & Bronze
            a workshop-based internship: spot the code smells,
            then refactor into a cleaner design.
```

Approved lines, used exactly:

| Role | Line |
|---|---|
| BANSAG | a few of us from school started it to build systems for our community. |
| SAMAHAN Systems and Development | back end and admin features for ADTO, where ateneo de davao students find and join university events. |
| Orange & Bronze | a workshop-based internship: spot the code smells, then refactor into a cleaner design. |

- **640px and up:** years on the left, in a column wide enough for "2025–2026" on one line. Role and organisation share the first line, and the description sits under them.
- **Below 640px:** no years column. The role comes first, then "BANSAG · on hold · 2026", then the description at full width.
- **Emphasis:** role in `ink`, organisation and description in `mute`, years and "on hold" in `faint`.
- Rows sit further apart than the lines inside them, so each role reads as one group.
- The section's "full history →" link stays.

### Experience on About

- BANSAG shows the same "on hold" label beside its name.
- Its text drops "it's shelved now." and becomes: "a startup a few of us from school started, to build systems for our community."
- Nothing else on the timeline changes.

### 320px screens

The 360px minimum width on `html` goes. With it removed, I measured all four pages at 320, 344 and 360px. Only the nav overflows: 16px too wide at 320px on every page.

| Where | Fix |
|---|---|
| Nav, below 344px | Links use 13px text and 4px side padding. Tried in a throwaway page: it fits, with the usual gap at the right edge. The sound and theme buttons keep their size |
| Section side links ("github ↗") | Never wrap |
| Time range buttons on About | "last 6 months" touches the button's edges. Smaller text below 344px |

The Shipping heading must also be checked at 320px with the "psst" sound hint visible. My measurement used reduced motion, which hides the hint.

### Contrast

The 3.87:1 failure came from grey text on the row's colour wash. With the row gone, that text always sits on the plain card, where it measures 4.75:1. No colour token changes.

## Data

| File | Change |
|---|---|
| `app/lib/content/experience.ts` | Entries gain an optional `summary` (the home line) and an optional `status: "on hold"`. `yearsLabel` moves here from About so both pages share it |
| `app/lib/content/projects.ts` | `featured`, `tint` and `kind` go, since nothing uses them any more |

## Files touched

| Area | Files |
|---|---|
| Projects | `projects/ProjectCard.tsx` (renamed from `FeaturedProject.tsx`), `ProjectPoster.tsx` (picture only), `TechPills.tsx` (drop `compact`), `app/page.tsx` |
| Removed | `projects/ProjectList.tsx`, `ProjectRow.tsx`, `ProjectPeek.tsx`, `useScramble.ts` |
| Experience | `ExperienceRows.tsx`, `app/about/page.tsx` |
| 320px | `nav.tsx`, `Section.tsx`, `on-repeat/OnRepeat.tsx` |
| Styles | `app/global.css`: minimum width, and the row, tile and poster rules left without a user |
| Docs | `PRODUCT.md` ("shelved" becomes "on hold"), `docs/Setup and Follow-ups.md` (mentions the removed preview and drawer) |

## Motion

Reuse only. Both cards use the existing rise, once, on first view. Experience rows keep their existing stagger. Reduced motion and no-JavaScript visitors see the final state from first paint.

## Design pass

Reviewed inline with Impeccable. `emil-design-eng` was not needed because no motion is added.

- **Hierarchy:** BLOOM still leads because it alone has a picture. Two equal cards without that difference would compete.
- **Grouping:** role, organisation and description must read as one block, so row spacing is part of the design and not left to chance.
- **Honest status:** "on hold" is plain text in the site's existing " · " pattern, not a badge.
- **Known trade-off:** removing the hover effects makes this section calmer. The flip board and podium still carry the page's playfulness.

## Verification

- `npm run typecheck` and `npm run build`.
- All four pages at 320, 390 and 1440px, dark and light. No sideways scroll and no console errors.
- "how it works" on both cards by mouse, touch, keyboard and with JavaScript off.
- Text contrast on both project cards and Experience, at rest and on focus.
- Heading order on home includes Apartment System.
- Impeccable detector on the changed files and the home URL. The pulsing "beta" dot is a known older finding.
- Run `/impeccable critique` again afterwards to compare with 22/32.

## Readiness

- **Open questions:** none.
- **Assumptions:**
  - Pressing Escape no longer closes Apartment System's details. BLOOM's never did.
  - "how it works" opens instantly, as BLOOM's does, without the row's sliding animation.
  - BANSAG stays first because it is the most recent.
- **Riskiest part:** removing shared styles from `app/global.css`. A rule that looks unused could still affect BLOOM's card, so I'll compare it before and after.
