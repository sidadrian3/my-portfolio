# Board Tour Design Spec

Status: approved by Sid 2026-12-27.

## Intent

The Shipping board steps through every stat on its own, so a visitor sees them all without pressing anything.

## Behaviour

- When the board is first on screen it goes year, contributions, day streak, longest streak, best day, then rests on the year. Each stat holds for 3 seconds.
- One tour per page load. It does not loop.
- While the tour is counting, the top edge of the stat on the board fills from left to right, and is full when the board moves on. Paused or ended, the edge is solid.
- It waits while the board is off screen or the tab is hidden.
- "pause tour" pauses it and "resume tour" carries on with the next stat. Keyboard focus on that button pauses it too. Tabbing forward reaches the board first, which ends the tour, so this happens when moving back from the stats.
- While the tour runs or is paused, its button takes the place of "show the year".
- Hovering the board, focusing it by keyboard, or pressing anywhere on the board ends a running tour. A paused one survives hover and focus. Pressing a stat or the dots ends either.
- Automatic flips bubble at 40% of a press's volume. Presses are unchanged. Browsers still block sound until the visitor has clicked, tapped or typed on the site.
- Reduced motion: no tour, the board rests on the year.
- Automatic flips are not announced to screen readers.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| One tour | Shows every stat without moving forever | **Chosen by Sid** |
| Continuous loop | Feels more alive, but never stops pulling attention | Rejected |
| Silent automatic flips | No repeated sound | Rejected by Sid, who chose quieter bubbles |

## Replaces

In `Home Contact and Polish Design Spec.md`: the return to the year after 2 seconds, and keeping the sequence under 5 seconds. The pause button covers the accessibility rule for longer motion.
