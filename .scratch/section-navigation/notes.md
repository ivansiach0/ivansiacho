# Section navigation design notes

## Current stage

`grill-with-docs` complete. The owner confirmed the full scope after all three
design rounds. The owner approved the rendered-browser testing boundary and
to-spec prompt. The [specification](spec.md) is published as ready-for-agent.
The owner approved the two-ticket breakdown and blocking edge. Ticket 01 is
integrated into main through PR #6. Ticket 02 implementation and independent
Standards/Spec reviews are complete with zero findings; remote publication is
complete through draft PR #7. Both approved navigation tickets are implemented
and reviewed; PR #7 remains unmerged. Parent specification status remains separate from ticket progress.

## Approved direction

Help recruiters access each Professional chapter directly and return to the
Opening. Preserve the established English content and nighttime visual identity.
Continue the agreed feature workflow before implementation.

## Resolved decisions: round 1

- Destinations: Home, Selected experience, CrowdComfort via VanHack,
  CrowdComfort, and Huge / Google Pay. Preserve email and LinkedIn as contact
  actions rather than inventing a contact section.
- Use a header button labeled Menu opening a panel with large typography on
  desktop and mobile; retain space for the existing contact actions.
- Use shareable URL fragments for section destinations. Selecting a destination
  updates the address and supports browser Back. Manual scrolling does not add
  history entries. Direct loads and reloads must resolve the selected section.

## Resolved decisions: round 2

- Use a full-screen modal panel with Close, Escape dismissal, and contained
  keyboard focus. Dismissal restores focus to Menu; destination selection moves
  focus to the destination heading. Include email and LinkedIn inside the panel.
- Selecting a section closes the panel and jumps directly to the destination,
  without traversing intervening animations. Home restores the initial Opening;
  Selected experience presents the completed Experience bridge.
- Menu opening/closing uses a brief transition, immediate under reduced motion.
- Highlight the current destination inside the menu as the visitor scrolls,
  without changing the URL. Keep the header label simply Menu.

## Resolved decisions: round 3

- Opening a valid fragment or using Back/Forward reveals the destination heading
  without playing prior transitions. Initial load preserves initial focus;
  Back/Forward moves focus to the destination heading. Unknown fragments show
  the initial Opening without errors.
- Short viewports and enlarged text allow internal panel scrolling, with all
  destinations and contacts reachable. Background scrolling is locked while
  the panel is open; dismissal restores the underlying scroll position.
- Preserve the existing Skip animation action beside Menu, with its current
  direct Experience bridge destination and focus behavior.

## Scope boundary

This feature adds section navigation only. It preserves approved professional
copy, artwork, contact destinations, and existing native-scroll motion. No new
sections, case studies, routing framework, artwork, deployment, or automatic
merging are included. Project artifacts and visible interface remain English.

## Remaining design frontier

The three design rounds and final scope confirmation are complete.

## Approved testing boundary

Reuse the existing rendered-browser boundary, supported by TypeScript and a
production build. Verify menu interaction, keyboard/focus, scroll locking and
restoration, section destinations, current-section indication, direct/reloaded
fragments, Back/Forward, and unknown fragments. Include all five destinations,
desktop/mobile/short screens/200% text/reduced motion, rapid repeated actions,
and regression checks for Opening, Skip animation, chapters, and contact links.
Record browser evidence and simulation limits. No new internal test seam is
proposed. The owner approved this boundary before specification publication.

## Approved and published ticket slices

1. Accessible section navigation and history. No blockers. Deliver the complete
   static modal with all five destinations, contact actions, keyboard/focus,
   scroll locking/restoration, responsive internal scrolling, direct URLs,
   reload/history handling, and integration with enhanced/static Opening states.
   Preserve Skip animation and regress the existing experience. This usable
   increment deliberately defers current-section indication and menu transitions.
2. Current-section orientation and menu motion. Blocked by ticket 01's real
   navigation and modal behavior. Add the accurate current-section indicator
   across normal scroll, pinned Opening/bridge states, jumps, and history, plus
   brief interruptible panel transitions and immediate reduced-motion behavior.
   Include preference/resize/rapid-action cleanup and regression verification.

Both slices include their behavior-specific browser evidence, TypeScript/build,
Standards/Spec review, and a separate branch/draft PR. No standalone refactor
ticket is proposed: integration changes belong to the first usable slice.
Published files:

- [01: Accessible section navigation and history](issues/01-build-accessible-navigation-and-history.md)
- [02: Current-section orientation and menu motion](issues/02-add-current-section-and-menu-motion.md)

Execute 01 → 02, with the first ticket integrated into main before branching
for the second. Ticket publication does not begin runtime implementation.
