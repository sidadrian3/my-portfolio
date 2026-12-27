# Project Evidence and Hover Sounds Design Spec

**Changed 2026-12-27:** the billing diagram was removed after review. The Apartment System card now shows a screenshot of its sign-in page.

**Status:** approved by Sid, 2026-12-27

Background: the fourth Impeccable critique of the home page (2026-12-27, 24/32). F numbers are from its findings table.

## Intent

Make the project work easier to see and trust, fix the remaining P2 findings that need nothing from Sid, and let the site answer a hover with a quiet sound.

## Goals

- **F6, F18, F22:** each project shows readable evidence without a click.
- **F7:** the BLOOM link says it needs a sign-in.
- **F10, F5:** the full name is in the intro, and home's Experience opens on work that says what Sid did.
- **F2:** the note can be sent without a mail app.
- **F8:** a failed ranking with no song to show uses the whole-card message.
- **Hover sounds:** everything that reacts to a mouse makes a quiet version of the existing tap.

## Non-goals

- **F4:** the board keeps its flip sound whenever it comes into view. Sid's choice.
- **F19:** sound stays on by default. Sid's choice.
- **F1, F3 and a BLOOM demo account:** these need material from Sid.
- P3 findings, new dependencies, new sound files, and changes to `app/api/`.

## Anti-goals

- A hover sound as loud as a press, or one that plays because the page scrolled under a still pointer.
- A diagram that shows something Apartment System does not do.

## Design

### Projects

- **BLOOM, below 640px:** a 4:3 image of the phone screen only, cut from the current screenshot and shown at about its real size. It has no extra detail for sharp phone screens, so a fresh phone capture would look better. From 640px up, nothing changes.
- **Apartment System:** a diagram on a dark navy panel in both themes, in real text so it stays readable on phones.
  - Four example units by thirty days, in dots like the flip board. Rent lands on a different day for each unit; water lands on one day for all of them.
  - Under it: the owner enters the readings and the district's bill, the tenant pays and reports it, staff check and confirm it. Source: Apartment System's README.
- **One visible line each,** moved out of "how it works".
- **Link:** "open app (sign-in)".

### Intro and Experience

- The first paragraph opens "full name's Sid Adrian Digamon.", with the name in the brighter text colour.
- Home lists SAMAHAN, BANSAG, then Orange & Bronze. About keeps its order, because it is a timeline.

### Contact

The line beside "write the email" gains "no mail app? use gmail ↗", which opens Gmail's compose window with the same address, subject and message.

### On repeat

When now playing answers but there is no song to show and no ranking has loaded, the card shows "spotify's taking a break." with "try again", on Home and About.

### Hover sounds

| Rule | Value |
|---|---|
| Sound | the existing `tap`, subtle, at 35% of a press |
| Plays on | links, buttons, "how it works", Contact topics, the photo fan, About's timeline rows, and each day on the board |
| Smallest gap between two | 60ms |
| Stays silent | speaker off, touch, a held mouse button, disabled buttons, scrolling under a still pointer, and the board's days while it is flipping |

- Browsers block sound until the first click, tap or key press on the page. Hovers before that are silent and are never saved up.
- One page-wide listener covers links and buttons, so new ones work without markup. Anything else that reacts to a hover carries `data-hover-sound`.
- This replaces the Click Sounds spec's rule against sound on hover.

## Files touched

- **New:** `HoverSounds.tsx`, `projects/BillingDiagram.tsx`, `public/projects/finance-app-phone.png`
- **Changed:** `lib/sound.ts`, `ClientLayout.tsx`, `ShippingPanel.tsx`, `PhotoFan.tsx`, `about/page.tsx`, `contact/ComposeCard.tsx`, `Hero.tsx`, `page.tsx`, `on-repeat/useOnRepeat.ts`, `projects/ProjectCard.tsx`, `projects/ProjectPoster.tsx`, `lib/content/projects.ts`, `lib/content/experience.ts`

## Readiness

- **Open questions:** none.
- **Assumptions:** "shapes" means the board's days, the photo fan and the timeline rows. Static photos and tech pills do not react to a hover, so they stay silent.
- **Riskiest part:** hover volume and pace, which only a person can judge. Both are constants in `app/lib/sound.ts`.
