# Project Evidence and Hover Sounds Implementation Plan

**Changed 2026-12-27:** the billing diagram was removed after review. The Apartment System card now shows a screenshot of its sign-in page.

**Goal:** Ship the design in `docs/specs/Project Evidence and Hover Sounds Design Spec.md`.

- [x] **Hover sounds.** `playHover` in `lib/sound.ts`, a page-wide `HoverSounds` listener beside `PressSounds`, `data-hover-sound` on topics, photos and timeline rows, and a call from `ShippingPanel` when the pointed-at day changes.
- [x] **Project evidence.** Phone image through `getImageProps` and `<picture>`, `BillingDiagram`, one visible detail line, and the sign-in label.
- [x] **Intro and Experience.** Full name in `Hero`, home order in `experience.ts`.
- [x] **On repeat.** Whole-card failure when nothing can be shown, in `useOnRepeat`.
- [x] **Contact.** Gmail link in `ComposeCard`.
- [x] **Verify.** Typecheck, build in a temporary copy, every page at 320, 390 and 1440px in both themes, sound checks, detector, two-axis review.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Both project cards show readable evidence, everything that reacts to a mouse makes a quiet tap, the intro gives the full name, home's Experience opens on SAMAHAN, Contact offers Gmail, and "on repeat" uses one message when it has nothing to show.
**Decisions made:**
- Hover reuses the press tap at 35% volume with a 60ms gap, so no sound file was added.
- The listener uses `pointermove`, because `pointerover` also fires when the page scrolls under a still pointer.
- The board keeps its flip sound whenever it comes into view, and sound stays on by default (Sid).
- The BLOOM phone image is a crop of the existing screenshot. Running BLOOM for a fresh one would have edited files in its repo.
- The owner's step in the billing diagram comes from Apartment System's README. It was not on the site before.
- Built in one session rather than one sub-agent per task, and the approval stops were skipped: Sid asked for everything at once.
**Verification:** UI verified: `/`, `/about`, `/photos`, `/contact` × 320, 390, 1440px × dark and light, no sideways scroll. Sound checked in Chromium for links, icons, "how it works", topics, photos, timeline rows and board days, and for silence before the first press, with the speaker off, on touch, with a held button and while scrolling. Typecheck and build pass (build run in a temporary copy). Detector: no new findings on home. Two-axis review ran and its real findings are fixed. Escalations: none
**Notes:**
- To be judged by ear: hover volume and pace are `HOVER_VOLUME` and `HOVER_GAP_MS` in `app/lib/sound.ts`.
- A click within about 0.2 seconds of a hover sounds slightly softer, because the sound library lightens quick repeats of the same cue.
- The BLOOM phone image is soft on sharp screens. Replace `public/projects/finance-app-phone.png` with a fresh capture.
- `/photos` sometimes logs a development hint about image priority. That page was not edited.
- Not checked: Safari, Firefox, a real phone, a screen reader, or how the sounds are heard.
