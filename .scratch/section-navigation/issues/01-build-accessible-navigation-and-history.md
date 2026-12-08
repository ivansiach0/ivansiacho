# 01: Build accessible section navigation and history

**Specification:** [Section Navigation](../spec.md)

**What to build:** Let recruiters open a complete accessible section-navigation
panel, visit any of the five destinations, dismiss it without losing their reading
position, and share or revisit sections through URLs and browser history. Deliver
the usable static navigation first, preserving the existing portfolio experience.

**Blocked by:** None (can start immediately).

**Status:** done

**Branch:** `feat/section-navigation-01-accessible-history`

**Review baseline:** `4d0b76f02ee5e4eb6537bb18772a7dd465eed0ed` (current `origin/main`).

- [x] Add Menu to the responsive header while preserving Skip animation and existing email/LinkedIn actions in sticky and normal-flow layouts.
- [x] Open a full-screen modal with large readable typography, an identifiable accessible purpose/open state, Close, and exactly Home, Selected experience, CrowdComfort via VanHack, CrowdComfort, and Huge / Google Pay in that order.
- [x] Include email and LinkedIn inside the panel with the existing destinations, retaining the header versions.
- [x] Move focus into the open panel, contain keyboard focus, exclude obscured page content from interaction, and support Close/Escape dismissal with focus restored to Menu.
- [x] Lock background scrolling without losing the reading position; restore that position on dismissal, and release the lock before destination navigation.
- [x] Allow internal panel scrolling and complete control reachability on desktop, 320px and typical mobile, short landscape, and 200% text, with readable contrast, visible focus, adequate control sizes, and no horizontal overflow.
- [x] Selecting a destination closes the panel and directly reveals/focuses its heading without traversing intervening animations or hiding the heading beneath the header.
- [x] Home restores the initial Opening; Selected experience reveals the completed Experience bridge; each chapter resolves to its own approved heading in enhanced and static layouts.
- [x] Preserve existing section fragments, add an explicit Home fragment, and update the address/history on normal selection while preserving modified-click and new-tab link affordances.
- [x] Direct URLs and reloads reveal all five destinations after layout settles without overriding initial focus. Back/Forward reveals and focuses the corresponding destination, including the unfragmented initial Opening.
- [x] Unknown fragments show the initial Opening without errors; manual scrolling does not change the URL or add history entries.
- [x] Repeated opening, dismissal, selection, resize, and preference changes leave no lost focus, hidden content, duplicated listeners, or residual scroll lock, including cleanup/remount behavior.
- [x] Preserve existing professional copy/artwork/order, chapter background motion, Opening start/middle/end/reverse behavior, Skip animation destination/focus, and contact destinations.
- [x] Verify all destination/history paths, keyboard/modal behavior, background interaction exclusion, scroll restoration, responsive/static behavior, and existing-behavior regressions at the approved rendered-browser boundary; record evidence and environment/simulation limits.
- [x] TypeScript and production build pass, with a smoke test of the served result.
- [x] Complete Standards and Spec reviews against a recorded fixed-point baseline and resolve actionable findings for this ticket's subset.
- [x] Publish through its own branch and draft PR against current main; record its URL without automatic merge or deployment.

## Comments

The owner approved two vertical slices and the dependency 01 → 02. This ticket
is complete usable navigation with immediate panel opening/closing. Current-section
indication and panel transitions belong to ticket 02 and are not acceptance
requirements for this first increment. Reduced motion also uses immediate changes.

Any focused integration changes needed for Opening positioning belong inside
this behavior slice; no standalone prefactoring ticket or general scene engine
is required. Do not add content, artwork, sections, or a routing framework.

Before implementation, start a dedicated ticket branch from the current main
and record the fixed point. Keep local acceptance and remote publication distinct.

Rendered evidence: [verification](../verification-01.md).
Independent review: [report](../review-01.md), Standards 0; Spec 1 P2 resolved, 0 unresolved.
Local acceptance and remote publication are complete. The PR is open as a draft; no merge was performed.

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/6
