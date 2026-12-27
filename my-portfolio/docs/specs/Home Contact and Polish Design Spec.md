# Home Contact and Polish Design Spec

**Status:** approved

Background: the second Impeccable critique of the home page (2026-12-27, 23/32). F numbers below are from that critique's findings table.

## Intent

The work sections are now solid, but the page is weakest where a visitor decides to write to Sid and where something fails. This change makes contact easy from the top and the bottom of the page, gives every failure a next step, and clears the small findings that hold the score down.

## Goals

- Contact works with or without a mail app, from the intro and from Say hi.
- Every failure message on home offers something to do next.
- Page content shows even when scripts are off or fail to load.
- Fix F3 to F6, F9 to F18 and F20 to F22, and add a skip link.

29/32 ("Excellent") is the long-term target. This step alone is expected to reach about 26 to 28, because the proof gaps stay open. That is an estimate, not a requirement.

## Non-goals

- F1, F2, F7, F8 and F19: BLOOM's sign-in page, the résumé, BLOOM's phone screenshot, clearer role lines and the real domain. They wait for material from Sid.
- A second signature piece for the contact ending. It gets its own design round later.
- Sound on by default and the size of the music section. Both stay by decision.
- Showing BLOOM's best engineering detail without a click, heading casing and text sizes.
- Making the Contact page's topic chips work without JavaScript.
- New dependencies, or changes to `app/api/`.

## Anti-goals

- Losing the site's fades to gain the safety net.
- Contact that feels like a sales banner.
- New claims about Sid or his work.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **1. Fix it with the pieces already there** | Same look and layout, no new packages. The contact card improves but stays a card | **Chosen** |
| 2. Redesign the contact ending as a second signature piece | More memorable, but a larger job with its own design round | Later |

For the Shipping board (F9), Sid chose "flip to the total, then back to the year" over starting on the year, or leaving it.

This replaces three earlier decisions:

- **Shipping Flip Board spec:** the board stayed on the total after its first flip. It now returns to the year.
- **Shipping Flip Board spec:** the hint text was "psst, click for sounds".
- **Brand-coloured tech pills:** the colour stays on the text only.

## Design

### Intro (F4, F10)

```
i'm a full-stack developer and CS grad from davao. ...
off the clock, i lift and run.

looking for a full-time developer role.

(email me)  copy email   github ↗  linkedin ↗
```

- The job line keeps its exact words. It becomes its own paragraph in `ink`; the rest stays `mute`.
- "copy email" is the existing `CopyEmailButton` with a different label. It looks like the links beside it and changes to "copied".
- The row wraps on narrow screens. The résumé button still slots in after "email me" when the file exists.

### Say hi (F3, F21)

```
640px and up
┌──────────────────────────────────────────────────────┐
│ got a role, a project, or a good steak place?        │
│ say hi.                                              │
│                                                      │
│ (email me)   sidadrian3@gmail.com              copy  │
└──────────────────────────────────────────────────────┘

Below 640px
┌──────────────────────────────────┐
│ got a role, a project, or a good │
│ steak place? say hi.             │
│                                  │
│ (email me)                       │
│ sidadrian3@gmail.com       copy  │
└──────────────────────────────────┘
```

- The line grows from 15px to 20px, in `ink`, with `text-pretty` so "hi." never sits alone.
- "email me" is the same filled pill as in the intro, from one shared style.
- The address stays a mail link. On phones it takes its own row, because all three items do not fit at 390px.

### When something fails (F15)

| Where | Text | Next step |
|---|---|---|
| Podium, home | couldn't load these. | "try again" button |
| Podium, About | couldn't load these. | "try again" button. The time ranges above still work, so "try another one." goes |
| Whole music card | spotify's taking a break. | "try again" button |
| Shipping | couldn't load the graph right now. | "it's all on github ↗" link |

- While a retry runs, the message stays and its button reads "trying…". It ignores more presses until there is an answer.
- The button is never swapped for a placeholder, so keyboard focus is not lost. If the retry works, focus moves to the card.
- The result is announced to screen readers.
- Shipping gets a link instead of a retry, because the graph is fetched on the server.

### When scripts fail or are off (F5, F6)

Today the server sends the page hidden, and scripts reveal it. That flips: the page shows itself, and scripts only add to it.

- **Page fade:** the same fade and rise (300ms, 10px) moves from framer-motion to CSS, so it runs without scripts. It still plays on each page change.
- **Section reveals:** the server marks them as waiting. If scripts have not taken over after 4 seconds, CSS reveals them. When scripts work, nothing changes. This covers project cards, Experience, the Shipping stats and the About timelines.
- **JavaScript off:** the music card shows "my music needs javascript to load." in place of its moving placeholders. The copy buttons and "show the year" are hidden, and the Shipping stats lose their arrows and read as plain numbers.
- **Scripts fail to load:** the music card keeps its placeholders, because CSS cannot tell this case apart from slow loading.

### Skip link

"skip to content" is the first Tab stop on every page. It is hidden until focused, then appears at the top left above the nav. It moves focus to the page's main area, clear of the sticky nav.

### Shipping (F9, F12, F13)

**The board**

1. When it is on screen, it flips from the year to the total, as today (1.6 seconds).
2. It holds the total for 2 seconds.
3. It flips back to the year (0.9 seconds) and rests there.

- Any press or arrow key cancels the return, and the board stays where the visitor put it.
- The return flip bubbles like the first one, if sound is on and the browser allows it.
- The whole sequence lasts about 4.5 seconds, under the 5 second limit WCAG sets for motion that starts by itself.
- Reduced motion: the board rests on the year with no flip.
- JavaScript off or failed: the board shows the total, as today.
- The automatic flips are not announced to screen readers. Changes a visitor makes still are.
- The sound hint waits until the board is at rest.

**The stats**

- Each gets a small "↑" beside its number, pointing at the board, and a top edge in `faint` instead of `line`. The edge goes from 1.09:1 to 4.75:1 in dark.
- When a stat is showing, its edge is `ink` and its arrow turns to "↓", because pressing again puts the year back. The turn matches "how it works ↓" (150ms, instant with reduced motion).
- The hint reads "psst, click to hear it", or "psst, tap to hear it" on touch.

### Projects (F11, F16, F18, F20, F22)

- **Descriptions:** the same words in lowercase, below.
- **Pills:** brand colour on the text, grey fill and border. Text keeps at least 4.5:1 in both themes.
- **"beta" dot:** still, with its text on the same baseline as the year.
- **"open app" underline:** `faint` instead of `line`, so it shows in dark.

> a household finance app built around one loop: plan the month, see what's safe to spend, then track plan against actual as it goes. safe to spend is the month's expected income, less what bills, category plans and savings already claim. households have owners and members, and it installs as a PWA. its AI advisor answers questions about your spending: claude decides what to look up, and the database does the adding.

> a management system i custom-built for a client who owns a small rental property. it's for that property only, not open to the public. rent is billed on each tenant's own rent day; water is billed for every unit at once, from sub-meter readings and the water district's bill. tenants pay in cash or by transfer and report it, staff confirm it, and reminders go out by email and in the app. the owner, staff and tenants each get their own portal. still in progress, and the code stays private.

### Music (F17 and loading placeholders)

- Each podium block shows the artist under the title: one line, 12px, cut with "…" if it does not fit. It uses the block's own text colour at full strength, so contrast holds on every cover.
- Second and third place grow to fit it. First place keeps its height, so the steps stay clear.

| Place | Home now | Home new | About, phones now / new | About, wide now / new |
|---|---|---|---|---|
| 1 | 136 / 132px | unchanged | 152 / 152px | 172 / 172px |
| 2 | 104px | 118px | 112 / 124px | 124 / 134px |
| 3 | 82 / 86px | 100px | 84 / 100px | 92 / 100px |

- Loading placeholders use `ink` at 16% instead of `line`. In dark they go from 1.09:1 to 1.58:1 against the card. Light stays about the same (1.48:1 to 1.41:1).

### Section links (F14)

"full history →", "github ↗", "more music →" and "write me a note →" get a tap area about 44px tall. Nothing moves visually.

## Files touched

| Area | Files |
|---|---|
| Contact | `Hero.tsx`, `SayHi.tsx`, `CopyEmailButton.tsx` |
| Failures | `on-repeat/useOnRepeat.ts`, `OnRepeatCard.tsx`, `CurrentTrack.tsx`, `OnRepeat.tsx`, `Podium.tsx`, `ContributionGraph.tsx` |
| Scripts, skip link | `ClientLayout.tsx`, `useRevealOnce.ts`, `app/global.css`, `tailwind.config.js` (a `no-js:` variant) |
| Shipping | `useBoardFlip.ts`, `ShippingPanel.tsx`, `ShippingStats.tsx`, `ShippingHint.tsx` |
| Projects | `lib/content/projects.ts`, `ProjectLinks.tsx`, `ProjectMeta.tsx`, `app/global.css` |
| Music | `on-repeat/PodiumPlace.tsx`, `NowStrip.tsx`, `Podium.tsx` |
| Links | `Section.tsx`, `app/page.tsx` |

**Pages affected:** home gets everything. All four pages get the page fade and skip link. About also gets the timeline safety net, retry, artist names and lighter placeholders. Contact shares the copy button.

## Design pass

Reviewed inline with Impeccable, and with `emil-design-eng` for motion. `ui-styling` was not used: it is built around shadcn/ui, which this site does not have.

- **Hierarchy:** the intro and Say hi each have one filled button, and it is the same action. Everything beside it stays quiet.
- **Colour:** with grey pills, the project screenshot, the board and the album covers are the only strong colours left.
- **Page fade:** CSS animations stay smooth while the browser is busy loading, and framer-motion's do not. The feel is unchanged.
- **Board return:** it plays once per visit to the page and explains that the board has two sides. The 0.9 second flip matches a press.

## Verification

- `npm run typecheck`, and `npm run build` in a temporary copy, because building beside the dev server breaks it.
- All four pages at 320, 390 and 1440px, dark and light: no sideways scroll, no console errors.
- JavaScript off, and scripts blocked: all page content is readable.
- Spotify and GitHub failures simulated: retry that fails, retry that works, and where keyboard focus lands.
- The board: full sequence, press during each step, reduced motion, and both sound states.
- Contrast of pills, artist names, stat edges and placeholders in both themes.
- Impeccable detector on the changed files and the home URL. The "beta" dot and "hi." findings should be gone.
- Run `/impeccable critique` again and compare with 23/32.

## Readiness

- **Open questions:** none.
- **Assumptions:**
  - The board holds the total for 2 seconds.
  - Hidden sections reveal themselves after 4 seconds. On a very slow connection, a section may appear, then replay its entrance when scripts arrive.
  - "claude" is lowercase in BLOOM's description, as in the intro.
  - The copy button grows from 40px to 44px tall everywhere, including Contact.
  - Retry also applies to About, since both pages share the card.
- **Riskiest part:** the page fade and section reveals, because they control whether content is visible on all four pages.
