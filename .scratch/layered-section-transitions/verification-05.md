# Chrome Retina transition verification

## Report and diagnosis
User screenshot: Chrome, 16-inch MacBook Pro, desktop 1728 × 1117. It shows a
horizontal scene/shade cut, missing disclosure glyphs on a dark rectangle, and
an empty header. Do not confuse desktop resolution with browser content size.
Initial live Chrome DOM inspection measured 1728 × 851, DPR 2; a later browser
session measured 1728 × 907, DPR 2. Header and disclosure were present/visible in
the DOM despite missing header painting in the initial published-page capture.
Active decorative planes contained `translate3d` with the existing GSAP defaults.
This suggests a compositor issue; no GPU trace establishes an engine-level cause.

## Change
Set `force3D: false` once, inside each existing GSAP context, on the Opening's
three planes and each chapter's three planes (or flattened background fallback).
Avoid assigning it as a timeline-wide default: an initial experiment produced
extra pixel translations on percent-transformed planes. The selected version
retains clean percent transforms, the existing timings, shading and layout.

GSAP documents automatic 3D promotion and the local override here:
https://gsap.com/docs/v3/GSAP/CorePlugins/CSS/

## Checks
- `npm run build`: passed (typecheck + production bundle).
- `git diff --check`: passed.
- Production preview in actual Chrome, 1728 × 907 at native DPR 2: seven half-page
  steps forward through Opening, VanHack, CrowdComfort and the Huge entry, then
  seven in reverse to scrollY 0. All 14 states used 2D decorative transforms and
  had no horizontal overflow. Inspected captures showed header, disclosure and
  shading intact at the previously affected CrowdComfort/Huge crossing.
- 1728 × 851 override: eight half-page steps forward, native bottom/footer,
  then four reverse steps; no 3D plane transforms or overflow in sampled states.
- 1728 × 1117 override: Menu → Huge destination; heading and artwork rendered.
- 390 × 844 override: responsive rebuild retained the chapter scene and zero
  overflow. Viewport overrides use DPR 1; restored native DPR 2 for Retina checks.
- Menu → Home returned to the Opening before native DPR 2 checks.
- Console: no errors or warnings recorded by the local tab.
- Reduced-motion/short-viewport/enlarged-text guards and context cleanup are
  unchanged by inspection. Static modes were not separately rerun in this fix.

## Evidence
`evidence/05/scroll-states.json` records sampled transforms, opacities, scroll and
viewport state. JPGs show Retina crossing/Home, full viewport, mobile and footer.
The user's desktop screenshot is not copied into the repository.

## Limits
This is a targeted mitigation verified at sampled scroll positions in one Chrome
installation, not a frame-by-frame compositor or performance benchmark. The exact
horizontal corruption is intermittent; missing header paint was observed before
the fix, and reviewed local captures are intact afterward. Recheck the user's
published journey after merge; no production deployment or merge was performed.
No cross-browser, reduced-motion or flattened-fallback rendered checks were rerun.
