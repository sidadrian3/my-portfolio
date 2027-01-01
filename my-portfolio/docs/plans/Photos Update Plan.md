# Photos Update Plan

## Design

**What.** Add four photos (SysDev group, thesis presentation, Orange & Bronze certificates and lunch) to `/photos`. In About's photo fan, the SysDev group and the certificates replace the two computer lab selfies, which stay on `/photos`.

**Why.** The owner wants these memories on the site.

**Assumptions.** The fan shows the first four entries of `photos`, so the swap is a change of order.

## Tasks

- [x] Add `photo14.jpg` to `photo17.jpg`, update `photos.ts` and `PRODUCT.md`; typecheck and build; check `/about` and `/photos`.
  - Commit: `feat(photos): add SysDev, thesis and internship photos`

## Outcome

**Pipeline outcome:** agentic
**Lane:** small-change (over the five-file limit only because of the image files)
**What was built:** Four new photos on `/photos`, and the SysDev group and certificates now show in About's photo fan.
**Decisions made:**
- The fan takes the first four entries of `photos`, so the swap is a change of order.
- The square crop of the SysDev photo was accepted, though it cuts off the people at both ends.
- Captions use `text-pretty`, so no word sits alone on a last line.

**Verification:** UI verified: `/about` and `/photos` at 320, 390 and 1440 (390 and 1440 in dark and light, 320 in light), every image loads, no sideways scroll or console errors. Typecheck and build pass. Escalations: none.
**Notes:** The thesis photo shows two teammates' names.
