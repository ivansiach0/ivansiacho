# Layered Section Transitions — Scope Discussion

## Approved decisions

- Cover the complete existing journey: Opening, Experience bridge, and all three
  Professional chapters, including the connections between sections.
- Preserve the established nighttime city identity. Compose each scene from a
  distant background, intermediate architecture, and a foreground, with
  independent movement and scale.
- Reuse existing artwork where practical. Generate clean reconstructed plates or
  transparent elements when separation would expose missing image regions.
- Use pronounced cinematic, scroll-linked transitions with stable professional
  reading content, dark veils between scenes, and reversible progression.
- Reduce decorative movement on mobile. Use static scenes for visitors who
  prefer reduced motion.
- Animated text gradients remain undecided and are not part of the approved
  transition scope.

## Reference analysis

Reference: Kevin Powell, “Recreating GTA6's awesome scroll effect”:
https://www.youtube.com/watch?v=Fi1MvM7whzg

The description and transcript were inspected. The tutorial combines overlapping
scenes, independently timed entry and exit fades, a continuous subtle zoom,
a dark scene-switch veil, and offset layer exits. Its implementation uses CSS
scroll-driven timelines; this portfolio will retain its approved GSAP stack.
This is a direction reference, not a claim that the complete video was watched.

The existing Opening already has separate city and conceptual figure assets.
Each Professional chapter currently has one flattened artwork layer, a shade,
and a background zoom/fade. Navigation already provides direct destinations,
history, heading focus, and an independently measured current-section indicator.

## Additional approved decisions

- Keep Professional chapter text in normal document flow. Overlap decorative
  backgrounds during section changes, retain the Opening's existing pause, and
  introduce no mandatory pauses in individual chapters.
- Begin visual exploration with CrowdComfort via VanHack. Show its three layers
  and final composite for owner review before extending the treatment to the
  remaining scenes.
- Use rendered-browser behavior as the primary verification boundary, supported
  by TypeScript checking and a production build. Check forward/reverse traversal,
  readability and contrast, mobile layouts, enlarged text, reduced motion, and
  image failures. Recheck Menu, direct section addresses, and Back/Forward for
  visible destinations.

## Workflow checkpoint

All six scope recommendations have been approved. The owner confirmed the
consolidated scope summary and proposed specification/ticket prompts.

The specification is published in [spec.md](spec.md) with ready-for-agent status.
The owner approved the four proposed vertical slices and their dependencies.
Tickets are published individually with ready-for-agent status:

1. [Layer CrowdComfort via VanHack](issues/01-layer-crowdcomfort-via-vanhack.md): no blockers.
2. [Connect Opening and Experience bridge](issues/02-connect-opening-and-experience-bridge.md): blocked by 01.
3. [Connect the CrowdComfort chapters](issues/03-connect-the-crowdcomfort-chapters.md): blocked by 01.
4. [Connect Huge / Google Pay](issues/04-connect-huge-google-pay.md): blocked by 03.

The intended implementation order is 01, 02, 03, 04, one ticket at a time from
the current integrated main. Technical blockers are kept distinct from this
preferred execution order.

Ticket 01 is complete on its recorded branch and baseline. The owner approved
its generated layers and composite before runtime integration. The first chapter
and bridge connection have been implemented, verified and reviewed, with no
unresolved findings. PR #8 is merged into main (verified at c6fb253 before ticket 02):
https://github.com/ivansiach0/ivansiacho/pull/8

Ticket 02 completes the Opening city/rooftop/figure composition and bridge
connection on its recorded branch from c6fb253. Verification and both review
axes passed with zero findings. PR #9 is merged into main (verified at cb5c1d0 before ticket 03):
https://github.com/ivansiach0/ivansiacho/pull/9

Ticket 03 completes the layered CrowdComfort scene and chapter connection on
its recorded branch from cb5c1d0. Verification and independent Standards/Spec
reviews passed with zero findings. PR #10 is merged into main (verified at 0a94796 before ticket 04):
https://github.com/ivansiach0/ivansiacho/pull/10

Ticket 04 completes the final Huge / Google Pay layered scene and opaque footer
reading surface on its recorded branch from 0a94796. Local checks cover the
complete journey in both directions. Independent Standards and Spec reviews
returned zero findings. Draft PR #11 is published but not merged:
https://github.com/ivansiach0/ivansiacho/pull/11

All four approved feature tickets are locally complete and reviewed. Tickets
01–03 are integrated; ticket 04 awaits remote integration. Parent specification
status remains independent from ticket completion. No new feature was started.
