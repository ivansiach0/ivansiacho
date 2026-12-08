# 02: Add current-section orientation and menu motion

**Specification:** [Section Navigation](../spec.md)

**What to build:** Help visitors recognize their current location inside the
working section-navigation panel and give opening/closing a brief transition
consistent with the portfolio, while retaining immediate reduced-motion behavior
and all existing navigation accessibility and history guarantees.

**Blocked by:** 01 — Build accessible section navigation and history. The working
modal, destinations, and history behavior must be available in the current main
base before implementing this enhancement.

**Status:** done

**Branch:** `feat/section-navigation-02-orientation-motion`

**Review baseline:** `4ad971ced20cfaa16bc58b78b9ef5c116db7a697` (current `origin/main`, merged PR #6).

- [x] Highlight one coherent current destination inside the panel with both a visible cue and accessible current-destination semantics; keep the header label Menu.
- [x] Determine the current section from actual page position, including manual downward/upward scrolling, chapter boundaries, first/last sections, and enhanced/static layouts.
- [x] Distinguish the Opening and Experience bridge during the pinned transition, rather than treating their shared stage as one destination.
- [x] Reflect destination jumps, direct loads/reloads, and Back/Forward in the current-section indication without adding URL/history changes from manual scrolling.
- [x] Add brief opening and closing transitions consistent with the established visual identity; honor reduced motion with immediate changes.
- [x] Preserve dialog/focus semantics, background interaction exclusion, and scroll locking for the full transition lifecycle; never expose an apparently closed panel that still traps focus or leaves the page locked.
- [x] Repeated or rapid open/close, Escape, and destination actions settle coherently without stale animation state, duplicate effects, hidden content, or focus loss.
- [x] Resize, orientation, enlarged text, live motion-preference changes, and cleanup/remounts adapt cleanly while preserving reachable controls and internal panel scrolling.
- [x] Preserve all five destinations, URLs, direct/reloaded fragment handling, Back/Forward, unknown-fragment fallback, destination focus, dismissal restoration, and contact actions delivered by ticket 01.
- [x] Preserve Opening/chapter motion, Skip animation destination/focus, approved content/artwork, and responsive header behavior.
- [x] Verify section indication and menu motion on desktop, 320px and typical mobile, short landscape, 200% text, and reduced-motion/static alternatives; include rapid actions, lifecycle changes, keyboard/focus, history, and complete portfolio regressions with recorded evidence and limits.
- [x] TypeScript and production build pass, with a smoke test of the served result.
- [x] Complete Standards and Spec reviews against the recorded fixed point, resolving actionable findings for this ticket's subset.
- [x] Publish through its own branch and draft PR against current main; record its URL without automatic merge or deployment.

## Comments

The owner approved this enhancement as the second independently demoable vertical
slice. Ticket 01 is a real prerequisite because this behavior extends its working
navigation. Start only after that presentation is integrated into main.

No new content, artwork, sections, routing framework, or unrelated motion redesign
is included. Keep parent specification status separate from ticket progress.

Rendered evidence: [verification](../verification-02.md).
Independent reviews: [report](../review-02.md), Standards 0; Spec 0 findings.
Local acceptance and remote publication are complete. The PR remains open as a draft; no merge was performed.

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/7
