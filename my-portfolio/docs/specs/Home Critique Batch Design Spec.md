# Home Critique Batch Design Spec

**Status:** approved

Background: the third Impeccable critique of the home page (2026-12-27, 24/32). F numbers below are from its findings table. The Home Polish Batch (#22) was built from the same critique and merged first, so this spec covers only what it left.

## Intent

Finish the findings from that critique that #22 did not take up, without changing what #22 shipped.

## Goals

- F11: the failed music card on home is not mostly empty.
- F14: a shorter intro.
- F15, the About part: one section fade across the site.
- F17, the casing part: one rule. This replaces #22's choice to leave headings mixed.
- F22: longer titles and artists fit on the phone podium.

## Non-goals

- Anything #22 fixed: F6, F7, F13, F18 to F21, F23, F26 and the copy label. Its versions stay.
- F1 to F5, which need material from Sid.
- F12, F16, F24, F25 and F27, which are accepted.
- New dependencies, or changes to `app/api/`.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Rebuild on `main`, adding only what #22 left** | Nothing merged changes | **Chosen by Sid** |
| Resolve the conflicts in the original branch | Would reopen choices already merged | Rejected |

For the board and podium, Sid chose to fix them in place over reshaping them.

## Design

- **Intro:** "i'm a full-stack developer and CS grad from davao. i build web apps from the database to the screen, and off the clock i lift and run." then "my best friend claude helps me move faster. i make the calls and check the work." The job line and #22's "write me a note →" link stay.
- **Casing:** lowercase nav links, section headings and job roles. Project, organisation and school names and acronyms keep their capitals.
- **Failed ranking on home:** the card shrinks to the song strip, its "most played, last 4 weeks" line, the message and "try again". About keeps the reserved height.
- **Podium below 640px:** titles up to 3 lines, artists up to 2. Steps are 164, 146 and 128px on home and 168, 148 and 128px on About. Nothing changes from 640px up.
- **Section fades:** every section uses the shared reveal, and the scroll-linked fade is removed.
