# Project Gallery Plan

## Design

**What.** The picture on each home page project card becomes a gallery. Each step shows one page of that project.

- Desktop: click the right or left half of the picture. Round arrows appear on hover.
- Phones: swipe, or tap a side.
- Dots on the bottom of the picture show the position, like an Instagram post. No caption or counter.
- Keyboard and screen readers: the arrows are real buttons that show on focus, and the page name is announced.
- It stops at the first and last screen.

**Screens** (in `app/lib/content/projects.ts`, first one is the cover):

- BLOOM: Overview, Accounts, Plan, Transactions, Goals, Ask.
- Apartment System: Overview, Water billing, Tenant portal, Announcements.

**Confidentiality.** Every picture uses made-up data from a separate local copy of the app. Apartment System's Tenants, Payments, Settings and meter reading pages are left out, because they list people or property details.

## Outcome

**Decisions**

- The track is a native scroll-snap list, so swiping needs no JavaScript or gesture library. `ProjectGallery` only adds the clicks, arrows and dots.
- Only the cover of the first card is preloaded. The screens next to the current one load once the card is in view.
- The first version had a row under the picture with the page name, a caption, a counter and buttons. It was removed for a cleaner card.
- The arrows let clicks through to the picture, so a swipe that starts on one still works.
- The Ask screen shows the real start page, not a staged answer.
- `apartment-system-card` became `apartment-system-overview`: Next's local image cache keeps the old picture when a file changes under the same name.

**Verification.** `npm run typecheck`, `npm run build`, and a Playwright pass at 320, 390 and 1440 px in both themes: clicks, swipes, quick clicks, stopping at the ends, keyboard, resizing, reduced motion and no JavaScript.
