# Section Navigation

**Status:** ready-for-agent

## Problem Statement

The portfolio now presents three Professional chapters after a cinematic Opening
and Experience bridge, but recruiters must scroll through the entire sequence
to reach a particular period or return to the introduction. They cannot reliably
share a section address or recover a chosen section through browser history.

## Solution

Add a Menu action to the existing header. It opens an accessible full-screen
panel containing five direct section destinations and the existing contact
actions. Choosing a destination closes the panel and reveals the section with
its heading focused. Shareable fragments, direct loads, reloads, and browser
history provide consistent access to the same destinations. A current-section
indicator orients visitors without changing the URL during ordinary scrolling.

## User Stories

1. As a recruiter, I want to open the section navigation from the header, so that I can choose which experience to read.
2. As a recruiter, I want Home to reveal the initial Opening, so that I can revisit Ivan's introduction.
3. As a recruiter, I want Selected experience to reveal the completed Experience bridge, so that I can review the experience overview.
4. As a recruiter, I want a direct CrowdComfort via VanHack destination, so that I can assess the most recent professional period.
5. As a recruiter, I want a separate CrowdComfort destination, so that I can assess the earlier professional period.
6. As a recruiter, I want a Huge / Google Pay destination, so that I can assess Ivan's work at Huge.
7. As a recruiter, I want the approved destination names, so that navigation matches the content I encounter.
8. As a visitor, I want destination selection to jump directly, so that I do not need to traverse intervening animations.
9. As a keyboard user, I want the selected heading focused and visible, so that I can continue reading from the destination.
10. As a visitor, I want Close to dismiss the panel without navigating, so that I can resume at the same position.
11. As a keyboard user, I want Escape to dismiss the panel, so that I can exit without finding a pointer target.
12. As a keyboard user, I want dismissal to restore focus to Menu, so that I retain a predictable place in the interface.
13. As a keyboard user, I want focus contained in the open panel, so that I do not interact with obscured content.
14. As an assistive-technology user, I want the panel and its controls meaningfully identified, so that I understand its purpose and open state.
15. As a visitor, I want background scrolling locked while the menu is open, so that my reading position does not change accidentally.
16. As a visitor, I want the panel itself to scroll when necessary, so that every destination and contact action stays reachable.
17. As a recruiter, I want email and LinkedIn available inside the panel, so that I can initiate contact without first dismissing it.
18. As a recruiter, I want the header's existing contact actions preserved, so that opening the menu is optional.
19. As a visitor, I want Skip animation preserved, so that I can still reach the Experience bridge in one action.
20. As a visitor, I want a shareable section URL after choosing a destination, so that I can bookmark or send the relevant experience.
21. As a visitor following a section URL, I want its heading visible after loading, so that the address takes me to the expected content.
22. As a visitor, I want reload to retain the section destination, so that I do not lose the meaning of the address.
23. As a visitor using Back or Forward, I want the corresponding section revealed and focused, so that browser navigation remains useful.
24. As a visitor scrolling manually, I want history left unchanged, so that Back does not step through incidental scroll positions.
25. As a visitor opening an unknown fragment, I want a usable initial Opening, so that an invalid address does not break the portfolio.
26. As a visitor, I want the current section highlighted within the menu, so that I can identify my position in the portfolio.
27. As a visitor, I want a brief menu transition, so that opening and closing fit the established visual direction.
28. As a visitor preferring reduced motion, I want immediate menu changes, so that navigation remains comfortable.
29. As a mobile visitor, I want readable navigation and reachable controls at 320 CSS pixels, so that I can use the same destinations on a small screen.
30. As a visitor with enlarged text or a short viewport, I want complete reflow and internal scrolling, so that content and controls are never clipped.
31. As a visitor resizing or changing motion preference, I want the menu and destination behavior to adapt cleanly, so that I do not lose focus or encounter stale animation states.
32. As a visitor taking repeated or rapid actions, I want the panel to settle predictably, so that navigation does not leave scrolling locked or content inaccessible.
33. As a reader, I want the existing Opening and chapter motion preserved after navigation, so that normal scrolling continues coherently in either direction.
34. As the portfolio owner, I want verified behavior and one branch/PR per ticket, so that each increment can be reviewed before integration.

## Implementation Decisions

### Destinations and existing content

- Provide exactly Home, Selected experience, CrowdComfort via VanHack,
  CrowdComfort, and Huge / Google Pay as section destinations, in that order.
- Home represents the Opening; Selected experience represents the Experience
  bridge. The remaining destinations represent the three Professional chapters.
- Preserve approved professional text, attribution, artwork, contact URLs,
  and chapter order. Do not add a contact section or other unfinished destination.
- Keep Menu, Skip animation, and the existing contact actions available in the
  responsive header. Preserve sticky and normal-flow alternatives where needed.

### Panel and focus

- Menu opens a full-screen modal panel with large, readable typography consistent
  with the nighttime visual identity. Use an accessible dialog pattern with an
  identifiable purpose, an accurately exposed open state, and real controls.
- Provide Close and Escape dismissal. Focus enters the panel on opening, remains
  inside while open, and returns to Menu on dismissal without destination selection.
- Keep obscured page content unavailable for interaction while the modal is open.
- Include the existing email and LinkedIn contact actions within the panel and
  preserve their destinations. Retain the header versions as well.
- Lock underlying document scrolling without losing the current reading position.
  Dismissal restores that position; selecting a destination releases the lock
  before revealing and focusing that destination.
- Permit internal panel scrolling so all links and controls are reachable on
  mobile, short screens, and with enlarged text. Prevent horizontal overflow and
  avoid fixed heights that clip navigation content.

### Section selection and Opening integration

- Destination selection closes the panel and jumps directly to its heading,
  without animating through intervening sections. Ensure the heading is visible
  below a sticky header, or at an appropriate position in normal-flow mode.
- Home restores the initial Opening state; Selected experience reveals the
  completed Experience bridge. Resolve these destinations through the actual
  Opening presentation rather than merely scrolling to hidden animated elements.
- Preserve Skip animation's existing direct destination and focus behavior.
- Integrate destination positioning with Opening measurements, pin spacing, and
  responsive/static alternatives. Preserve chapter background motion and normal
  document scrolling after the jump, including upward traversal.
- Keep navigation focused on the existing five destinations. Do not replace the
  portfolio with a general scene engine or add a routing framework.

### Addresses and history

- Each destination has a stable URL fragment. Preserve existing published
  fragments for the Experience bridge and Professional chapters; give Home an
  explicit fragment representing the initial Opening.
- Normal destination selection updates the address and supports Back/Forward.
  Keep native link affordances for modified clicks and opening section links in
  another tab; do not intercept unrelated browser actions.
- Valid direct URLs and reloads reveal their destination after the page establishes
  its actual layout, without playing preceding transitions or overriding initial
  focus. Browser Back/Forward reveals and focuses the corresponding heading.
- Treat the unfragmented initial page as the Opening when navigating history.
  Unknown fragments show the initial Opening without errors.
- Manual scrolling does not add history entries or change the address. Navigation
  and the menu's current-section indication are distinct from the last chosen URL.

### Orientation and motion

- Highlight the current section inside the menu, using a visible cue and accessible
  current-destination semantics. Update from actual page position in enhanced and
  static layouts; distinguish the Opening from the Experience bridge when pinned.
- Maintain one coherent current destination, including the first and last sections
  and transitions across chapter boundaries. Keep the header label simply Menu.
- Use a brief opening/closing transition consistent with the existing visual
  identity. With reduced motion, changes are immediate.
- Handle rapid actions, resize, content reflow, and live preference changes without
  duplicate listeners, stale animation states, hidden content, lost focus, or a
  scroll lock persisting after the modal is closed or unmounted.
- Maintain readable contrast, visible keyboard focus, and adequately sized controls.
  Preserve the current React, Vite, TypeScript, GSAP, and vanilla-extract stack.

## Testing Decisions

- The owner approved the existing rendered-browser boundary, supported by TypeScript
  and a production build. No new internal testing seam is required.
- Follow prior Opening/Professional Chapter verification practice: assess externally
  visible navigation, reading, focus, scrolling, addresses, and history rather than
  component shapes, CSS classes, or GSAP calls.
- Verify all five destinations through menu selection, direct load, reload, and
  Back/Forward. Include Home's initial state, the bridge's completed state, unknown
  fragments, and the unfragmented history entry.
- Verify Menu/Close/Escape, keyboard traversal and focus containment, destination
  focus, background interaction exclusion, scroll locking, dismissal restoration,
  and the existing contact destinations inside/outside the panel.
- Verify current-section indication through manual downward/upward scroll and
  destination jumps, without URL/history changes during manual scrolling.
- Inspect opening/closing and immediate reduced-motion behavior, including repeated
  and rapid actions, preference changes, resizing, and cleanup/remount behavior.
- Check desktop, 320px and typical mobile, short landscape, 200% text, static
  alternatives, readability, contrast, wrapping, and complete control reachability.
- Regress the existing Opening's start/middle/end/reverse states, Skip animation
  destination/focus, all chapter content/backgrounds, and contact/header modes.
- Run TypeScript checking and production build; smoke-test the served build.
  Record evidence and browser/simulation limitations without claiming certification
  for untested browsers or assistive technology.
- Each ticket includes the checks relevant to its delivered behavior and a review
  against a recorded fixed-point baseline before publication of its draft PR.

## Out of Scope

- New professional content, case studies, product demonstrations, or contact forms.
- New artwork, rewritten professional copy, routing frameworks, CMS, backend,
  analytics, CV downloads, or deployment.
- Scroll interception, automatic journeys through intermediate scenes, a general
  scene engine, or history entries generated by normal scrolling.
- Automatic implementation before ticket approval or automatic PR merging.

## Further Notes

- The owner confirmed all three design rounds and the final scope before to-spec,
  then approved the proposed testing boundary and specification-writing prompt.
- The existing three Professional chapters are integrated into main. Section
  navigation is a separate feature, starting from this completed experience.
- Ticket slicing and dependencies must be agreed before ticket publication. Each
  approved ticket gets its own branch and draft PR against the current main base.
