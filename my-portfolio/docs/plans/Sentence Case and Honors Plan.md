# Sentence Case and Honors Plan

Spec: `docs/specs/Sentence Case and Honors Design Spec.md`

Existing components and layout stay as they are; only text changes. Run `npm run typecheck` after each task.

- [ ] **Task 1: Education.** `app/lib/content/experience.ts`: end year and honor. Remove the graduation-year gaps for Ateneo from `PRODUCT.md` and `docs/Setup and Follow-ups.md`. Commit: `feat(about): add graduation year and Magna Cum Laude`
- [ ] **Task 2: Sentence case.** Commit: `feat(content): use sentence case across the site`
  - Content: `app/config.ts`, and `experience.ts`, `projects.ts`, `hobbies.ts`, `contacts.ts` in `app/lib/content/`. `ProjectStatus` and the "on hold" type stay lowercase as values unless they are rendered directly.
  - Pages: home, about, photos, contact, 404, error, share image.
  - Shared components: nav, hero, say hi, email buttons, photo fan, project card and meta.
  - Shipping board: `shippingText.ts`, `flipBoard.ts` month labels, panel, hint, legend, fallback. The dot words are already uppercase.
  - Music card: `feeds.ts`, `useOnRepeat.ts`, retry and status messages. `timeAgo` and `formatWait` stay lowercase, because they sit mid-sentence.
  - `PRODUCT.md`: replace "lowercase" in the voice line with "sentence case".
- [ ] **Task 3: Verify.** Build, then every route at 320, 390 and 1440px in dark and light: no sideways scroll, no console errors, and no visible text node starting with a lowercase letter apart from the exceptions in the spec. Run the Impeccable detector and the two-axis review.
