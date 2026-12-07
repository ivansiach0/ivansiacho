# Ticket 02 verification

Baseline: `a7e489dc725f77bd9fbfaf61e1aa9896e2baadca`, merged PR #3 on main.
Environment: Codex in-app browser on macOS; Vite development and independently
served production build. [Browser evidence](evidence/02/) uses viewport captures.

## Results

- Approved CrowdComfort company, Software Engineer role, Jan 2020 – Dec 2023
  period, introduction, all three contributions, and five technology labels
  match the approved English copy. No metrics or additional claims were added.
- Heading order is Ivan Siachoque → Selected experience → CrowdComfort via
  VanHack → CrowdComfort. One main and one h1; chapter has real contribution and
  technology lists. Both chapters remain outside the bounded Opening stage.
- Shared presentation, stylesheet, and motion hook were reused without changes.
  The only runtime-source change adds the approved chapter record to Opening.
- New optimized original illustration suggests physical ventilation, utilities,
  and building operations. Its disclosure is visible; image layers are decorative.
  No software screenshots, client UI, or Huge placeholders were introduced.
- Desktop 1440 × 1000: entry, middle, footer exit, and upward traversal checked.
  Second-chapter scale/opacity: entry 1.0285/.895, middle 1.015/1, footer-visible
  exit 1.014/.9762, upward entry 1.0479/.7438. Adjacent first-chapter values changed
  independently; text remained visible and in normal flow with no exposed edges.
- Mobile 320 × 740 and 390 × 844: no horizontal document overflow; contributions,
  technology wrapping, disclosure, and footer reachable. Lighter scales observed
  at 1.0192 and 1.0184. Boundaries with the preceding chapter remained separate.
- Short landscape 844 × 390: both artwork layers static, Opening static, no
  horizontal overflow, all content available with native scrolling.
- Reduced-motion change simulation cleared transforms/opacity from both chapter
  backgrounds and removed Opening pin spacing. Normal motion restored one pin;
  repeated changes and responsive rebuilds left no duplicate wrappers.
- Text 200% (root font 32px), desktop and 320px mobile: both backgrounds static,
  no horizontal overflow, enlarged content readable in normal flow. Mobile
  contact header switched to normal flow. Captures show actual enlarged text.
- Before installing the new asset, its failed background request left all chapter
  content readable on the dark surface, without loading gates or broken controls.
  The delivered WebP was then installed and verified in the production page.
- Opening production regression: initial name opacity 1, intermediate .8333,
  reverse 1, final bridge opacity 1. Enter on Skip animation focused the unchanged
  `selected-experience` destination. First chapter content/artwork remained intact.
- Keyboard contact navigation produced visible white 3px LinkedIn focus; focus
  and its 48px-high target remained visible after resizing from desktop to mobile.
  Existing mailto and LinkedIn URLs were checked without activating either.
- Development StrictMode remount, reloads, preference toggles, viewport changes,
  and repeated traversal produced no captured application warnings/errors.
- `npm run typecheck` and `npm run build` passed. Served production smoke check
  confirmed artwork, content, scroll, keyboard skip, and contact focus. Temporary
  QA controls and public matchMedia override were removed before building.

## Contrast and limits

Unchanged shared text surfaces preserve the conservative contrast bound recorded
in [ticket 01](verification-01.md#contrast-reasoning): at least approximately 70%
ink over any image beneath desktop text, 88% at widths up to 1100px, and solid ink
behind the disclosure. White/accent normal text exceeds 4.5:1 even against a
hypothetical white image. Visual inspection confirmed readability of this asset.

One browser only; no screen-reader or cross-browser certification. Reduced motion
was simulated at the public matchMedia change boundary, not via OS settings.
200% text used root-font enlargement, not browser page zoom. Viewport changes
exercise responsive/orientation behavior without claiming physical-device tests.
