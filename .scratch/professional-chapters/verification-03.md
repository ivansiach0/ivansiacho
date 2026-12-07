# Ticket 03 verification

Baseline: `55538a5b96f31d461c5a2794ae5d801d3d6672dc` (merged PR #4).
Environment: Codex in-app browser on macOS; development and independently served
Vite production build. [Viewport screenshots](evidence/03/) record key states.

## Results

- Exact Huge / Google Pay title, Web Engineer role, Jan 2018 – Dec 2019 dates,
  introduction, three approved contributions, and four technology labels checked
  in the rendered page. Introduction explicitly attributes the work to Huge.
  No direct Google employment, metrics, or static-site-generator name is claimed.
- Full heading sequence: Ivan Siachoque → Selected experience → CrowdComfort via
  VanHack → CrowdComfort → Huge / Google Pay. One h1 and main remain. Chapters
  have contribution/technology lists outside the bounded Opening stage.
- Shared presentation, CSS, and motion hook are reused unchanged. Existing
  chapter records and all earlier artwork remain intact. No placeholders or
  additional feature controls were introduced.
- Distinct optimized conceptual urban environment uses original international
  waterfront/transit imagery and the established nighttime palette. Visible
  disclosure distinguishes it from client/product material; image is decorative.
- Desktop 1440 × 1000: continuous native-scroll traversal through all three
  chapters and back, plus Huge entry/middle/footer exit checked. Huge background
  scale/opacity: entry 1.0285/.895, middle 1.015/1, footer-visible exit
  1.014/.9762, upward entry 1.0479/.7438. Other chapter backgrounds progress
  independently. Text stays readable in normal flow; no exposed image edges.
- 320 × 740 and 390 × 844: no horizontal document overflow; contributions,
  wrapped technologies, disclosure, and footer are reachable. Lighter motion
  observed at scales 1.0189 and 1.0185. Earlier chapter boundaries remain separate.
- Short landscape 844 × 390: all three chapter backgrounds static, no overflow.
- Live reduced-motion simulation clears inline animation styles on all three
  backgrounds and removes Opening pin spacing. Returning to normal and repeating
  preference/viewport changes leaves exactly three backgrounds and one pin.
- Root-font 200% (32px) on desktop and 320px mobile: complete static chapters,
  no horizontal overflow. Mobile header enters normal flow. Captures contain
  actual enlarged content, which remains reachable through normal scrolling.
- Before installing the new asset, the failed image request left the whole Huge
  chapter readable on the dark fallback. Final asset then verified in production.
- Production Opening regression: initial name opacity 1, intermediate .8333,
  upward reverse 1; keyboard Enter on Skip animation focuses the unchanged
  `selected-experience` heading with bridge opacity 1.
- Keyboard contact navigation at the last chapter yields a visible white 3px
  LinkedIn focus outline; focus and 48px target remain visible after resizing to
  mobile. Original mailto/LinkedIn destinations checked without activating them.
- StrictMode remounts, reloads, repeated traversal, viewport/preference changes:
  no duplicated pin wrappers or captured application warnings/errors.
- TypeScript and production build pass. Served production smoke check confirms
  content, artwork, native scrolling, skip focus, contacts, and unchanged Opening.
  Temporary QA controls and matchMedia override were removed before the build.

## Contrast and limits

The unchanged shared surfaces retain [ticket 01's conservative contrast bound](verification-01.md#contrast-reasoning):
approximately 70% or more ink over any image beneath desktop text; 88% at widths
up to 1100px; solid ink behind the muted disclosure. White/accent normal text
exceeds 4.5:1 even for a hypothetical white image. Readability visually inspected.

One browser environment; no cross-browser or screen-reader certification. Reduced
motion used temporary public matchMedia change simulation, not OS settings.
200% text used root-font enlargement rather than browser page zoom. Viewport
tests do not claim physical-device testing. Email and LinkedIn were not opened.
