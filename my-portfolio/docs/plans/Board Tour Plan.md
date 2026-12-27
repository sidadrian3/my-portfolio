# Board Tour Plan

Spec: `docs/specs/Board Tour Design Spec.md`

1. `useBoardFlip.ts`: replace the single return with a tour that can be paused, resumed and stopped.
2. `useOnScreen.ts`: new, holds the tour while the board is out of view.
3. `flipSound.ts`: quieter volume for automatic flips.
4. `ShippingPanel.tsx`: pause and resume button.
5. `ShippingStats.tsx`, `global.css`: countdown on the active stat.

## Outcome

**Decisions:** one tour, not a loop. Automatic flips keep their sound at 0.8 against 2 for a press. The sound hint still waits for the board to rest, so after a silent tour it appears about 17 seconds in.

**Verification:** `npm run typecheck` passes. In Chromium: the tour order and timing, pause and resume by mouse and keyboard, hover stop, off-screen hold, reduced motion, 360px and 390px with no sideways scroll, dark and light, no console errors. The detector reports only an older finding on the "skip to content" link.

**Notes:** loudness was checked by its gain value, not by ear. Not tried on a real iPhone.
