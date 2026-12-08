# 02: Connect Opening and Experience bridge

**Specification:** [Layered Section Transitions](../spec.md)

**What to build:** Extend the approved layered direction to the Opening and its
connection with the Experience bridge, preserving the introduction's bounded
pause, readable overview, and direct routes into the first Professional chapter.

**Blocked by:** 01 — Layer CrowdComfort via VanHack (reviewed visual direction and first connection).

**Status:** done

**Branch:** feat/layered-section-transitions-02-opening-bridge

**Review baseline:** c6fb253dd7fe363bca3d4479b6027d654875f440 (merge of PR #8; recorded before implementation).

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/9 (merged into main).

## Acceptance criteria

- [x] Begin after ticket 01 is complete and integrated into the current main, using its owner-reviewed visual direction.
- [x] Reuse the existing city and conceptual figure where practical and deliver aligned distant, intermediate, and foreground planes, reconstructing missing regions as needed. Record prompts and provenance for new artwork.
- [x] Preserve the nighttime identity, approved Opening and Experience bridge text, conceptual portrait disclosure, and existing content order. The bridge can continue adjacent scenery without requiring an unrelated visual world.
- [x] Deliver independent layer movement, continuous zoom, coordinated fades, and a dark transition veil from Opening to bridge, with a coherent handoff to the ticket 01 connection.
- [x] Retain the Opening's bounded pause and existing introduction-to-bridge reading behavior. Add no chapter pauses or chapter-only animation distance; all professional content remains in normal flow.
- [x] Forward, reverse, repeated traversal, and rapid direction changes restore coherent states. Inspect intermediate compositions for gaps, image boundaries, mattes, duplicate subjects, and text/control contrast.
- [x] Home reveals the initial Opening; Selected experience reveals the readable completed bridge. Skip animation jumps directly to the bridge with its existing focus behavior without playing the skipped sequence.
- [x] Preserve all five Menu destinations, current-section indication, published fragments, direct loads, reloads, Back/Forward, unknown-fragment behavior, modified links, and heading visibility/focus. Manual scrolling does not alter history or the address.
- [x] Menu opening/dismissal during progression preserves focus, reading position, and scroll locking. Header contacts and responsive alternatives remain usable.
- [x] Verify desktop, 320 CSS-pixel width, typical mobile, short landscape, and 200% enlarged text. Reduce mobile movement and retain complete static normal-flow presentation when motion preference or geometry requires it.
- [x] Resizing, live motion-preference changes, and remounting leave no duplicate triggers/spacers, stale styles, hidden destinations, lost focus, or application errors.
- [x] Individual layer failures and complete artwork failure retain readable content and usable controls without a loading gate.
- [x] Record browser evidence and verification limits; TypeScript, production build, and served-build smoke checks pass. Confirm the first chapter's connection still works in both directions.
- [x] Record the ticket branch and fixed baseline before implementation, resolve Standards and Spec findings, and publish one draft PR with its URL recorded. Do not merge automatically.

## Comments

- This ticket depends on ticket 01's accepted composition and integrated transition
  behavior, rather than on speculative artwork or a separate shared-engine task.
- Fetched origin/main, verified ticket 01's final commit is integrated, and
  fast-forwarded main before creating this branch. Reuse the existing conceptual
  figure; separate the city and rooftop architecture into two aligned plates.

- Local implementation and browser checks complete; see [verification](../verification-02.md).
  Independent code review and draft PR publication are pending.

- Completion update: [review-02.md](../review-02.md) records zero Standards and
  zero Spec findings. Published draft PR #9 and attached it to the chat.
  Local acceptance is complete; remote integration remains pending. The two
  temporary QA servers were stopped without using the user's port 5173.

- Integration update: verified merge cb5c1d0 on remote main before beginning
  ticket 03. The agent did not merge the PR.
