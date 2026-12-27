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

- [ ] `app/components/on-repeat/feeds.ts`: one helper that fetches with `AbortSignal.timeout(10_000)`, used by all three fetch functions.
- [ ] `app/components/on-repeat/RetryMessage.tsx`, `useOnRepeat.ts`: the visible "still no luck.".
- [ ] `app/global.css`, `app/components/on-repeat/NowStrip.tsx`: the print rules.
- [ ] Re-run the repro, `npm run typecheck`, `npm run build` in a temporary copy, and the Impeccable detector.
- [ ] Commit: `fix(home): time out spotify, show a failed retry and print every section`.
