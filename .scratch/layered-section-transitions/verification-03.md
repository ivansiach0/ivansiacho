# Ticket 03 — Verification

## Delivered behavior

CrowdComfort now uses distant city, operations-building and foreground-terrace
planes derived from its original conceptual illustration. It reuses the scoped
chapter motion hook, including its independent plane intervals, entry/exit fades,
dark veil, reverse progression, and reduced/static alternatives.

Chapter containers no longer isolate their text and artwork in separate chapter
stacking contexts. Instead, decorative scenes share a lower stacking level, while
each content/disclosure block occupies the reading level above all scene overlaps.
This allows the new fixed background to enter behind outgoing chapter text.
Text remains in normal flow; there is no new pinning, snapping or animation-only
chapter distance. The Opening retains its single existing pin when enhanced.

All approved professional copy, dates, employer relationships, technologies,
disclosures, order, contact URLs and five navigation destinations remain intact.
Huge / Google Pay retains its flattened artwork and existing motion. No new
visual treatment for ticket 04 has been started.

## Completed checks

- `npm run typecheck` and final `npm run build` passed. The actual served build
  was verified separately from development output, with no QA instrumentation
  in its document and no warning/error logs.
- At desktop 1440 × 1000, inspected the CrowdComfort reading state, entry,
  overlap with CrowdComfort via VanHack, and outgoing progression toward Huge.
  Both chapter texts stayed above the scenery and veils. All new planes had
  separate transforms and entry/exit opacity intervals through the existing hook.
- At overlap scroll 2255, the outgoing scene opacity was 1 and incoming scene
  opacity 0.5543. Returning to the same position after forward/reverse traversal
  reproduced scene and plane output; repeated rapid reversals did not accumulate
  state. The URL remained unchanged by manual scrolling.
- Menu selections reached all five headings with focus and header clearance.
  At CrowdComfort, its new scenery was visible; at Huge, both fixed scene
  opacities were zero and the unchanged Huge artwork remained visible.
- Separate full loads covered each known destination and an unknown fragment.
  Initial focus stayed unforced. Reload restored CrowdComfort. Back and Forward
  restored the matching heading and focused it after asynchronous settling.
  Modified-link event handling and native hrefs are unchanged; this ticket did
  not open new tabs with modified clicks.
- Opening Menu during overlap indicated CrowdComfort via VanHack even while the
  next scene was entering, confirming orientation follows readable section
  position. Shift+Tab wrapped to LinkedIn, the dialog remained modal, and root
  scrolling was locked. Escape restored Menu focus and scroll 2255 after unlock.
- Checked 320 × 740 and 390 × 844, short landscape 844 × 390, and desktop/mobile
  with 32px root text. No horizontal overflow or clipped content was observed.
  Mobile reduced transform distances. Short landscape and 200% root text used
  static normal-flow scenes, with all content and disclosures still reachable.
- Initial reduced motion and live preference changes removed both fixed scenes,
  plane transforms and animation-only pin space. All static plane opacities
  became 1. Changing back restored scoped enhancements without duplicates.
  The CrowdComfort heading stayed at top 120.99px before and after desktop
  preference changes, preserving its reading position.
- Responsive changes in the served build preserved visible focused content.
  Enhanced mode retained exactly one Opening spacer and static mode zero;
  chapter effects introduced no spacers. Existing React Strict Mode setup and
  cleanup were exercised; no separate forced-unmount harness was introduced.
- An ignored standalone QA page imported the actual app and simulated the public
  media query, root-font enlargement and deliberate missing image URLs. Each
  new layer was failed individually within CrowdComfort, then all artwork was
  failed together. Text/navigation stayed readable and usable without preloading
  gates. Expected missing-image 404s belonged to the fixture only.
- Conservative text contrast bounds used fully white artwork beneath the least
  authored horizontal shade opacity across rendered text ranges from both
  chapters. Additional vertical shade, veils and solid disclosure backing were
  ignored. The bounds were 8.74:1 desktop and 7.76:1 at narrower tested widths.
  Text is above both scenes, so their overlap does not dim the reading content.
- Production checks repeated the new scene load, overlap, rapid reversal, all
  five Menu selections, Huge and footer reachability, resize across static and
  enhanced modes, and mobile reload. The previous Opening/bridge/first-chapter
  destinations remained coherent. Header email and LinkedIn targets are unchanged;
  no messages were sent or external conversations initiated.

## Evidence

- [Production reading state](evidence/03/production-reading.jpg)
- [Production scene overlap](evidence/03/production-overlap.jpg)
- [Production mobile](evidence/03/production-mobile.jpg)
- [Unchanged Huge presentation](evidence/03/production-huge.jpg)
- [Footer](evidence/03/production-footer.jpg)
- [Reduced motion](evidence/03/reduced-motion.jpg)
- [Mobile enlarged text](evidence/03/mobile-text-200.jpg)
- [Artwork failure](evidence/03/artwork-failure.jpg)
- [Behavior observations](evidence/03/observations.json)
- [Production checks](evidence/03/production-checks.json)
- [Contrast report](evidence/03/contrast.json) and [geometry inputs](evidence/03/contrast-input.json)
- [Artwork provenance and prompts](artwork-03.md)

## Limits

One in-app browser was exercised. These checks are not cross-browser or screen
reader certification and do not measure physical mobile performance. Motion
preferences were simulated at the public `matchMedia` boundary; text enlargement
was a 32px root font, not browser page zoom. Conceptual images reconstruct details
rather than claim exact source segmentation or actual professional deliverables.
No unit tests of internal GSAP calls or new test seam were added, consistent with
the approved rendered-browser verification boundary.

## Review and publication

Independent Standards and Spec reviews completed with zero findings; see
[review-03.md](review-03.md). Draft PR publication is tracked separately on the
ticket. No automatic merge or deployment is included.

Publication update: [draft PR #10](https://github.com/ivansiach0/ivansiacho/pull/10)
is published and attached to the chat. It remains unmerged. Both temporary QA
servers were stopped; the user's port 5173 was not used.
