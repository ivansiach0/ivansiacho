# Ticket 01 verification

Baseline: `e0191060697ba146c506df84679e76266ccaeb21`.
Browser: Codex in-app browser on macOS. Checked the rendered development page
and a separately served Vite production build. Evidence: [screenshots](evidence/01/).

## Results

- Exact approved company, role, dates, introduction, three contribution items,
  and React / Hooks / AG Grid labels are present. VanHack is explicitly the
  contractual relationship for the CrowdComfort assignment.
- One main and one h1 remain; chapter h2 and real contribution/technology lists
  follow the unchanged Experience bridge. No later-chapter placeholders exist.
- Desktop 1440 × 1000 entry, middle, footer exit, and upward traversal checked.
  Background scale/opacity changed with native scrolling and reversed. Text
  remained in normal flow. An initial pin-spacing offset was found and corrected
  by refreshing after layout and measuring the chapter after upstream pins.
- Observed desktop entry scale 1.0331 / opacity .8595; middle 1.0143 / .9834;
  upward near entry 1.0591 / .6572. No exposed image edges or text animation.
- 320 × 740 and 390 × 844: no horizontal document overflow, complete content
  reachable, smaller background scale (observed 1.0191 / 1.0175).
- 844 × 390: static chapter artwork; all content remains in normal document flow.
- Live reduced-motion simulation removed chapter transforms/opacity and Opening
  pin spacing. Returning to normal restored one Opening pin, without duplicates.
- Text 200% (root font 32px), including 320px mobile: complete static chapter,
  no horizontal overflow. Mobile contact header changed to normal-flow mode.
- Temporarily removed the chapter asset and reloaded: all content remained
  readable on the dark surface without a loading gate or broken controls.
  Restored the asset before rebuilding.
- Keyboard Enter on Skip animation focused `selected-experience`. Contact links
  retained their exact destinations. LinkedIn keyboard focus had a white 3px
  outline, 140 × 48px desktop target, and remained focused/visible after resize.
- Opening initial, intermediate, final, upward reversal, skip, and sticky/flow
  contact modes checked. Original artwork files and transition source unchanged.
- StrictMode development remounts, repeated preference toggles, viewport changes,
  and reloads left no duplicate pin wrappers or runtime warnings/errors in the
  captured app logs. Chapter listeners/observer/context have scoped cleanup.
- `npm run typecheck` and `npm run build` passed; served production page smoke
  test confirmed artwork, content, keyboard skip, contact focus, and scrolling.
- Temporary QA controls and preference override were removed before the build.
- Review caught an unusable blank desktop full-page enlargement capture;
  replaced `text-200.jpg` with a settled viewport capture of enlarged chapter
  text. Mobile full-page evidence was independently confirmed readable.

## Contrast reasoning

Normal text is #f3f4ed; role/labels are #d5e9b9. At widths up to 1100px the
artwork is covered by at least 88% #0a121a. Above that breakpoint the text column
is at most 55% of the inner width, remaining within the dark portion of the
gradient even with enlarged text. Against a hypothetical pure-white image the
overlay under that column is at least approximately 70% ink: both text colors
exceed 4.5:1. The disclosure uses a solid ink surface; muted #bac5ca exceeds
4.5:1 there. This conservative bound includes brighter pixels than the artwork.

## Limits

One browser environment; no cross-browser or screen-reader certification.
Reduced motion was simulated through the public matchMedia change boundary
using temporary controls, rather than changing the operating-system preference.
200% text used root-font enlargement, not browser page zoom. Viewport changes
exercise responsive/orientation behavior without a physical-device claim.
Focus/destination checks did not send email or navigate away to LinkedIn.
