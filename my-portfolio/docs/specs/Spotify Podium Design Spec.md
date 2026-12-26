# Spotify Podium Design Spec

Status: approved by Sid 2026-12-26. Design chosen from fourteen mockups on 2026-12-26.

Mockups: [Spotify section directions](https://claude.ai/artifact/S2iPaVEM4WB1NfJrXYp6VJ) (private to Sid). About is the row "On About: what's playing and the top 10". Home is the "NO BUTTONS" frames in the bottom row. Where a mockup and this spec disagree, this spec wins.

## Intent

The "On repeat" section shows one song and a shelf of covers, so it is hard to see what ranks where. It becomes a podium: what Sid is playing now on top, and their most played songs ranked below it. Sid chose the podium for its simplicity, so when a detail is unclear, the simpler option wins.

## Goals

- The ranking is clear at a glance: first, second and third by height and number.
- What's playing now, or was played last, is always at the top.
- Home gives a glimpse. About has the full top 10 for all three time ranges.
- The section follows Spotify's design rules, which the current one does not.

## Non-goals

- Playing music or previews. Spotify no longer offers previews to apps like this one.
- Special sounds. Buttons and links keep the site's normal tap.
- Changes to the Spotify API routes, the login or its permissions.
- New dependencies.

## Anti-goals

- Motion that loops, or covers that move, tilt, blur or get cropped.
- Colour that carries no meaning. A block's colour always comes from its own cover.
- The page jumping when a song loads or a ranking changes.

## Decisions

| Question | Chosen by Sid | Rejected |
|---|---|---|
| Design | Podium with a now playing strip | 13 others, see the mockups |
| Where it goes | Top 3 on home, top 10 on About | The same card on both pages |
| Recently played list | Dropped | A fourth button on About |
| Ranking buttons on home | None, last 4 weeks only | The same three buttons as About |

## The card

One `--surface` card on both pages, from top to bottom:

| Part | Home | About |
|---|---|---|
| Now playing strip | Yes | Yes |
| Thin line | Yes | Yes |
| Control row | The label "most played, last 4 weeks" | Three equal buttons: "last 4 weeks", "last 6 months", "all time" |
| Podium | Ranks 1 to 3 | Ranks 1 to 3 |
| List | None | Ranks 4 to 10 |

Home keeps "more music →", which opens this section on About.

### Now playing strip

- A 72px cover, a small label, the song title, the artist, and the Spotify logo at the top right.
- **Playing:** a green dot and "now playing".
- **Not playing:** no dot, and "last played 5 hours ago". The time is relative because a clock time would be wrong for visitors in other time zones. It reads "just now", then minutes, hours and days.
- **A song ends while the page is open:** it stays in the strip as "last played just now", instead of jumping back to an older song.
- **Last played is unavailable:** the strip shows the number one song with "#1, last 4 weeks", as the site does today.

### Podium

- Shown in the order 2, 1, 3. First place is the tallest and third the shortest.
- Each place is a whole square cover above a block with a large rank number and the title, on up to two lines.
- Titles that do not fit end in "…". The full title and artist are in the link's name and tooltip, and on Spotify.

| | Home, 640px and up | Home, phone | About, 640px and up | About, phone |
|---|---|---|---|---|
| Cover | 104px, centred | Full column | 124px | Full column |
| Block heights for 1, 2, 3 | 132, 104, 86 | 136, 104, 82 | 172, 124, 92 | 152, 112, 84 |

### Block colour

- The strongest colour in the cover, not its most common one. Today's picker would make most dark covers black. It weighs pixels by how colourful they are, then nudges the result to a readable mid tone.
- Covers with no real colour get a neutral grey: light for light covers, darker for dark ones.
- Text is black or white, whichever contrasts more, always at least 4.5:1. The mockups' dark grey text narrowly misses this on one red cover, so it becomes black.

### List, About only

- Rank, a 34px cover, title and artist, one line each. Beside the podium from 640px, below it on phones.

## Behaviour

- Every song opens in Spotify in a new tab. Its title underlines on hover.
- **Pressing a ranking button** marks it at once. Covers and text swap instantly and the block colours fade over 280ms.
- **While a ranking loads,** the current one stays up, slightly dimmed. Each ranking is fetched once per visit.
- Block colours start grey and fade in when their cover has loaded. When switching, a block keeps its old colour until the new one is ready.
- Buttons shrink very slightly while pressed.
- The now playing check stays at every 30 seconds, and pauses while the browser tab is hidden.
- On home, the page background keeps its tint in the album's colour while a song is playing.

## When something is missing

| Case | What shows |
|---|---|
| Still loading | A grey placeholder the same height as the card |
| One ranking fails | "couldn't load these. try another one." in place of the podium on About, "couldn't load these." on home |
| Fewer than ten songs | The places and rows that exist. The podium never shows an empty step |
| Spotify cannot be reached | "spotify's taking a break.", as today |

## Spotify's rules

- Artwork is shown whole, with nothing on top and no movement. Corners are 8px on large covers and 4px on small ones. This removes the inner outline the site draws over covers today.
- The official full logo is always on the card, at 77px wide (their minimum is 70px): white in the dark theme, black in the light one.
- Every title, artist and cover links back to Spotify, with its text unchanged.

## Accessibility and performance

- The ranking is one ordered list, read 1, 2, 3 and so on, even though second place is drawn first.
- The three buttons say which one is pressed. They are 44px tall, and the group is labelled "Which ranking".
- Focus is visible in both themes.
- With reduced motion, colours change without fading and buttons do not shrink.
- Home fetches three songs, not ten. Nothing new is downloaded except the logo.

## Size

| | Today | New |
|---|---|---|
| Home, desktop | about 190px | about 445px |
| Home, phone | about 150px | about 425px |
| About, desktop | the song, tabs and shelf | about 530px |
| About, phone | the song, tabs and shelf | about 800px |

The home section more than doubles. The Home Proof of Work spec kept music to one song so projects stay the focus. The top 3 on home is Sid's later decision and replaces that rule. The section stays below the projects.

## Files expected to change

- **New, in `app/components/on-repeat/`:** the podium, the now playing strip, the ranked list and the relative time wording. The two logo files go in `public/`.
- **Changed:** `OnRepeat.tsx`, `CurrentTrack.tsx`, `AlbumArt.tsx`, `coverColor.ts`, `feeds.ts`, `useFeaturedTrack.ts`, `app/global.css`, `docs/Setup and Follow-ups.md`.
- **Removed:** `CoverShelf.tsx`, `FeaturedTrack.tsx` and the `shelf-*` styles.
- **Unchanged:** `app/lib/spotify.ts`, `app/api/spotify/`, `app/page.tsx` and `app/about/page.tsx`.

The login still needs its "recently played" permission, for the last played song.

## Left to the builder

- File names and how the pieces are split.
- Exact colour thresholds, matched to the mockups.

## Verification

- `npm run typecheck` and `npm run build` pass.
- In a browser at 360, 390 and 1440px, in both themes, on home and About: no sideways scroll, no clipped titles, no console errors.
- Playing, not playing, a song ending, one ranking failing, everything failing, and two songs only, checked with stand-in data.
- Text contrast on every current cover is at least 4.5:1.
- Keyboard: every button and song can be reached, in rank order.
- Reduced motion on.
