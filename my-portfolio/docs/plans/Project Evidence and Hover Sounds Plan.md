# Project Evidence and Hover Sounds Implementation Plan

**Goal:** Ship the design in `docs/specs/Project Evidence and Hover Sounds Design Spec.md`.

- [ ] **Hover sounds.** `playHover` in `lib/sound.ts`, a page-wide `HoverSounds` listener beside `PressSounds`, `data-hover-sound` on topics, photos and timeline rows, and a call from `ShippingPanel` when the pointed-at day changes.
- [ ] **Project evidence.** Phone image through `getImageProps` and `<picture>`, `BillingDiagram`, one visible detail line, and the sign-in label.
- [ ] **Intro and Experience.** Full name in `Hero`, home order in `experience.ts`.
- [ ] **On repeat.** Whole-card failure when nothing can be shown, in `useOnRepeat`.
- [ ] **Contact.** Gmail link in `ComposeCard`.
- [ ] **Verify.** Typecheck, build in a temporary copy, every page at 320, 390 and 1440px in both themes, sound checks, detector, two-axis review.
