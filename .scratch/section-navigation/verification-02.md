# Navigation ticket 02 verification

Baseline: `4ad971ced20cfaa16bc58b78b9ef5c116db7a697`, merged ticket 01.
Environment: Codex in-app browser on macOS, Vite development plus a fresh-tab
production preview. [Evidence](evidence/02/) includes viewport screenshots,
labeled DOM observations, and temporary browser-observed style-frame recordings.

## Orientation

- Exactly one destination has aria-current=location, with accent color and a 2px
  underline. Menu retains its header label; professional content is unchanged.
- Native desktop 1440 × 1000 downward traversal: scroll 0/300 Home, 900 Selected
  experience (bridge opacity .6667 inside the pinned stage), 1900 recent
  CrowdComfort, 2900 earlier CrowdComfort, 3900 Huge. The upward sweep restored
  the same sequence. The URL remained unfragmented throughout manual scrolling.
- The reading line sits below the sticky header; chapter boundaries use actual
  section geometry. Static layouts use bridge geometry rather than shared-stage
  opacity. The indication follows actual position, not the last selected URL.
- All five menu destinations and all five direct/reloaded fragments showed the
  corresponding current location. Back from Home to Huge and Forward to Home
  restored both the correct current destination and heading focus. An unknown
  fragment showed Home. Initial reload focus remained on the document.

## Motion and lifecycle

- Panel-content opening uses 220ms motion from opacity .72/y12 to opacity1/y0;
  closing uses 160ms to opacity .72/y8 before dismissing. Shell, Close, native modal
  semantics, and background lock remain visible/active until the actual close.
- A temporary MutationObserver recorded public DOM/computed-style frames rather
  than GSAP internals. Opening frames include opacity .9324→.9998→1 and declining
  translation. Records retain lock/focus state alongside visual styles.
- A temporary UI fixture issued Close followed by destination activation in a
  microtask: final destination Huge, correct focus/current, dialog closed, lock
  cleared. History issued during closing canceled the pending dismissal action
  and restored Home without a residual lock or later stale destination jump.
- Reduced motion activated in the next frame after opening changed .72/y12 to
  opacity1/no transform immediately, retaining Close focus and the lock. Reduced
  motion activated during closing completed dismissal and restored Menu focus.
- Repeated open/Escape cycles, preference toggles, responsive changes while open,
  and development remount/reload paths left no duplicated panel or persistent
  animation styles/lock. Animated styles are cleared on release and cleanup.

## Responsive and existing behavior

- 320 × 740 and 390 × 844: reachable links, current-section cue, and lighter
  existing chapter motion retained. Short 844 × 390: panel internally scrolls,
  and static Huge selection produces Huge indication and heading focus.
- At 320px/root font32px, dialog scrollWidth/clientWidth both320; keyboard focus
  reached contact actions at internal scrollTop1216. Home selection retained the
  prior enlarged-static-heading fix and current Home indication.
- Final production modal retained forward/reverse keyboard wrapping, visible
  focus, contact destinations, and native background interaction exclusion.
- Native coordinate opening from Huge retained document scrollTop4055 while
  open and after animated Escape dismissal, with focus returning to Menu.
- Opening intermediate/reverse and keyboard Skip animation were exercised in the
  served build; bridge focus/state and current-section indication remained correct.
  Existing chapter records, artwork, transition, and history source are unchanged.
- TypeScript and production build pass; fresh production-tab logs contain no
  captured warnings/errors. Smoke covered direct entry, modal, destination jump,
  Home/bridge, keyboard navigation, indication, and animated restoration.

## Verification limits

One browser environment; no cross-browser or screen-reader certification. Text
200% used root-font enlargement, not browser page zoom. Reduced motion used a
temporary public matchMedia implementation and UI controls, including changes
while the modal was open. Rapid conflicting actions used temporary UI fixture
buttons; the source and production output contain none of those controls.
An initial QA fixture mounted before React and was corrected to wait for the
dialog; that fixture error was not an application error. A stale-tab diagnostic
helper was discarded; the final production observation targets the fresh tab.
No email was sent and LinkedIn was not opened. Contrast retains white/accent on
solid ink; color is supplemented by an underline. The brief .72 minimum opacity
retains sufficient contrast against that surface.
