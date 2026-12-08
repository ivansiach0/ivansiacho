The first Professional chapter previously used one flattened illustration and
an isolated background zoom. Selected experience now transitions into
CrowdComfort via VanHack through three owner-reviewed artwork planes, with
independent movement ranges, staggered fades, continuous zoom, and a dark veil.
Professional text remains in normal flow, and the Opening retains its bounded
pause and direct Skip animation action.

The change keeps navigation, section URLs, history, focus, contacts and static
fallbacks usable. It also anchors an already visible chapter when Opening pin
space changes. Other chapter scenes keep their existing artwork and motion.

## Tracking

- Specification: `.scratch/layered-section-transitions/spec.md`
- Ticket: `.scratch/layered-section-transitions/issues/01-layer-crowdcomfort-via-vanhack.md`
- Review baseline: `0074f23ba10f02efb1134b6f73af1b4139ba98ef`
- Verification and screenshots: `.scratch/layered-section-transitions/verification-01.md`
- Artwork prompts and provenance: `.scratch/layered-section-transitions/artwork-01.md`
- Review: `.scratch/layered-section-transitions/review-01.md`

## Validation

- TypeScript and production build passed; served-build smoke checks passed.
- Browser checks covered desktop, 320/390px mobile, short landscape, 200% root
  text, reduced motion, live preference changes, resize cycles, failed artwork,
  repeated/reverse scrolling, Menu/keyboard focus, direct loads, reloads and
  Back/Forward. The production build had no warning or error logs.
- Conservative text contrast bound: 4.88:1 desktop and 7.76:1 at tested narrower
  widths. The new three-plane set totals approximately 554 KB of WebP artwork.
- Standards and Spec reviews are complete: zero unresolved findings. A Spec P2
  about synchronized timing was fixed with separate movement/fade ranges and
  rechecked against rendered forward/reverse states and static cleanup.

## Limits

One in-app browser was exercised; physical-device performance, other browsers
and screen readers are unverified. Reduced motion was simulated through the
public media-query boundary; 200% text was root-size enlargement, not browser
page zoom. Temporary QA instrumentation is absent from the production build.
The reconstructed artwork is conceptual, not actual client imagery or
pixel-identical segmentation. No deployment or automatic merge is included.
