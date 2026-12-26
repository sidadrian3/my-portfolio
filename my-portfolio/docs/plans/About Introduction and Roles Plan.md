# About Introduction and Roles Plan

**Goal:** Give `/about` a written introduction and say what was built in each role (issue #12, section 8).

**Lane:** small-change (text and page header only, no new dependency, one task).

## Design

**What.** Two paragraphs sit under "the longer version.", above Snapshots. Each Experience entry gets one to three sentences. The page order, timeline, photo fan and animations stay as they are, except that a timeline's entrance starts sooner (see Task 1).

**Introduction**

> i studied computer science at Ateneo de Davao, where i joined SAMAHAN's student developers and worked on ADTO, a platform for university events. as an intern at Orange & Bronze, i practiced taking code that already exists and giving it a better design.
>
> these days i build my own apps: one that tells a household what's safe to spend and has its own AI advisor, and one that handles rent and water bills for a small rental property.

**Experience**

- **BANSAG** (2026): a startup a few of us from school started, to build systems for our community. it's shelved now.
- **SAMAHAN Systems and Development** (2025–2026): ADTO is where Ateneo de Davao students find and join university events. i extended the back end for organizations and event announcements with better validation, error handling and role checks, and wrote unit tests for organizations. later i added editing and deleting registrations to the admin site.
- **Orange & Bronze** (2025): a workshop-based internship. our mentor gave us a codebase and challenged us to spot the code smells, then refactor it into a cleaner design that follows good coding principles.

**Education** shows start years only, so visitors no longer see `[end]`.

**Why.** The page went straight from its title to photos, and "one of the developers behind ADTO" explained neither ADTO nor the work.

**Approaches.** Plain paragraphs in the current layout were chosen. Bullets per role would read like a résumé, and a separate "intro" heading would push the photos down for little gain.

**Constraints**

- The introduction matches the home intro: `text-base text-mute`, at most 540px wide. The page stays a server component.
- The home page's compact experience rows use only year, role and organisation, so they must not change.

## Task 1: Introduction, roles and education years

**Files:** `app/about/page.tsx`, `app/lib/content/experience.ts`, `docs/Setup and Follow-ups.md`. **Reuses:** `PageHeader`, `TimelineRail`, `TimelineEntry.end`.

- [x] Add the introduction under `PageHeader`.
- [x] Update the three role lines, set SAMAHAN's `end` to `2026`, and remove both `[end]` values.
- [x] Remove the outdated placeholder rows from the setup notes.
- [x] Start each timeline's entrance as soon as it enters the screen (`threshold={0}`): the taller Experience list otherwise leaves a blank area on first load.
- [x] Typecheck, build, and check `/about` and `/` in a browser at 360, 390 and 1440px in both themes.
- [x] Commit: `feat(about): add an introduction and say what each role built`

## Outcome

**Pipeline outcome:** agentic
**Lane:** small-change
**What was built:** `/about` opens with a two-paragraph introduction, each Experience entry says what the work was, and Education shows start years instead of `[end]`.
**Decisions made:**
- The SAMAHAN text and its `2025–2026` range come from the owner's commits in `adto-service` and `adto-admin`. It says "extended", not "built", because basic versions of both modules existed before those commits.
- BANSAG only says it is shelved, at the owner's request.
- Both timelines reveal at `threshold={0}`. The longer text left a blank area under Experience on first load. The trade-off is that lower rows can finish animating before they are scrolled into view. Education shares the component, so it changes too.
**Verification:** `npm run typecheck` and `npm run build` pass. UI verified in headless Chromium against the production build: `/about` and `/` × 360, 390, 1440 px × dark and light, with no horizontal scroll or console errors. Reduced motion and JavaScript off checked on `/about` at 390px. Two-axis review: Spec found nothing missing; Standards asked for this section and one setup note. Escalations: none.
**Notes:**
- The introduction and the home page's Finance App card both say the app has an AI advisor. On 2026-12-26 that was only on the app's `staging` branch; the owner chose the wording because the release is due within days. Check the live link has it.
- Graduation years are still missing; add `end` in `experience.ts`.
