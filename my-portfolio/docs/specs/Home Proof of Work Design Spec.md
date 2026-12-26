# Home Proof of Work Design Spec

Research and reasoning: GitHub issue #12. Status: design approved 2026-12-26.

## Intent

The home page looks polished but shows little evidence of work. Projects are two collapsed text rows, experience is missing, and music takes the most space. This change puts real work near the top, says plainly who Sid is and what he wants, and ends with a way to reach him. The visual identity does not change.

## Goals

- A visitor sees a role, a real project and work history without clicking.
- Every section has one job: introduce, prove, show activity, add personality, invite contact.
- No content disappears from the site when music shrinks on the home page.

## Non-goals

- The rest of the About work (written introduction, longer role descriptions). It is a separate follow-up.
- Pages per project, recommendations, a blog.
- Fixing `metaData.baseUrl`, graduation years and photo captions. Each needs facts from Sid.
- Splitting `app/global.css`.

## Anti-goals

- Monospace type, numbered headings, a sidebar, tilted project cards, pop-ups, an extra stats strip.
- Buttons or links that lead nowhere, such as a résumé button with no file.
- Invented facts, numbers or screenshots.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| Feature one project, keep the row for the rest | Strong first impression, reuses the row and its motion | **Chosen** |
| Large cards for every project | Apartment System is private and has no image, so its card would be weak | Rejected |
| Open the first row by default | Smallest change, but the image stays 150px wide | Rejected |

## Page order

intro → Projects → Experience → Shipping → On repeat → Say hi

### Intro

- Portrait: 112px circle, from a tighter 600×600 crop of the current photo, saved as `public/portrait.jpg`. The original file stays.
- Heading and its typing animation: unchanged.
- Copy, exactly:

  > i'm a full-stack developer and CS grad from davao. i build web apps from the database to the screen, with an AI-assisted workflow: my best friend claude helps me move faster, and i make the calls and check the work. off the clock, i lift and run. looking for a full-time developer role.

- Actions, in order: `email me` (filled pill), `résumé` (outlined pill, only when a résumé path is configured), `github ↗`, `linkedin ↗` (text links).
- The Now section is removed. The intro covers it.
- The site description becomes: "full-stack developer and cs grad from davao. projects, experience, and what i'm listening to."

### Projects

- Finance App is a large card on `--surface`, always open, containing in order: image, title with status and year, summary, description, tech pills, link.
- Summary, exactly: "know what's safe to spend, after every bill and goal."
- Link label: `open app`. It currently leads to a sign-in page, which was accepted earlier.
- Until a real screenshot exists, the generated poster fills the image area at a shorter 5:2 ratio with larger type, so it does not read as an empty box. A real screenshot shows at 16:10 with descriptive alt text.
- Apartment System keeps its expanding row, cursor peek, hover wash and title scramble. The row number is removed, because a single row marked "01" under a featured card makes no sense.

### Experience

- One `--surface` block with three rows from the existing `experience` data: start year, role, organisation. On phones the organisation sits under the role.
- The heading's side link, `full history →`, goes to `/about#experience`.

### Shipping

Unchanged.

### On repeat

- Home shows only the featured track, with the current fallbacks: now playing, then last played, then #1 this month, then "spotify's taking a break."
- The heading's side link, `more music →`, goes to `/about#on-repeat`.
- The full section (featured track, tabs, covers) becomes the last section on About **in the same commit**.
- Its closing line about Daniel Caesar is dropped, because About's music hobby already says the same thing.
- The album-colour page tint stays on the home page only, as in the redesign spec.

### Say hi

- One `--surface` block: "got a role, a project, or a good steak place? say hi.", the email address as a mail link, and the existing copy button.
- The heading's side link, `write me a note →`, goes to `/contact`.

## Motion

Reuse only; no new effects. The featured card and experience rows use the existing Shipping rise (560ms, 70ms stagger, plays once). On repeat and Say hi use the existing scroll reveal. Reduced motion and no-JavaScript visitors see everything in its final state from first paint.

## Accessibility and responsive behaviour

- Pills and the email link are at least 44px tall. The copy button keeps its current 40px height, as decided in the Contact plan.
- The placeholder poster is decorative and hidden from screen readers. A real screenshot needs alt text.
- Heading order: h1, section h2, featured project h3.
- No horizontal scroll at 360px. WCAG AA contrast in both themes.

## Files touched

- **New:** `public/portrait.jpg`, `FeaturedProject.tsx`, `ExperienceRows.tsx`, `SayHi.tsx`, `CurrentTrack.tsx`, `feeds.ts`, `useFeaturedTrack.ts`
- **Moved:** `CopyEmailButton.tsx` from `app/contact/` to `app/components/`, now that two pages use it
- **Deleted:** `NowLine.tsx`
- **Changed:** `page.tsx`, `about/page.tsx`, `config.ts`, `Hero.tsx`, `OnRepeat.tsx`, `CoverShelf.tsx`, `ProjectPoster.tsx`, `ProjectRow.tsx`, `ShippingStats.tsx`, `ComposeCard.tsx`, `projects.ts`, `global.css`, `docs/Setup and Follow-ups.md`

## Assumptions

1. The featured card also shows the existing project description. The approved sketch left it out, but without it that text would vanish from the site.
2. The row number is removed from Apartment System.
3. The Daniel Caesar line is dropped rather than repeated on About.
4. The résumé button and real screenshot arrive later, and each is a one-line change.
