# Sentence Case and Honors Design Spec

**Status:** awaiting approval

## Intent

Sid wants the site to use normal capital letters, including his name, and his education to show that he graduated Magna Cum Laude in 2026. This reverses the casing rule in `Home Critique Batch Design Spec.md`.

## Goals

- One rule: sentence case for all visible copy.
- Ateneo de Davao University shows 2022–2026 and "Graduated Magna Cum Laude."

## Non-goals

- Rewording. The voice stays casual and first person; only capitals change.
- Photo captions, which Sid fills in himself.
- Song and artist names, email addresses and social handles, which stay as they are.
- Past specs and plans, which stay as a record.

## Approaches considered

| Approach | Trade-off | Decision |
|---|---|---|
| **Sentence case everywhere** | Touches many files, but leaves one rule | **Chosen by Sid** |
| Only the name, headings and paragraphs | Smaller, but buttons and labels would not match | Rejected |
| CSS `text-transform` or `::first-letter` | Few edits, but cannot fix "i", names or later sentences | Rejected |

## Design

- **Sentences and labels** start with a capital: headings, nav, buttons, links, stat labels, form labels, status text and screen reader messages. Only the first word, so "Off the clock", not "Off The Clock".
- **"I"** and names are capitalized: Sid, Claude, Davao, GitHub, LinkedIn, Spotify, Gmail, JavaScript, Valorant, Daniel Caesar.
- **Mid-sentence fragments stay lowercase**, such as "about 5 minutes" in "Check back in about 5 minutes."
- **Dates and times** use their normal form: "Oct 3", "Jan", "3:45 PM".
- **Logo:** "Sid." in the nav and on the share image.
- **Email subjects** the note form fills in: "Hi Sid, found your site".
- **Education:** `end: "2026"` and `line: "Graduated Magna Cum Laude."`. The timeline already renders both.

## Assumptions

- "Magna Cum Laude" keeps its capitals, as an honor's title.
- The honor shows on About only, since home has no education section.

## Risk

Capitals are slightly wider. Check the nav, ranking buttons and board labels at 320px.
