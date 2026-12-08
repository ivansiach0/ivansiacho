# 04: Connect Huge / Google Pay

**Specification:** [Layered Section Transitions](../spec.md)

**What to build:** A three-plane Huge / Google Pay scene and complete transition
from CrowdComfort into the final Professional chapter, preserving its readable
content and a coherent end of the existing journey into the footer.

**Blocked by:** 03 — Connect the CrowdComfort chapters (integrated outgoing CrowdComfort scene).

**Status:** done

**Branch:** feat/layered-section-transitions-04-huge-google-pay

**Review baseline:** 0a9479638df274bd989c78a57f09ed32a8935b63 (PR #10 merge).

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/11 (draft; not merged).

## Acceptance criteria

- [x] Begin after ticket 03 is complete and integrated, branching from the current main and preserving prior integrated work.
- [x] Deliver aligned distant-background, intermediate-architecture, and foreground artwork for Huge / Google Pay using the approved nighttime direction. Reuse existing artwork where practical, reconstruct missing regions, and document generation prompts and provenance.
- [x] Preserve approved Huge / Google Pay content, dates, technologies, chapter order, and conceptual-art disclosure without implying direct Google employment or actual client screenshots.
- [x] Connect CrowdComfort to Huge / Google Pay through overlapping backgrounds, independent layer movement/zoom and fade timing, and a dark veil behind readable content and controls.
- [x] The final chapter and footer remain reachable with a coherent decorative exit. Add no new section, contact form, chapter pinning, mandatory pause, or animation-only chapter distance; professional text remains in normal flow.
- [x] Forward/reverse and repeated traversal, including rapid direction changes, produces coherent states without accumulated effects, exposed image edges, gaps, mattes, or duplicate subjects.
- [x] Verify desktop, 320 CSS-pixel width, typical mobile, short landscape, and 200% enlarged text for contrast, content reachability, controls, and overflow. Reduce decorative motion on mobile.
- [x] Reduced motion and unsuitable geometry retain a complete static normal-flow presentation without decorative transitions or animation-only space. Resize and live preference changes preserve usable content and focus.
- [x] All five destinations retain their published fragments and correct artwork through Menu selection, direct loads, reloads, and Back/Forward. Preserve heading focus/visibility, modified links, unknown-fragment fallback, and current-section indication based on readable content. Manual scrolling leaves history unchanged.
- [x] Menu opening/dismissal during the transition preserves focus, reading position, and scroll locking. Skip animation and header contacts remain usable.
- [x] Individual layer failures and complete artwork failure retain readable content and usable navigation. Repeated resize/remounts leave no duplicate artifacts, stale styles, or application errors.
- [x] Record behavior-based browser evidence and limitations, including the complete currently integrated journey in both directions. TypeScript, production build, and served-build smoke checks pass. This regression check supplements each ticket's own verification.
- [x] Record the ticket branch and fixed baseline before implementation, resolve Standards and Spec findings, and publish one draft PR with its URL recorded. Do not merge or deploy automatically.

## Comments

- This is a complete final-scene increment, not a standalone final-testing ticket.
- Ticket 02 is not a technical blocker for this scene. If all earlier numbered
  tickets are integrated, verify the complete enhanced journey; otherwise record
  the actual integrated scope without claiming unimplemented behavior.
- Fetched remote main, verified ticket 03's final commit is integrated, and
  fast-forwarded main before creating this branch. All earlier ticket behavior
  remains part of the integrated regression scope.

- Local implementation and browser checks complete; see [verification](../verification-04.md).
  Independent review and draft PR publication are pending.

- Completion update: [review-04.md](../review-04.md) records zero findings on
  both Standards and Spec. Published draft PR #11 and attached it to the chat.
  All four feature tickets are locally complete and reviewed; this final PR's
  remote integration remains pending. Temporary QA servers were stopped without
  using the user's development port 5173. No new feature was started.
