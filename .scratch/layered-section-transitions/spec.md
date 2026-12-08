# Layered Section Transitions

**Status:** ready-for-agent

## Problem Statement

The portfolio introduces Ivan through a layered Opening, but its Professional
chapters use flattened artwork with isolated zoom and fade effects. The changes
between sections do not yet form the continuous cinematic journey the owner
wants recruiters to experience. Adding movement must preserve the ability to
read professional content and reach any section directly.

## Solution

Connect the existing Opening, Experience bridge, and three Professional chapters
with layered nighttime scenes, independently moving visual planes, continuous
zoom, overlapping scene changes, and dark transition veils. Keep professional
text in normal document flow and preserve direct navigation. Establish the
visual direction through CrowdComfort via VanHack before extending it to the
remaining scenes.

## User Stories

1. As a recruiter, I want the existing sections connected visually, so that the portfolio feels like a continuous journey.
2. As a recruiter, I want Ivan's introduction preserved, so that I understand his professional positioning.
3. As a recruiter, I want Selected experience to remain a distinct destination, so that I can review the overview before reading individual chapters.
4. As a recruiter, I want the three Professional chapters in their approved order, so that I can understand the professional timeline.
5. As a visitor, I want distant, intermediate, and foreground artwork to move independently, so that each scene has visible depth.
6. As a visitor, I want subtle continuous zoom within scenes, so that movement feels coherent while scrolling.
7. As a visitor, I want coordinated fades and a dark veil between scenes, so that overlapping artwork changes deliberately.
8. As a visitor, I want layer transitions to have different timing, so that the scene does not behave like a single flattened picture.
9. As a reader, I want professional text to scroll normally, so that I control the time spent reading it.
10. As a reader, I want clear text throughout transitions, so that visual effects do not obscure Ivan's experience.
11. As a visitor, I want the Opening's existing pause retained, so that its introduction remains deliberate.
12. As a visitor, I want no additional mandatory chapter pauses, so that I can move through the portfolio efficiently.
13. As a visitor scrolling upward, I want transitions to reverse coherently, so that revisiting earlier sections feels continuous.
14. As a visitor making repeated passes, I want the same visual states restored, so that effects do not accumulate.
15. As the owner, I want the first CrowdComfort via VanHack layers and composite presented for review, so that I can approve the visual direction before it spreads.
16. As the owner, I want existing artwork reused where practical, so that the established visual identity remains recognizable.
17. As the owner, I want missing image regions reconstructed when needed, so that layer separation does not expose holes.
18. As a visitor, I want transparent foreground elements without visible mattes or edges, so that the composition remains convincing.
19. As a mobile visitor, I want smaller decorative movements, so that the experience suits a narrow screen.
20. As a visitor preferring reduced motion, I want static scenes in reading order, so that I can use the portfolio comfortably.
21. As a visitor with enlarged text or a short viewport, I want all content reachable, so that cinematic presentation never clips information.
22. As a visitor resizing or changing motion preference, I want the page to adapt cleanly, so that content and focus remain usable.
23. As a recruiter, I want Menu to reach any existing destination directly, so that I can choose the experience relevant to me.
24. As a keyboard user, I want destination headings visible and focused after selection, so that I can continue reading predictably.
25. As a visitor following a section address, I want its content immediately available, so that I do not have to play preceding transitions.
26. As a visitor using reload or Back and Forward, I want the correct scene and destination restored, so that browser navigation stays reliable.
27. As a visitor, I want the current-section indication to reflect what I am reading, so that overlapping backgrounds do not confuse orientation.
28. As a visitor, I want Skip animation to retain its Experience bridge destination, so that I can bypass the Opening progression.
29. As a recruiter, I want email and LinkedIn reachable throughout the journey, so that I can initiate contact when ready.
30. As a visitor encountering a failed image, I want readable content and usable navigation, so that an artwork failure does not block the portfolio.
31. As a recruiter, I want conceptual imagery clearly distinguished from professional deliverables, so that the presentation does not imply unsupported work.
32. As the owner, I want each increment verified and reviewed before integration, so that improvements remain independently assessable.

## Implementation Decisions

### Scope and composition

- Cover the complete existing journey: Opening to Experience bridge, bridge to
  CrowdComfort via VanHack, then CrowdComfort and Huge / Google Pay. Preserve
  section order, professional copy, employer relationships, dates, technologies,
  contact destinations, and conceptual-art disclosures.
- Compose the visual scenes from three independently controllable depth planes:
  distant background, intermediate architecture, and foreground. The Experience
  bridge may continue adjacent scenery rather than require an unrelated world;
  it remains a separate readable and navigable editorial section.
- Retain the navy/teal nighttime city identity and restrained amber lighting.
  Reuse existing assets when suitable. Generate clean background reconstructions
  and transparent elements where separating flattened artwork reveals missing
  regions. Generated edits need not be pixel-identical segmentations.
- Keep original conceptual artwork distinct from actual client interfaces or
  verified portrait likenesses. Do not introduce unsupported professional claims
  or game branding. Store delivery assets locally and document generation prompts
  and provenance in English.
- Align layer canvases, cropping, and transform origins. Provide sufficient
  overscan for movement so no transparent gaps, image boundaries, duplicate
  subjects, or visible mattes appear at intermediate states or mobile crops.
- Present the three CrowdComfort via VanHack layers and their composite for owner
  review before generating or applying the treatment to the remaining scenes.
  Include this checkpoint within the first complete implementation increment.

### Motion and reading rhythm

- Retain React, Vite, TypeScript, GSAP with ScrollTrigger, and vanilla-extract.
  Adapt the reference's visual behavior to this stack; do not replace it with a
  CSS scroll-timeline implementation.
- Link decorative movement to native scroll position. Coordinate scene entry,
  visible progression, and exit using independent layer transforms, scale and
  opacity timing. Use continuous zoom and dark veils to connect overlapping
  outgoing and incoming scenery.
- Keep veils and decorative layers behind readable content and controls. Text
  must not disappear merely because a background scene is transitioning. Keep
  decorative imagery outside the accessibility tree.
- Keep Professional chapter text in normal document flow. Do not pin chapter
  reading content, force scroll snapping, hijack scrolling, or add chapter-only
  animation distance. Retain the Opening's bounded pause and its existing
  introduction-to-bridge reading behavior while integrating its three layers.
- Make forward and reverse traversal coherent and repeatable. No automatic intro,
  playback dependency, or image-loading gate is required to reach content.
- Reduce motion distances and scale changes on narrow mobile layouts. Use static
  normal-flow presentation for reduced motion and when viewport or text geometry
  makes the enhanced presentation unsuitable. Static mode has no decorative
  transitions, pinning, or animation-only scroll space.
- Recalculate layout and cleanly remove or rebuild enhancements on resizing,
  orientation and motion-preference changes. Preserve usable reading position
  and visible focus. Scope cleanup so remounts and React Strict Mode do not leave
  duplicate triggers, spacers, listeners, or stale inline styles.
- Keep the implementation focused on these existing portfolio scenes. Any shared
  transition coordination must serve the approved journey, without introducing
  a general-purpose scene engine or routing framework.

### Navigation and resilience

- Preserve the five existing destinations and their published URL fragments.
  Menu selections jump directly to readable destinations without traversing
  intervening transitions; the appropriate artwork must match the destination.
- Preserve heading focus after selection and history navigation, initial-load
  focus behavior, header clearance, modified-link behavior, unknown-fragment
  fallback, and direct-load/reload behavior.
- Preserve Menu dismissal, focus restoration, scroll locking and reading-position
  restoration. Opening the menu during a scene change must remain usable.
- Keep current-section indication based on readable section position, rather
  than whichever decorative background overlaps the viewport. Manual scrolling
  must not add history entries or change the address.
- Preserve Skip animation's direct Experience bridge destination and focus.
  Keep header contact actions and their existing responsive alternatives usable.
- Keep text, controls, and reading order usable if any individual artwork layer
  fails. Provide a dark visual fallback without gating content behind preloads.

### Delivery

- Publish approved tickets as local Markdown, with one implementation branch and
  draft GitHub PR per ticket. Record the fixed Git review baseline before each
  implementation. Start dependent work from the current integrated base.
- Each ticket delivers a complete demonstrable increment, including artwork,
  behavior, fallbacks, navigation integration, and verification for its scope.
- Run Standards and Spec reviews and address findings before publication. Keep
  local completion distinct from remote publication and integration. Do not
  merge or deploy automatically.
- Keep project artifacts in English and conversation in Spanish.

## Testing Decisions

- The owner approved the rendered page in a real browser as the highest practical
  behavior boundary, supplemented by TypeScript checking and a production build.
  Follow the existing Opening, chapter, and navigation browser-evidence approach.
- Verify externally observable output and interaction rather than GSAP calls,
  private animation state, CSS class names, or markup snapshots. Do not add a
  lower-level testing seam solely for these effects.
- Inspect each delivered scene and connection at entry, intermediate overlap,
  readable state, and exit. Confirm distinct depth movement, coordinated zoom,
  veil timing, complete image coverage, and legible text and controls.
- Traverse forward, backward, and repeatedly. Test rapid changes in direction,
  menu opening and dismissal during a transition, and destination jumps from
  intermediate progress. Confirm no accumulating state or duplicate artifacts.
- Inspect desktop, 320 CSS-pixel width, a typical mobile viewport, short landscape,
  and 200% enlarged text. Check overflow, text contrast throughout transitions,
  touch controls, reading order, and full content reachability.
- Verify static reduced-motion output and preference changes while open. Resize
  across enhanced and static presentations at intermediate scroll positions.
- Recheck all five Menu destinations, heading visibility/focus, Skip animation,
  direct section loads, reloads, Back/Forward, unknown fragments, and current
  section indication. Check that contacts remain usable without sending email
  or initiating external conversations.
- Check failed image layers and the complete artwork-failure fallback. Confirm
  readable content, reachable navigation, and absence of application errors.
- Run TypeScript checking and the production build for each implemented ticket;
  smoke-test the served build. Record visual evidence and verification limits.
  Distinguish text enlargement from browser zoom and simulated motion preferences
  from native settings. Do not claim untested browsers or screen readers.

## Out of Scope

- Animated text gradients, new professional content, additional sections, contact
  forms, expanded case studies, CV downloads, or GitHub presentation.
- WebGL, 3D models, shaders, video, sound, loaders, and automatic playback.
- A routing framework, generic scene engine, backend, CMS, or analytics.
- Copying GTA branding or representing conceptual imagery as client deliverables.
- External deployment, domain configuration, and automatic merging.

## Further Notes

- The owner approved six scope recommendations, then confirmed the consolidated
  scope and the proposed specification and ticket prompts before publication.
- Reference: Kevin Powell, “Recreating GTA6's awesome scroll effect”
  (https://www.youtube.com/watch?v=Fi1MvM7whzg). The description and transcript
  were inspected. The design adopts its overlapping scenes, entry/exit timing,
  subtle zoom, dark veil, and offset layer behavior, rather than its CSS API.
- Existing Opening city and figure plates are already separate. Professional
  chapters currently use flattened artwork; the initial layered composition
  remains to be generated and reviewed during implementation.
- This publication changes documentation only. Ticket breakdown approval,
  artwork generation, implementation, and code review remain subsequent steps.
