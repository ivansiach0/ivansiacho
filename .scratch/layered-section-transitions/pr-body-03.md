CrowdComfort previously used a flattened operations illustration after the first
layered Professional chapter. It now uses separate distant-city, operations-building
and terrace planes, with the existing independently timed scroll movement,
fades and dark veil connecting both CrowdComfort periods.

The chapter content and disclosures now sit above a shared decorative stacking
level, allowing incoming scenery behind outgoing text. Professional text stays
in normal flow, without new pins or animation-only scroll distance. Approved
content, employer distinctions, navigation and static alternatives remain intact;
Huge / Google Pay keeps its existing artwork and motion.

## Tracking

- Specification: `.scratch/layered-section-transitions/spec.md`
- Ticket: `.scratch/layered-section-transitions/issues/03-connect-the-crowdcomfort-chapters.md`
- Baseline: `cb5c1d0561b2dafa12d15db7c1fd3fc27cbf5ae4` (PR #9 merge).
- Artwork prompts/provenance: `.scratch/layered-section-transitions/artwork-03.md`
- Verification/evidence: `.scratch/layered-section-transitions/verification-03.md`
- Review: `.scratch/layered-section-transitions/review-03.md`

## Validation

- TypeScript and production build passed. Served-build checks had no warning or
  error logs, and no temporary QA controls or scripts in the production document.
- Browser checks covered overlapping scenes, repeated/reverse progression,
  five destinations, direct loads, reload, Back/Forward, keyboard Menu dismissal,
  320/390px mobile, short landscape, enlarged text, reduced motion, live preference
  changes, resize cycles and individual/complete artwork failure.
- Conservative text contrast bounds across both chapters: 8.74:1 desktop and
  7.76:1 at the tested narrower widths. Scene layers total approximately 537 KB
  of WebP artwork, approximately 215 KB more than the prior flattened asset.
- Standards and Spec reviews completed independently with zero findings.

## Limits

One in-app browser was exercised. Other browsers, screen readers and physical-device
performance remain unverified. Reduced motion was simulated at the public media-query
boundary; 200% text used root-font enlargement, not browser zoom. Generated layers
reconstruct occluded details, not pixel-identical segmentation or client interfaces.
No automatic merge, deployment, or ticket 04 artwork is included.
