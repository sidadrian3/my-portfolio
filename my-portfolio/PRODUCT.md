# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, with equal weight:

- **Hiring people** (recruiters and hiring developers), deciding whether Sid is worth contacting about a full-time developer role. They need his role, real work and history without having to dig.
- **Friends and peers**, who want to see what he is building, listening to and doing off the clock.

When the two pull apart, neither wins by default: work proof and personality both stay visible.

## Product Purpose

The personal portfolio of Sid Adrian Digamon, a full-stack developer and computer science graduate from Davao who is looking for a full-time developer role.

It succeeds when a visitor contacts him, by email or through the note on the Contact page, about a role or a project.

## Positioning

Sid builds web apps from the database to the screen with an AI-assisted workflow: Claude helps him move faster, and he makes the calls and checks the work.

## Operating Context

- Four pages: Home, About, Photos and Contact. Home shows the highlights and About tells the full story.
- Two parts use live data: Spotify (what is playing, top tracks) and GitHub contributions. Each has a fallback for when its service is unavailable.
- Content lives in typed files in `app/lib/content/` and in `app/config.ts`. There is no CMS.

## Capabilities and Constraints

- Finance App is named **BLOOM** and is a beta. Its public link opens on a sign-in page.
- Apartment System was built for one client's rental property. It is still in progress, its code is private and it is not open to the public.
- Dark theme by default, with a light theme. Click sounds are on by default and can be turned off.
- Core content must stay readable without JavaScript.

Undecided or missing:

- The public site address. The one in `app/config.ts` is dead.
- The résumé PDF. Its button stays hidden until the file exists.
- Brokenshire's end year. Only its start year shows.
- Photo captions. All 13 are placeholders.
- Whether the SAMAHAN team agrees to having its pull requests linked.

## Brand Commitments

- **Voice:** sentence case, casual, first person, a little self-deprecating.
- **Describing AI use:** say "AI-assisted". Do not say "agentic", "vibe coding" or "AI engineer".
- Finance is the subject of one project, not a specialty. Keep the introduction general.

## Evidence on Hand

- **Projects:** `app/lib/content/projects.ts`, with a gallery of BLOOM and Apartment System screens in `public/projects/`, all using demo data.
- **Experience:** BANSAG (on hold), SAMAHAN Systems and Development, and an Orange & Bronze internship, in `app/lib/content/experience.ts`.
- **Activity:** live GitHub contribution counts.
- **Photos:** the home page portrait in `public/hero/` (dark and light versions) and 13 photos in `public/photos/`.

There are no testimonials, user numbers, outcome metrics, case studies or press. Do not invent them.

## Product Principles

1. Show real work without making visitors click to find it.
2. Keep the person visible beside the work.
3. Claim only what is true, and never ship a link or button that leads nowhere.
4. Make getting in touch easy from wherever a visitor is convinced.

## Accessibility & Inclusion

WCAG AA in both themes: readable contrast, full keyboard access, visible focus, and `prefers-reduced-motion` respected.
