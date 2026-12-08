# 01: Layer CrowdComfort via VanHack

**Specification:** [Layered Section Transitions](../spec.md)

**What to build:** A complete first layered Professional chapter, connecting
Selected experience to CrowdComfort via VanHack through independently moving
nighttime scenery and a dark transition veil, while its professional content
remains readable in normal flow. Establish the visual direction through owner
review of the three layers and their composite before extending the treatment.

**Blocked by:** None (can start immediately).

**Status:** done

**Branch:** feat/layered-section-transitions-01-crowdcomfort-via-vanhack

**Review baseline:** 0074f23ba10f02efb1134b6f73af1b4139ba98ef

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/8 (merged into main).

## Acceptance criteria

- [x] Inspect existing artwork and reuse it where practical. Produce aligned distant-background, intermediate-architecture, and foreground layers; reconstruct occluded regions and preserve transparency where needed.
- [x] Present all three layers and their composite to the owner. Record their review before generating or applying this treatment to other scenes.
- [x] Retain the nighttime navy/teal identity, restrained amber lighting, conceptual-art disclosure, and approved CrowdComfort via VanHack content without adding unsupported claims.
- [x] Deliver the Selected experience-to-chapter connection with overlapping decorative scenery, independently timed layer movement and zoom, and a dark veil behind text and controls.
- [x] Professional chapter content scrolls in normal flow without new chapter pinning, mandatory pauses, snapping, or animation-only scroll distance. The existing Opening pause and Skip animation remain functional.
- [x] Forward, reverse, repeated, and rapid direction changes produce coherent entry, intermediate, reading, and exit states without exposed image edges, gaps, mattes, or duplicate subjects.
- [x] Narrow mobile layouts use reduced movement. Desktop, 320 CSS-pixel width, typical mobile, short landscape, and 200% enlarged text retain readable content, reachable controls, and no horizontal overflow.
- [x] Reduced motion provides static normal-flow content without decorative transitions or animation-only space. Resizing and live motion-preference changes leave visible content and focus usable.
- [x] All five existing destinations retain their fragments, correct artwork, visible headings, and existing focus behavior through Menu selection, direct load, reload, and Back/Forward. Unknown fragments, modified links, current-section indication, and ordinary-scroll history behavior remain correct.
- [x] Menu opening and dismissal during the new transition preserve focus, scroll locking, and reading position. Skip animation and both contact actions remain usable.
- [x] Failure of each new layer individually and all artwork together leaves readable content and usable navigation; there is no image-preloading gate.
- [x] Scoped teardown and repeated resizing/remounting leave no duplicate animation artifacts, stale styles, or application errors. Unmodified chapters remain usable.
- [x] Document English generation prompts/provenance and browser evidence at the approved behavior boundary, including contrast checks and verification limits. TypeScript, production build, and served-build smoke checks pass.
- [x] Record a branch from the current integrated main and a fixed review baseline before implementation. Resolve Standards and Spec findings, publish one draft PR, and record its URL without merging automatically.

## Comments

- Approved as the initial complete vertical slice. The visual review checkpoint
  belongs inside this ticket; it is not a separate artwork-only ticket.
- Later chapter connections and the Opening's third layer belong to subsequent
  tickets. Keep their current presentation usable in this increment.
- Implementation started from main after fetching origin and confirming both
  reference the recorded baseline. Scope documents were preserved on the new
  ticket branch. Artwork review is pending; no other scene will be generated
  or updated before that checkpoint.
- Generated and locally saved the first scene's three aligned WebP layers;
  verified transparency and the static browser composite. See
  [artwork provenance and prompts](../artwork-01.md) and the
  [visual review](../evidence/01/layer-study.jpg). The owner approved this
  composition in chat before runtime integration.
- Runtime motion implementation, browser acceptance checks, code review, and PR
  publication remain outstanding. The original page behavior is unchanged.

- Runtime implementation and approved browser checks are complete; see
  [verification-01.md](../verification-01.md). Standards/Spec review and draft
  PR publication remain pending.

- Completion update: [review-01.md](../review-01.md) records zero Standards
  findings and one Spec P2 resolved and independently rechecked. Published
  draft PR #8 and attached it to this chat. The ticket is locally complete;
  remote integration remains pending. Other tickets have not been started.

- Integration update: remote main contains merge c6fb253 and ticket 01's final
  commit. Verified before beginning ticket 02; no merge was performed by the agent.
