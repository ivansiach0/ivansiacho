The Opening previously animated the city and its rooftop as one flattened plane.
It now separates distant city, rooftop architecture and the existing conceptual
figure, with independent movement intervals and staggered exits into the
Experience bridge. The original bounded pause, copy sequence, skip action and
first-chapter connection remain in place.

The existing portrait is reused unchanged. Two locally served WebP plates
reconstruct the city behind the rooftop and isolate the rooftop on transparency.
Mobile motion is shorter; reduced motion and unsuitable layouts retain static
normal-flow output. The narrow-screen shade now extends through 1100px to keep
small muted text above the conservative contrast threshold.

## Tracking

- Specification: `.scratch/layered-section-transitions/spec.md`
- Ticket: `.scratch/layered-section-transitions/issues/02-connect-opening-and-experience-bridge.md`
- Review baseline: `c6fb253dd7fe363bca3d4479b6027d654875f440` (PR #8 merge).
- Artwork prompts/provenance: `.scratch/layered-section-transitions/artwork-02.md`
- Verification: `.scratch/layered-section-transitions/verification-02.md`
- Review: `.scratch/layered-section-transitions/review-02.md`

## Validation

- TypeScript and production build passed; final served-build checks passed with
  no error/warning logs or temporary QA instrumentation.
- Independent Standards and Spec reviews completed with zero findings.
- Browser checks covered forward/reverse and repeated progression, layer timing,
  bridge and chapter handoff, five destinations, direct loads, reload, history,
  keyboard Menu dismissal, skip, responsive layouts, text enlargement, reduced
  motion, preference changes and individual/complete artwork failure.
- Conservative contrast bounds: 6.19:1 desktop and 5.03:1 at the tested narrower
  widths. Opening artwork totals approximately 333 KB, about 91 KB more than the
  previous two-plane set. No chapter artwork or animation-only distance changed.

## Limits

Checks used one in-app browser. Other browsers, screen readers and physical-device
performance remain unverified. Reduced motion was simulated at the public media
query boundary; 200% text used root-font enlargement, not browser page zoom.
Generated plates reconstruct detail rather than promise pixel-identical
segmentation. No automatic merge or deployment is included.
