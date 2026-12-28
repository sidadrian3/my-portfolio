# Home Signature Hero Plan

Spec: `docs/specs/Home Signature Hero Design Spec.md`

- [x] **Task 1: Assets.** `public/hero/sid-dark.webp`, `public/hero/sid-light.webp` and the pen line in `app/lib/signature.ts`.
- [x] **Task 2: Component.** `HeroSignature.tsx`, used by `Hero.tsx`. Styles and motion in `app/global.css`. The typing effect is retimed for the shorter "Hey, I'm".
- [x] **Task 3: Verify.** Typecheck, build, detector and browser checks.

## Outcome

- **Decisions:** photo at 1.2, slightly under the 1.3 mockup, as Sid asked. The first build left a large gap on the right of wide screens. Splitting the photo and name across the page was tried both ways round and undone. Sid then asked for the intro, buttons and links beside the photo and name, which fills the gap, and for the photo to be centred over the name. The images and line are made ahead of time, so the hero adds no client JavaScript.
- **Verification:** typecheck and build pass. Checked at 1440, 1000, 768, 660, 390 and 320px in dark, at 1000, 768 and 390px in light, and with reduced motion, print and no JavaScript: no sideways scroll and no console errors.
- **Detector:** no findings in the changed files. The page scan reports the existing "Skip to content" padding change, which was left alone.
- **Notes:** `public/portrait.jpg` is no longer used by the site. The code review skill was not run.
