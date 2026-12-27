# Sentence Case and Honors Plan

Spec: `docs/specs/Sentence Case and Honors Design Spec.md`

Existing components and layout stay as they are; only text changes. Run `npm run typecheck` after each task.

- [x] **Task 1: Education.** `app/lib/content/experience.ts`: end year and honor. Remove the graduation-year gaps for Ateneo from `PRODUCT.md` and `docs/Setup and Follow-ups.md`. Commit: `feat(about): add graduation year and Magna Cum Laude`
- [x] **Task 2: Sentence case.** Commit: `feat(content): use sentence case across the site`
  - Content: `app/config.ts`, and `experience.ts`, `projects.ts`, `hobbies.ts`, `contacts.ts` in `app/lib/content/`. `ProjectStatus` and the "on hold" type stay lowercase as values unless they are rendered directly.
  - Pages: home, about, photos, contact, 404, error, share image.
  - Shared components: nav, hero, say hi, email buttons, photo fan, project card and meta.
  - Shipping board: `shippingText.ts`, `flipBoard.ts` month labels, panel, hint, legend, fallback. The dot words are already uppercase.
  - Music card: `feeds.ts`, `useOnRepeat.ts`, retry and status messages. `timeAgo` and `formatWait` stay lowercase, because they sit mid-sentence.
  - `PRODUCT.md`: replace "lowercase" in the voice line with "sentence case".
- [x] **Task 3: Verify.** Build, then every route at 320, 390 and 1440px in dark and light: no sideways scroll, no console errors, and no visible text node starting with a lowercase letter apart from the exceptions in the spec. Run the Impeccable detector and the two-axis review.

## Outcome

**Pipeline outcome:** agentic
**Lane:** full
**What was built:** Sentence case across the site, and Ateneo de Davao University now shows 2022–2026 with "Graduated Magna Cum Laude."
**Decisions made:**
- Capitals are written into the copy, not applied by CSS, so "I" and names are right.
- `timeAgo`, `formatWait` and the screen reader " for <project>" stay lowercase because they sit mid-sentence.
**Verification:** UI verified: `/`, `/about`, `/photos`, `/contact`, 404 × 320, 390, 1440px × dark and light on a production build, no sideways scroll; the only console error is the 404 page's own status. Screenshots read for home and contact at 320px, about at 320 and 1440px. Typecheck and build pass. Two-axis review: no findings to fix. Escalations: none
**Notes:**
- The detector reports two older findings: the share image uses Roboto, and the "Skip to content" link changes size on focus.
- Not checked: the share image as rendered, Safari, Firefox, a real phone or a screen reader.
- A scan of first letters missed a lowercase "i" inside a sentence, so check inside sentences too.
