# Ticket 04 — Verification

## Delivered behavior

Huge / Google Pay now uses aligned distant-city, station/bridge and foreground
terrace planes through the existing scoped chapter animation. Its entry overlaps
CrowdComfort with independent movement intervals, staggered fades, continuous zoom
and a dark veil. Professional text stays in normal flow above all scenery.

The footer now has an opaque ink surface at the reading stacking level. This
closes the composition at the native page bottom without the last fixed artwork
covering footer text. While the last chapter is still visible, its artwork remains
behind that content; the existing lower shade and opaque footer provide the end
of the composition. No extra scroll distance is added to force a whole-viewport
fade after the last paragraph. There are no new pins, pauses, sections or forms.

All approved professional copy, employer relationships, dates, technologies,
disclosures, order, section fragments and contacts remain unchanged. Earlier
tickets were integrated before this branch started, so the complete existing
journey was included in regression checks.

## Completed checks

- `npm run typecheck` and final `npm run build` passed. The actual served build
  was smoke-tested separately from development output.
- At 1440 × 1000, inspected the final chapter, its entry from CrowdComfort,
  intermediate layer states and the native page bottom. At overlap scroll 3255,
  the outgoing scene remains visible while the incoming scene is partially
  opaque; the nearer incoming planes have different transforms/fade timing.
- Reverse and rapid repeated direction changes reproduced the same scene/plane
  output at the same scroll position, with no accumulated state. Inspected
  compositions showed no exposed image edge, matte, gap or obvious duplicated
  near subject. Text stayed above the images and veils.
- At native desktop bottom, scroll 4068, the footer occupied approximately
  932–1000 CSS pixels with opaque ink and z-index 2. It remained readable above
  the still-visible final scene. At 320px and 390px widths and short landscape,
  the complete footer was reachable by normal scrolling; no animation-only
  space was introduced.
- Menu selections reached all five headings with focus and header clearance,
  revealing the appropriate scenery. Direct full page loads covered all known
  fragments and unknown-fragment fallback without forced initial focus. Reload
  restored Huge / Google Pay. Back/Forward restored and focused the matching
  headings after asynchronous restoration settled. Manual scroll left the URL
  unchanged. Modified-click handling and native hrefs are unchanged; no separate
  new-tab modified-click test was added.
- Menu opened during the CrowdComfort-to-Huge overlap and indicated CrowdComfort
  while the next artwork was already entering. Shift+Tab wrapped to LinkedIn,
  the dialog remained modal and underlying scrolling locked. Escape restored
  Menu focus and reading position after releasing the lock.
- Tested 320 × 740, 390 × 844, short landscape 844 × 390 and desktop/mobile with
  a 32px root font. No horizontal overflow or unreachable content was observed.
  Mobile movement is smaller; short landscape and enlarged text use static
  normal flow. The enlarged mobile footer remained completely reachable.
- Initial reduced motion and live preference changes removed all three fixed
  scenes, restored every plane's opacity to 1 and transform to none, and removed
  Opening pin space. Switching back restored one existing Opening spacer and
  scoped scene motion. Huge's desktop heading remained at top 120.99px before
  and after the preference changes.
- An ignored standalone fixture imported the actual app, simulating only the
  public media query, 32px root text, and deliberate missing image URLs. Each
  new layer failed individually within Huge, then all artwork failed together.
  Text, navigation and footer remained usable without preloading gates. Expected
  image 404s were confined to the fixture; production HTML was never instrumented.
- Conservative contrast bounds assume fully white artwork below the least
  horizontal shade across rendered text in all three Professional chapters,
  with footer text on solid ink. Additional vertical shading and veils were
  ignored. Minimum bounds: 8.74:1 desktop and 7.76:1 at narrower tested widths.
- In the final served build, scrolled the entire journey from Opening to native
  page bottom in nine half-viewport steps, then back in nine steps. The initial
  Opening state and every chapter scene/plane state matched the restored state
  exactly. Every sampled state had no horizontal overflow and exactly one
  Opening spacer. This checks the integrated journey in both directions rather
  than only exercising destination jumps.
- Production checks also repeated Skip, all five Menu destinations, final overlap,
  rapid reversal, resize across enhanced/static modes, mobile reload and footer
  reachability. Focused headings stayed visible. Existing React Strict Mode
  setup/cleanup was exercised; no separate forced-unmount harness was added.
- Final production warning/error logs were empty. The document loaded only its
  compiled entry script and had no temporary QA controls. Header email and
  LinkedIn destinations remain approved; no messages were sent or external
  conversations initiated.

## Evidence

- [Production final chapter](evidence/04/production-reading.jpg)
- [Production overlap](evidence/04/production-overlap.jpg)
- [Production footer](evidence/04/production-footer.jpg)
- [Production mobile](evidence/04/production-mobile.jpg)
- [Production mobile footer](evidence/04/production-mobile-footer.jpg)
- [Production Opening](evidence/04/production-opening.jpg)
- [Reduced motion](evidence/04/reduced-motion.jpg)
- [Mobile enlarged text](evidence/04/mobile-text-200.jpg)
- [Artwork failure](evidence/04/artwork-failure.jpg)
- [Behavior observations](evidence/04/observations.json)
- [Complete production journey](evidence/04/production-checks.json)
- [Contrast report](evidence/04/contrast.json) and [geometry inputs](evidence/04/contrast-input.json)
- [Artwork provenance and exact prompts](artwork-04.md)

## Limits

Checks used one in-app browser and do not certify other browsers, screen readers
or physical-device performance. Reduced motion was simulated at the public
`matchMedia` boundary; 200% text used root-font enlargement, not browser zoom.
Conceptual artwork reconstructs detail rather than claiming exact segmentation
or client deliverables. No internal-GSAP unit tests or new test seam were added,
consistent with the approved rendered-browser behavior boundary.

## Review and publication

Independent Standards and Spec reviews completed with zero findings; see
[review-04.md](review-04.md). Draft PR publication is tracked separately on the
ticket. No automatic merge or deployment is part of this work.

Publication update: [draft PR #11](https://github.com/ivansiach0/ivansiacho/pull/11)
is published and attached to the chat. It remains unmerged. Both temporary QA
servers were stopped; the user's port 5173 was not used.
