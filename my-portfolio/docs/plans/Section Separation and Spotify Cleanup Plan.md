# Section Separation and Spotify Cleanup Plan

**Spec:** `docs/specs/Section Separation and Spotify Cleanup Design Spec.md`

**Checks:** `npm run typecheck`, `npm run build`, and browser screenshots of Home and About in light and dark at 1280px and 390px. The repo has no test suite.

## Tasks

- [x] **Sections.** Add a `--rule` token (`app/global.css`, `tailwind.config.js`), stronger than `--line` in both themes. `Section.tsx` draws it on top, always stacks the label, and loses the `stacked` prop; update `app/page.tsx` and `app/about/page.tsx`.
- [x] **On repeat.** `FeaturedTrack.tsx`: remove `Palette`, show the album, resize cover and title, match the skeleton. Delete the sampling code nothing else uses in `coverColor.ts` and `app/lib/color.ts`. The lamp tint and shelf glow keep `sampleDominantColor`.
- [x] **Projects.** Remove `fitlevelup` from `app/lib/content/projects.ts`.

## Review focus

- Long titles and artist lists truncate instead of widening the page on mobile.
- A track with no cover still lays out.
- The skeleton matches the loaded height, so the page doesn't jump.

## Outcome

- **Sections changed after review.** The `--rule` token and the list hairlines were removed. Labels are 22px, `Section` has an `aside` slot (Shipping's GitHub link), and projects, graph and featured track use a new `--surface` token. `.ruled` is now `.tiles`.
- Shipping's repeated contribution total was removed; the first stat already shows it.
- The rest was done as planned. `useDominantColor` was folded into one hook because the palette was the only other user of the shared one.
- Verified: typecheck and production build pass. Home and About were checked in light and dark at 1280px and 390px, with no horizontal overflow. A two-line title with no cover image keeps the skeleton's height.
- Finance App's copy is unchanged. Add the assistant once `staging` reaches the live site.
- **Gaps tightened after comparing with phillipche.com.** Between sections: 40px desktop, 36px phone. Intro to Now: 48px and 40px. Featured track to tabs: 20px. Content width stays 664px.
- **Background and palette.** Cream was replaced with neutral greys in both themes, over a fixed diagonal gradient with grain and no light beam. The light gradient stays darker than `--surface` so the blocks keep their edges. The contact card uses `--surface` too.
