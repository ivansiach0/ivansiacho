# Ticket 01 — Verification

## Scope and outcome

Verified the first layered CrowdComfort via VanHack chapter and its connection
from the Experience bridge. The original Opening retains its pause and skip
behavior; other Professional chapters retain their existing flattened artwork.
No other scene artwork was generated. The owner approved the three new planes
and static composite before runtime integration.

## Implementation behavior

- The first chapter optionally receives three aligned locally served planes.
  Its existing artwork container becomes fixed decorative scenery only when the
  chapter enhancement is suitable. Chapter text remains in normal flow, without
  new pinning, mandatory pauses, snapping, or animation-only chapter distance.
- Native scroll progress controls independently scaled/transformed planes,
  scene entry/exit fades, and a dark veil. Static mode retains the same layer
  composition without transforms, a fixed background, or animated fades.
- Opening/bridge stacking keeps bridge text above the incoming scenery. The
  opaque Opening plate fades away at the end of its existing progression so
  the next scenery can appear behind the bridge while it scrolls away.
- Opening rebuilds anchor a visible chapter while upstream pin space changes.
  Changing enhanced to reduced motion and back retained the first chapter
  heading at 120.99 CSS pixels in the desktop check.

## Completed checks

- `npm run typecheck` passed during implementation. `npm run build` passed after
  temporary QA instrumentation was removed, including its TypeScript check.
- Inspected desktop at 1440 × 1000, narrow mobile at 320 × 740 and 390 × 844,
  short landscape at 844 × 390, and desktop/mobile with 32px root text (200%).
  All retained content reachability and no horizontal overflow. Short landscape
  and enlarged text used static chapter artwork; normal mobile used reduced
  transform distances.
- Inspected entry, intermediate bridge/chapter overlap, reading state and exit.
  No visible matte, duplicate subject, or uncovered image edge was observed.
  Computed output confirms the three planes have different transforms.
- Forward/reverse samples at scroll 1400 returned identical plane transforms
  and scene opacity. Repeated/rapid reversals on the production build retained
  coherent states. Chapter text scrolled independently of the fixed artwork.
- Menu selection reached all five destinations with their heading focused below
  the header. Same-document fragment changes and separate full page loads were
  checked, including Home and unknown-fragment fallback. Fresh full loads did
  not force heading focus. Reload restored the first chapter and correct artwork.
- Back and Forward reached the matching headings after asynchronous restoration
  settled. Early pre-settle observations are retained in the raw evidence and
  explicitly superseded by the `history-*-settled` checks.
- Menu opened during overlap and indicated Selected experience while the first
  artwork was already visible, confirming orientation follows readable content.
  Shift+Tab wrapped to LinkedIn, Escape dismissed the modal, focus returned to
  Menu, scrolling unlocked, and the reading position remained 2055.
- Skip animation reached and focused the readable Experience bridge. The approved
  email and LinkedIn URLs remain present; neither action was used to send a
  message or initiate an external conversation. Ordinary scrolling left the
  current address unchanged.
- Live reduced-motion switching removed transforms, fixed scenery and pin space;
  restoring motion reinstated enhancement without duplicate spacers. Production
  resize cycles across desktop/mobile/static layouts kept the focused heading
  visible and yielded exactly one existing Opening spacer in enhanced mode,
  zero in static mode. Repeated reloads remained stable under the existing
  React Strict Mode setup; no separate forced-unmount harness was introduced.
- Individually requested missing URLs for distant, architecture and foreground
  layers, then missing URLs for all artwork together. Text, headings and controls
  remained readable without an image-loading gate. Expected image 404s belonged
  to this temporary failure fixture, not the final production build.
- The conservative contrast calculation uses fully white artwork beneath the
  least horizontal shade opacity across rendered text ranges, ignoring additional
  darkening from vertical shade and veils. Minimum bounds were 4.88:1 at 1440px
  and 7.76:1 at the three narrower widths. See the recorded inputs and report.
- Smoke-tested the served production build: first chapter load, overlap, menu
  selection, rapid reversals, viewport changes and repeated reloads. It had no
  error/warning logs, no temporary QA controls, and only the production entry
  script. Artwork requests succeeded. No new chapter spacers were introduced.

## Evidence

- [Artwork layers and composite](evidence/01/layer-study.jpg)
- [Production desktop](evidence/01/production-desktop.jpg)
- [Production overlap](evidence/01/production-overlap.jpg)
- [Production mobile](evidence/01/production-mobile.jpg)
- [Reduced motion](evidence/01/reduced-motion.jpg)
- [Mobile 200% text](evidence/01/mobile-text-200.jpg)
- [Artwork failure](evidence/01/artwork-failure.jpg)
- [Behavior observations](evidence/01/observations.json)
- [Production checks](evidence/01/production-checks.json)
- [Contrast report](evidence/01/contrast.json)
- [Contrast inputs](evidence/01/contrast-input.json)

## Limits

- One Codex in-app browser was exercised; this is not cross-browser or screen
  reader certification, nor a physical mobile-device performance measurement.
- Reduced motion was simulated at the public `matchMedia` boundary using an
  ignored temporary fixture. Text enlargement changed the root size to 32px;
  it was not browser page zoom. Controls for those checks were removed from
  the HTML before the final production build.
- No automatic tests of GSAP internals, markup snapshots, or new test seams were
  added, consistent with the approved rendered-browser verification boundary.
- Static source images were reviewed before integration; animation coverage and
  contrast were checked separately. Generation involves reconstructed details,
  not pixel-identical segmentation or a claim of actual client imagery.

## Review and publication

- Standards initial review: zero findings. Spec initial review: one P2 for
  synchronized layer timing despite different movement amplitudes.
- Added staggered architecture and foreground movement ranges and independent
  entrance/exit fades while the distant plate remains continuous behind them.
  Rebuilt successfully and repeated targeted production checks.
- At scroll 1200 the architecture opacity was 0.375 and foreground 0; at 1400
  they were 1 and 0.5; at reading state 2000 both were 1. At exit sample 2600
  architecture remained 1 while foreground was 0.6667. Reversing to 1400
  reproduced the exact same transforms and opacities as the forward sample.
- Static cleanup reset all plane opacity values to 1 and all transforms to none.
  Mobile Menu selection still revealed the focused first chapter with complete
  scenery. Final production warning/error logs remained empty. See
  [staggered timing checks](evidence/01/staggered-timing.json).
- Updated the three production screenshots after the timing fix. Replaced an
  initial mobile screenshot affected by a browser viewport repaint race with
  a separately captured and visually verified 390 × 844 image.
- Targeted Spec re-review confirmed the P2 resolved. Standards follow-up also
  returned zero findings. See [review-01.md](review-01.md). Draft PR publication
  remains separate; integration and deployment are not part of verification.
- Publication update: [draft PR #8](https://github.com/ivansiach0/ivansiacho/pull/8)
  is published and attached to the chat. It remains unmerged. Both temporary QA
  servers were stopped; the user's development port was not used.
