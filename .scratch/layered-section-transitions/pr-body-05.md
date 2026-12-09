## Problem and result

Chrome on a Retina MacBook Pro can show horizontal scene/shade repaint cuts,
missing disclosure glyphs, and blank header content while scrolling through the
Professional chapters. The user reported desktop resolution 1728 × 1117.
The inspected browser content sizes were 1728 × 851 and later 1728 × 907 at DPR 2.

Keep the decorative transforms consistently in 2D instead of allowing GSAP to
switch to automatic `translate3d` promotion during scrubbing. Reviewed local
Chrome captures retain the header, disclosure text and continuous shading.

## Changes

- Set `force3D: false` on the Opening's three decorative planes inside its context.
- Apply the same scoped setting to chapter depth planes and flattened fallback.
- Retain timing, parallax values, native scrolling, shading, static guards and cleanup.
- Add the corrective ticket, browser evidence and verification limits.

## Tracking

- Spec: `.scratch/layered-section-transitions/spec.md`
- Ticket: `.scratch/layered-section-transitions/issues/05-chrome-compositing.md`
- Review baseline: `fe95d3a1ad3557fc4d71920bda351fae69428ebc`
- Verification: `.scratch/layered-section-transitions/verification-05.md`
- Review: `.scratch/layered-section-transitions/review-05.md`
- Evidence: `.scratch/layered-section-transitions/evidence/05/`

## Validation

- Production build and TypeScript check passed; `git diff --check` passed.
- Actual Chrome at native DPR 2, 1728 × 907: seven half-page steps down through
  the Opening and chapters to the Huge entry, then seven back to the Opening.
  All 14 sampled states use 2D decorative transforms without horizontal overflow.
- Additional 1728 × 851 traversal, footer/reverse checks, Menu → Huge at
  1728 × 1117, responsive resize to 390 × 844 and Menu → Home passed.
  Viewport overrides use DPR 1; native Retina testing used DPR 2.
- No local console errors or warnings recorded.

## Limits

This is a targeted rendering mitigation, not a GPU diagnosis or performance
benchmark. The user's exact horizontal corruption is intermittent; header paint
was missing in the initial published capture, and reviewed local captures are
intact after the fix. Confirm the published journey after merge. No hosted
verification, new cross-browser/static-mode regression run, or automatic merge.
Static guards and cleanup are unchanged by source inspection.

GSAP's documented override:
https://gsap.com/docs/v3/GSAP/CorePlugins/CSS/

Independent review: Standards 0 findings; Spec 0 findings.
