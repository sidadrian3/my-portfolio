# Spotify Retry And Print Fix Plan

Findings F8, F9 and F10 of the third home page critique (2026-12-27, 24/32).

## Design

| Bug | Root cause | Fix |
|---|---|---|
| F10: the loading placeholders can pulse forever | The Spotify fetches in `on-repeat/feeds.ts` have no time limit | Give each request 10 seconds, then treat it as failed |
| F9: a failed retry looks unchanged | `RetryMessage` shows the same words before and after | Add "still no luck." after a failed retry, and clear it when a ranking is fetched again |
| F8: printing or saving as PDF leaves blank areas | Content waiting to fade in stays at opacity 0; the last sections reveal only on scroll; dark theme text prints pale without its background | A `@media print` block: no animation, everything visible, light colours on white, backgrounds kept where they carry text. The Spotify logo switches to black |

Confirmed by a live repro: a hung request left both pages loading after 14 seconds, a failed retry drew identical text, and the printed home page had 58 invisible text runs.

Server routes keep their current behaviour: the browser's limit covers what a visitor sees.

## Tasks

- [x] `app/components/on-repeat/feeds.ts`: one helper that fetches with `AbortSignal.timeout(10_000)`, used by all three fetch functions.
- [x] `app/components/on-repeat/RetryMessage.tsx`, `useOnRepeat.ts`: the visible "still no luck.".
- [x] `app/global.css`, `app/components/on-repeat/NowStrip.tsx`: the print rules.
- [x] Re-run the repro, `npm run typecheck`, `npm run build` in a temporary copy, and the Impeccable detector.
- [x] Commit: `fix(home): time out spotify, show a failed retry and print every section`.

## Outcome

**Pipeline outcome:** agentic
**What was fixed:** A hung Spotify request now ends in "try again" after 10 seconds, a failed retry adds "still no luck.", and printing or saving as PDF shows every section in light colours.
**Root cause:** The browser's Spotify fetches had no time limit; the retry message drew the same text before and after; and print inherited the scroll and fade-in states, plus dark-theme text without its background.
**Decisions made:**
- `AbortController` with a timer, not `AbortSignal.timeout`: Next 15.5 supports Safari 12, where the latter is missing and every request would fail.
- `color-scheme: light !important` in print: the theme library sets the dark scheme inline, which printed black page margins.
- The server's calls to Spotify keep no time limit of their own: the browser's limit covers what a visitor sees.
**Verification:** UI verified: `/`, `/about` printed in dark and light; retry and hung requests on both; `/photos` and `/contact` printed with all images loaded. Typecheck and build pass. Impeccable detector clean on the changed components. Two-axis review ran and its real findings are fixed. Escalations: none
**Notes:**
- A printout does not include closed "how it works" details.
- Known edge: pick an unloaded ranking while a retry is running, and if both fail, the new one says "still no luck." on its first try.
- The print block repeats the light theme's colour values, so change both together.
- Not checked: printing from Safari or Firefox, or a real older iPhone.
