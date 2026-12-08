Huge / Google Pay previously used flattened artwork after the layered CrowdComfort
scenes. It now separates distant city, station/bridge architecture and foreground
terrace into three aligned planes, reusing the existing independent movement,
fade intervals and dark veil for the final chapter connection.

The footer now has an opaque ink surface above decorative scenery. The final
image stays behind still-visible chapter content while the lower shade and footer
close the composition at the native page bottom. No extra animation distance,
chapter pins, professional copy changes, new sections or contact forms were added.

## Tracking

- Specification: `.scratch/layered-section-transitions/spec.md`
- Ticket: `.scratch/layered-section-transitions/issues/04-connect-huge-google-pay.md`
- Baseline: `0a9479638df274bd989c78a57f09ed32a8935b63` (PR #10 merge).
- Artwork prompts/provenance: `.scratch/layered-section-transitions/artwork-04.md`
- Verification/evidence: `.scratch/layered-section-transitions/verification-04.md`
- Review: `.scratch/layered-section-transitions/review-04.md`

## Validation

- TypeScript and production build passed. Served-build checks had no error or
  warning logs and no temporary QA instrumentation in the production document.
- Independent Standards and Spec reviews completed with zero findings.
- The full integrated journey was scrolled from Opening to native page bottom
  and back; the initial Opening and all chapter plane states were restored
  exactly. Every sampled enhanced state had only the existing Opening spacer.
- Browser checks covered scene overlap, reverse/repeated progression, all five
  destinations, direct loads, reload/history, keyboard Menu behavior, 320/390px
  mobile, short landscape, enlarged text, reduced motion, live preferences,
  resizing, failed artwork, and desktop/mobile footer reachability.
- Conservative text contrast bounds across all chapters and footer: 8.74:1
  desktop and 7.76:1 at tested narrower widths. New scene WebP artwork totals
  approximately 678 KB, approximately 358 KB above the prior flattened asset.

## Limits

One in-app browser was exercised. Other browsers, screen readers and physical-device
performance are unverified. Reduced motion was simulated at the public media-query
boundary; 200% text used root-font enlargement, not browser zoom. Artwork
reconstructs occluded details without claiming exact segmentation or actual
client deliverables. No automatic merge or deployment is included.
