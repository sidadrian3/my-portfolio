# Section Separation and Spotify Cleanup Design Spec

## Intent

Home reads as one undivided block, most visibly in light mode, so it lacks coherence. The On repeat palette bars look like decoration with no meaning. The project list should carry only the two projects Sid is sticking with.

## Goals

- Sections are separated without lines: a large, heavy label, and on Home the content (projects, graph, featured track) sits on filled `--surface` blocks.
- Every section label sits above its content (Home mixed left-hand and top labels).
- On repeat has no palette bars: a smaller cover beside a larger title, then artist and album.
- Projects lists Finance App, then Apartment System.

## Non-goals

- No change to the tabs, the nav or the contact page.
- No new dependencies, API calls or motion.
- Finance App's assistant is not mentioned: it is on `staging`, not on the live site.

## Approaches

- **Strong labels plus filled content blocks (chosen).** Follows phillipche.com, which Sid pointed to: solid content and bright headings do the separating, not lines.
- **Rule plus space.** Built first, then dropped: Sid wanted separation without lines.
- **Alternating tinted bands.** Clear, but heavy on a narrow, plain column.

## Left to the builder

Exact surface colour, spacing, cover size and type size, checked in the browser at mobile and desktop widths.
