# 05 — Stabilize decorative transitions in Chrome on Retina displays

**Status:** done
**Blocked by:** 04 — Huge / Google Pay scene (done, merged)
**Specification:** [Layered section transitions](../spec.md)
**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/14 (draft, open)
**Branch:** fix/layered-section-transitions-05-chrome-compositing
**Review baseline:** fe95d3a1ad3557fc4d71920bda351fae69428ebc

## Problem and scope
The user reported horizontal repaint cuts, an empty disclosure rectangle, and
missing header content during chapter transitions in Chrome on a 16-inch MacBook
Pro, desktop resolution 1728 × 1117. Chrome's inspected content viewport was
1728 × 851 at DPR 2. The page still reports visible header/disclosure elements.
Active decorative transforms contain GSAP's automatic `translate3d` promotion.
Investigate this rendering discrepancy and keep the existing motion and content.

## Acceptance criteria
- [x] Opening and chapter artwork use consistent 2D transforms during scrub.
- [x] Verify header, chapter text/disclosures and scene shading while scrolling
  forward/backward through the transitions in Chrome at the reported width/DPR.
- [x] Check the requested full viewport and a smaller responsive viewport.
- [x] Preserve reduced-motion/static presentation, navigation, and cleanup.
- [x] Build passes; both review axes complete; separate draft PR documents limits.

## Testing boundary
Use rendered Chrome checks and a local production build; capture evidence and
computed states. Do not infer complete compositor/GPU correctness from DOM alone.
No new features, artwork, changed transition timing, or browser/OS setting changes.

Verification: [Chrome Retina checks](../verification-05.md). Static guard and
cleanup preservation checked by source inspection; no new static-mode browser run.

Local implementation and review complete. PR publication is complete; integration
and confirmation of the published Chrome journey remain pending.
