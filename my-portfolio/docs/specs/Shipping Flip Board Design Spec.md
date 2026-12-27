# Shipping Flip Board Design Spec

**Changed on 2026-12-27:** after its first flip the board returns to the year, and the hint text is new. See `Home Contact and Polish Design Spec.md`.

**Changed on 2026-12-27:** the board now tours every stat once before resting on the year. See `Board Tour Design Spec.md`.

Status: approved by Sid 2026-12-26. Design chosen from ten mockups.

Mockups: [Shipping graph directions](https://claude.ai/artifact/G9Qf9KmQyF8NkkCNwJFkRa), frames "10 · Flip board", "10 · Phone" and "10 · Sound test" (private to Sid). Where a mockup and this spec disagree, this spec wins.

## Intent

The Shipping graph looks pale and boring: a group of green squares, most of them empty or in the dimmest green. Sid wants it to be creative and a highlight of the home page. It becomes a flip-dot board, like an old airport display, whose dots show the year of contributions and flip to spell out the stats, with a soft bubbling sound.

## Goals

- The section is a moment visitors notice and can play with, on phones as well as computers.
- Every number, word and date comes from the live GitHub calendar.
- Everything the current graph lets people find out about a single day stays available by mouse, touch and keyboard.
- With the speaker on, each flip has a sound that builds gradually as the dots turn.

## Non-goals

- A sound picker or volume control for visitors.
- Highlighting streak days on the graph. Spelling the stat replaces it.
- Changes to other home page sections.
- New dependencies.

## Anti-goals

- Sound when the speaker is off.
- Two sounds for one press.
- Motion that loops or repeats by itself.
- Sideways scrolling on phones.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Flip board | Keeps the real calendar and is playful. The July climb is less dramatic than in a skyline | **Chosen by Sid** |
| Isometric skyline | Strong at first sight, but a familiar GitHub idea and weak on phones | Rejected |
| Eight others: track, bloom, dots, ridges, climb, record, windows, sand | See the mockups | Rejected |

| Sound | Trade-off | Decision |
|---|---|---|
| Bubbles | Closest to the site's current `bubble` click sounds | **Chosen by Sid** |
| Mechanical flaps | Most literal match for a flip board | Rejected |
| Melody from the data | Could tire after a few presses | Rejected |

## The board

- A black panel with round dots, inside the existing `--surface` card. The panel stays black in both themes.
- Unlit dots are dark grey. Lit days use four steps by GitHub's contribution level: `#1f6b42`, `#2fa562`, `#55dd88`, `#d4f76e`. Words use the brightest step.
- Under the panel: one line of text describing what is shown, and one button.
- Under that: the four stats as buttons, in 4 columns from 640px and 2 × 2 below.

| | 640px and up | Below 640px |
|---|---|---|
| Year view | One band, one column per week | Two bands, the older half of the weeks above the newer half |
| Rows of dots | 17 | 17 |
| Month labels | Under the board | Older half above, newer half below |
| Words | One line | Two lines where needed |
| Board width | Full card | Full card, at most 420px, centred |

GitHub's calendar is a rolling 12 months. On phones the split is January to June and July to December today, and it moves as the year does.

## What it spells

| Stat | 640px and up | Below 640px | Line of text |
|---|---|---|---|
| Contributions | `3,454` | `3,454` | contributions in the last 12 months |
| Day streak | `5 DAYS` | `5` / `DAYS` | current streak, since dec 22 |
| Longest streak | `74 DAYS` | `74` / `DAYS` | longest streak, jul 30 to oct 11 |
| Best day | `100 OCT 7` | `100` / `OCT 7` | best day: 100 contributions on oct 7 |

Rules for other values:

- One day reads `1 DAY`. No streak reads `0 DAYS`, and the text says "no current streak" or "no streak yet". No best day reads `0`, with "no contributions yet".
- Words use the largest size that fits, and are centred.
- A date that does not fit drops its day number: `NOV 14` becomes `NOV` on phones. The line of text always has the full date.
- A total that does not fit is shortened, for example `12.3K`. The stat button always has the full number.
- The dot font needs digits, comma, full stop, `K`, and the letters in `DAY`, `DAYS` and the twelve month names.

## Behaviour

- **First view:** when the board is about 30% on screen it shows the year, then flips once to the total and stays there. This takes 1.6 seconds and happens once per page load.
- **Press a stat:** the board flips to its words in 0.9 seconds. Pressing the active stat again returns to the year.
- **The button:** reads "show the year" while words are up and "show the total" while the year is up.
- **Press the board while words are up:** it flips to the year.
- **Year view:** pointing at a dot, or tapping it, turns it white and the text reads "100 contributions on oct 7". Leaving the board clears it. The hint before that is "every dot is a day. point at one", or "tap one" on touch devices.
- **Keyboard:** the stats and button work as normal buttons. The board keeps today's keys: arrows move by day, Home and End jump to the first and last day, Escape clears. An arrow pressed while words are up switches to the year first.
- **Pressing during a flip:** the new flip starts at once and the earlier sound fades out.
- **Flip direction:** left to right. Dots that do not change stay still.

The current hover magnifier, stat count-up, pulsing ring on today and hover highlights are removed.

## Sound

- Rounded pops, one for about every third column that changes, rising in pitch from left to right and moving from the left speaker to the right. They build from about 30% to full strength, then end on one slightly larger pop. The sound test mockup is the reference.
- They follow the speed of the flip, so they are shorter on a press than on the first view.
- They play only when the speaker is on.
- **First view:** browsers block sound until the visitor has clicked, tapped or typed on the page. If that has not happened, the first flip is silent. It is never saved up and played late.
- The board's buttons and the board itself play the flip sound instead of the usual tap, through the existing `data-own-sound` contract.
- With reduced motion there is no flip, so a press plays the normal tap and the first view is silent.
- Cuelume does not share its audio context, so the board has a small synthesiser of its own on the browser's Web Audio. It lives beside `app/lib/sound.ts`, which stays the only place that knows whether the speaker is on. Its volume should sit level with the click sounds.

## The sound hint

Small grey text beside the "Shipping" heading, exactly: **psst, click for sounds**. On touch devices it reads "psst, tap for sounds".

- It is a button. Pressing it flips the board with the bubbles: to the year if words are up, to the total if the year is up. It does not play the usual tap.
- It fades in once, after a first flip that was silent. If the first flip had sound, it never appears.
- It fades out after the first flip that plays with sound, and does not return until the page is reloaded.
- It is hidden while the speaker is off, and with reduced motion, because pressing it would not make the bubble sound. It responds if the speaker is switched while the page is open.
- Its space is reserved, so the heading row does not move. It fits on one line at 360px beside "github ↗".
- While hidden it cannot be focused or read by a screen reader.

This replaces the Click Sounds spec's rule against a hint that advertises sound.

## Speaker on by default

Sid decided this on 2026-12-26. It reverses the Click Sounds spec, which kept sound off until a visitor asked for it, and it applies to the **whole site**, not only this board.

- A new visitor hears click sounds on links and buttons from the first press, on every page.
- Turning the speaker off is remembered. The site now saves "off", because "on" no longer needs saving.
- Anyone who switched the sound on and then off before this change has nothing saved, so it will be on for them once.
- Every visitor now downloads the sound library, about 10 KB, after the page is ready. Before, only visitors who asked for sound did.
- The very first press can be silent while that loads.
- The Click Sounds spec gets a note at the top pointing here.

## Accessibility and performance

- The board's dots are hidden from screen readers. The line of text is announced when it changes, and the board has a label with the total and the keys.
- Reduced motion: words and year swap instantly, and the board starts on the total.
- Without JavaScript: the board shows the total and the four stats are readable.
- Stats and the button are at least 44px tall. Focus is visible in both themes.
- Dots animate with transform and colour only, with no React render per frame. There are 901 dots on the wide board and about 459 on phones.
- The loading placeholder reserves the new height, so nothing jumps.
- If GitHub cannot be reached, the current "couldn't load the graph right now." line stays.

The card grows on phones from 328px to about 530px.

## Files expected to change

- **New:** the board, its dot font and layout logic, and the flip sound.
- **Changed:** `page.tsx` or `Section.tsx` (the hint sits in the heading row), `ContributionGraph.tsx`, `ShippingPanel.tsx`, `ShippingStats.tsx`, `SoundToggle.tsx`, `app/lib/sound.ts`, `app/global.css`, `Click Sounds Design Spec.md`.
- **Removed if nothing else uses them:** `ContributionGrid.tsx`, `useCountUp.ts`, and the `contrib` styles and colours.

## Left to the builder

- How the dots are drawn, and how the two layouts are chosen without a mismatch on load.
- File names and how the logic is split.
- Exact pitch, spacing and volume of the pops, tuned to match the sound test.

## Verification

- `npm run typecheck` and `npm run build` pass.
- In a browser at 360, 390 and 1440px, in both themes: every stat spells correctly, days can be explored by mouse, touch and keyboard, there is no sideways scroll and there are no console errors.
- The word rules are checked with other data: no streak, one day, a two-digit best date and a five-digit total.
- Sound: one per press, none with the speaker off, none before the first interaction, and "off" survives a reload.
- The hint: appears after a silent first flip, never after one with sound, leaves after the first sound, follows the speaker button, and fits at 360px.
- Reduced motion and JavaScript off.
- **By Sid:** listen on a computer and a real iPhone. Automated checks cannot tell whether it sounds good.
