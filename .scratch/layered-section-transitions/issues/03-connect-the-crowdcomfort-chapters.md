# 03: Connect the CrowdComfort chapters

**Specification:** [Layered Section Transitions](../spec.md)

**What to build:** A three-plane CrowdComfort scene and complete connection from
CrowdComfort via VanHack to the earlier CrowdComfort period, preserving the
distinction between the two professional relationships and their readable text.

**Blocked by:** 01 — Layer CrowdComfort via VanHack (reviewed visual direction and outgoing layered scene).

**Status:** done

**Branch:** feat/layered-section-transitions-03-crowdcomfort-chapters

**Review baseline:** cb5c1d0561b2dafa12d15db7c1fd3fc27cbf5ae4 (PR #9 merge).

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/10 (merged into main).

## Acceptance criteria

- [x] Begin after ticket 01 is complete and integrated, branching from the current main and preserving any other integrated ticket work.
- [x] Deliver aligned distant-background, intermediate-architecture, and foreground artwork for CrowdComfort using the approved visual direction. Reuse existing artwork where practical, reconstruct occluded regions, and document any generation prompts and provenance.
- [x] Keep the two CrowdComfort periods distinct and preserve all approved roles, dates, contributions, technologies, conceptual-art disclosures, and chapter order.
- [x] Connect the outgoing CrowdComfort via VanHack scene to the incoming CrowdComfort scene through overlapping backgrounds, independently timed layer movement/zoom, and a dark veil behind content.
- [x] Text remains readable in normal flow without chapter pinning, mandatory pauses, snapping, or added animation-only scroll distance. The unmodified Huge / Google Pay chapter remains reachable and usable.
- [x] Forward/reverse and repeated traversal, including rapid direction changes, produces coherent states without accumulating visual artifacts. Intermediate compositions expose no gaps, edges, mattes, or duplicate subjects.
- [x] Desktop, 320 CSS-pixel width, typical mobile, short landscape, and 200% enlarged text preserve text contrast, content reachability, controls, and overflow behavior; narrow screens use reduced motion distances.
- [x] Reduced-motion and geometry-based static presentation remain complete and in reading order without decorative transitions or extra scroll space. Resize and live preference changes preserve usable focus and reading position.
- [x] All five Menu destinations, direct section loads, reloads, Back/Forward, modified links, unknown fragments, heading focus, and visible destination artwork work correctly. Current-section indication follows readable content rather than overlapping backgrounds; manual scrolling leaves history unchanged.
- [x] Menu dismissal during the connection preserves scroll lock release, reading position, and focus restoration. Skip animation and both contact actions remain usable.
- [x] Individual layer failures and complete artwork failure retain readable content and navigation. Resizing/remounting leaves no duplicate animation artifacts, stale styles, or application errors.
- [x] Record behavior-based browser evidence and verification limits. TypeScript, production build, and served-build smoke checks pass, with prior integrated connections rechecked.
- [x] Record the ticket branch and fixed baseline before implementation, resolve Standards and Spec findings, and publish one draft PR with its URL recorded. Do not merge automatically.

## Comments

- Ticket 02 is not a technical blocker: this increment needs the approved first
  layered chapter, not the Opening's additional layer. Work remains sequential,
  using the current integrated main before each implementation starts.
- Fetched origin/main and verified PR #9 integrated before fast-forwarding main
  and creating this branch. Ticket 01 and ticket 02 behavior will be preserved.

- Local implementation and browser checks complete; see [verification](../verification-03.md).
  Independent review and draft PR publication are pending.

- Completion update: [review-03.md](../review-03.md) records zero findings on
  both Standards and Spec. Published draft PR #10 and attached it to the chat.
  Local acceptance is complete; remote integration remains pending. Temporary
  QA servers were stopped without using the user's development port 5173.

- Integration update: verified merge 0a94796 and ticket 03's final commit on
  remote main before beginning ticket 04. The agent did not merge the PR.
