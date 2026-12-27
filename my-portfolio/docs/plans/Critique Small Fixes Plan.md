# Critique Small Fixes Plan

## Design

Clears the P3 findings of the home critique of 27 Dec 2026 (F9, F11–F17, F21, F24–F30) and the part of F1 that needs no input. Sid approved the list before the build.

- **F1:** `metaData.baseUrl` reads Vercel's `VERCEL_PROJECT_PRODUCTION_URL`, so previews and the sitemap stop pointing at a dead address. Whether that address is public is a Vercel setting.
- **F9:** the top tracks route answers 429 with `Retry-After` while Spotify has asked for silence, and the card says when to come back in place of "try again".
- **F12:** "copy email" leaves the intro; "say hi" and Contact still have it.
- **F24:** no topic is preselected, and the note opens with a neutral subject.

Out of scope: F3, F7 (demo account) and F20 need Sid. F4, F19 and F23 stay as they are by choice.

## Tasks

- [x] Wording and layout: F11, F12, F13, F14, F16, F17, F21, F30
- [x] Accessibility: F15, F24, F25, F27, F28, F29
- [x] Rate limit message: F9
- [x] Address and share card: F1, F26

## Outcome

**Pipeline outcome:** agentic
**Lane:** full, with one plan and no separate spec
**What was built:** The sixteen P3 findings and the automatic site address.
**Decisions made:**
- Icon toggles are 40px wide below 360px: at 44px "sid." runs into the nav links.
- A rate limit wait is only ever set, never cleared, and expires by itself.
- Preview deployments use the production address for their share tags too.
**Verification:** Browser checks in Chromium from 320 to 1440px with Spotify mocked: month labels 12px or more, 44px nav targets, no sideways scroll, long title on two lines on phones, keyboard hint, unselected topic, rate limit messages, retry returning after the wait. A production build with a fake `VERCEL_PROJECT_PRODUCTION_URL` and a fake Spotify confirmed the share tags, sitemap and the 429 reply. Typecheck and build pass. Detector: only older findings. Two-axis review ran and its real findings are fixed. Escalations: none
**Notes:**
- Whether the production address is public is a Vercel setting, and was not checked.
- Not checked: Safari, Firefox, a real phone or a screen reader.
