# Ticket 02 — Verification

## Scope and delivered behavior

The Opening now combines a reconstructed distant city, transparent rooftop
architecture, and the existing conceptual figure. GSAP gives the three planes
independent movement intervals and exit timing. The bounded Opening pause,
copy sequence, dark veil, Experience bridge, and ticket 01 handoff are retained.
No Professional chapter content, artwork, or chapter animation distance changed.

The owner-approved direction from ticket 01 was reused. The figure is unchanged;
two generated edits separate the rooftop from its environment. Full English
prompts, source information, metadata and asset sizes are documented in
[artwork-02.md](artwork-02.md).

## Checks completed

- TypeScript checking passed during implementation. The final production build
  passed after broadening the Opening's narrow-screen shade through 1100px.
- Inspected desktop at 1440 × 1000, mobile at 320 × 740 and 390 × 844, and short
  landscape at 844 × 390. None exhibited horizontal overflow. Normal mobile
  reduces scale/translation distances; short landscape uses static normal flow.
- Inspected start, progress at scroll 100/500/800, completed bridge at 1000,
  and incoming first-chapter scenery at 1400. At 100, city and rooftop move
  while the figure retains its initial transform. At 500 the figure opacity is
  0.6667 while rooftop remains fully visible; at 800 both nearer planes are out
  and bridge opacity is 0.3333. At 1000 the bridge is complete; at 1400 its text
  remains above the first chapter's incoming scenery.
- Reversing to scroll 500 reproduced the same plane transforms/opacities as the
  forward pass. Repeated rapid direction changes returned the same state. The
  production build independently repeated forward traversal and reversal.
- No image matte, duplicate railing/figure, exposed border or transparent gap
  was observed in inspected compositions. All three planes retain common canvas
  alignment, while transform overscan covers the moving rooftop and city.
- Skip from intermediate progress reached scroll 1000 and focused the completed
  bridge. Home restored the initial composition with all planes visible. Menu
  selections revealed all five destinations with heading focus below the header.
- Separate full loads covered all five fragments and unknown-fragment fallback;
  initial focus remained unforced. Reload restored the bridge. Back and Forward
  were observed after the corresponding heading focus settled. Ordinary scroll
  did not change the selected address. Modified-click handling and link targets
  are unchanged; no new-tab modified-click test was performed in this ticket.
- Menu opened at Opening midpoint: Shift+Tab wrapped to LinkedIn, the dialog was
  modal and scrolling locked. Escape dismissed it, restored Menu focus, released
  the lock and preserved scroll 500. Header email and LinkedIn destinations are
  unchanged; no messages or external conversations were initiated.
- A temporary ignored standalone QA page simulated the public reduced-motion
  media query, 32px root text, and deliberately missing artwork URLs. It imported
  the actual application without editing the production HTML or runtime modules.
- Initial reduced motion and live switching at midpoint restored all three plane
  opacities to 1 and transforms to none, with zero pin spacers. Switching back
  restored enhanced output and exactly one existing Opening spacer.
- Desktop and 320px mobile with 200% root text used static mode without overflow.
  Menu Home focused the visible heading and Skip focused the bridge. This was
  root-font enlargement rather than browser page zoom.
- Individually failed city, rooftop and figure requests, then failed all artwork.
  Text and navigation stayed readable without a loading gate. Computed output
  confirmed the intended missing URLs, rather than merely hiding an image.
- Conservative contrast bounds assume white artwork behind the least horizontal
  shade opacity under rendered text. The initial bound at 844px identified an
  insufficient margin for small muted text; extending the existing mobile shade
  through 1100px addressed it. Final minimum was 6.19:1 desktop and 5.03:1 at the
  three narrower tested widths, exceeding AA requirements for the tested text.
  Additional vertical shading and veils are omitted from this conservative bound.
- The final served build was checked for Opening/bridge/first-chapter continuity,
  reverse traversal, direct first-chapter selection, resize cycles, mobile Home,
  and reload. Focused content stayed visible across enhanced/static changes,
  with one spacer in enhanced mode and zero in static mode. Existing React
  Strict Mode setup/cleanup was exercised; no separate forced-unmount harness
  was added.
- Final production warning/error logs were empty. The production document loads
  only its compiled entry script and contains no QA controls. Its 844px shade
  was explicitly inspected after the final stylesheet change.

## Evidence

- [Production Opening](evidence/02/production-home.jpg)
- [Production mobile](evidence/02/production-mobile.jpg)
- [Production bridge](evidence/02/production-bridge.jpg)
- [Production chapter handoff](evidence/02/production-handoff.jpg)
- [Production short landscape](evidence/02/production-landscape.jpg)
- [Intermediate motion](evidence/02/desktop-middle.jpg)
- [Reduced motion](evidence/02/reduced-motion.jpg)
- [Mobile enlarged text](evidence/02/mobile-text-200.jpg)
- [Artwork failure](evidence/02/artwork-failure.jpg)
- [Browser observations](evidence/02/observations.json)
- [Production checks](evidence/02/production-checks.json)
- [Contrast report](evidence/02/contrast.json) and [geometry inputs](evidence/02/contrast-input.json)

## Limits

One in-app browser was exercised. These results do not certify other browsers,
screen readers, physical-device performance, or browser page zoom. Reduced motion
was simulated at the public media-query boundary. Transitional text fades retain
the previously approved Opening behavior and were visually inspected rather than
treated as fully readable steady states in the contrast bound. Generation creates
reconstructed details, not pixel-identical segmentation or actual client imagery.

## Review and publication

Independent Standards and Spec reviews returned zero findings; see
[review-02.md](review-02.md). Draft PR publication is tracked separately on the
ticket. No automatic merge or deployment is part of this work.

Publication update: [draft PR #9](https://github.com/ivansiach0/ivansiacho/pull/9)
is published and attached to the chat. It remains unmerged. Both temporary QA
servers were stopped; the user's development server on 5173 was not used.
