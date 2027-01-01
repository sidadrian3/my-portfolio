# Photos Update Plan

## Design

**What.** Add four photos (SysDev group, thesis presentation, Orange & Bronze certificates and lunch) to `/photos`. In About's photo fan, the SysDev group and the certificates replace the two computer lab selfies, which stay on `/photos`.

**Why.** The owner wants these memories on the site.

**Assumptions.** The fan shows the first four entries of `photos`, so the swap is a change of order.

## Tasks

- [ ] Add `photo14.jpg` to `photo17.jpg`, update `photos.ts` and `PRODUCT.md`; typecheck and build; check `/about` and `/photos`.
  - Commit: `feat(photos): add SysDev, thesis and internship photos`
