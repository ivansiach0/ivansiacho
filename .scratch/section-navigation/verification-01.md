# Navigation ticket 01 verification

Baseline: `4d0b76f02ee5e4eb6537bb18772a7dd465eed0ed`.
Environment: Codex in-app browser on macOS, Vite development and independently
served production build. [Evidence](evidence/01/) contains viewport screenshots
and labeled DOM observations collected during browser interaction.

## Verified behavior

- Menu opens an immediately rendered native modal. The accessibility tree exposes
  only the dialog contents while open; underlying links/content are unavailable.
  Initial focus is Close, Escape/Close restore Menu, and explicit forward/reverse
  Tab wrapping cycles between Close and the final LinkedIn contact.
- The five real destination links are in the approved order, with matching
  fragment hrefs. Existing email/LinkedIn URLs appear in both header and panel.
  Modified-click handling deliberately defers to the browser's native link action.
- All five menu destinations reveal and focus the correct heading. Desktop
  chapter headings landed at approximately 121px beneath the 97px header; Home
  restored name opacity 1 and bridge opacity 0; the bridge restored opacity 1.
- All five direct/reloaded destination addresses checked. Initial loads did not
  explicitly move focus (observed body focus), and the bridge/chapters resolved
  after Opening pin layout. Unknown fragments presented the initial Opening.
- Back and Forward traversed all five destinations and the unfragmented initial
  entry with the correct heading focused. Back while the dialog was open closed
  it and released the scroll lock before revealing/focusing the history target.
- Manual upward/downward scrolling preserved the selected URL. All existing
  chapter content and independent backgrounds remained present and usable.
- Native coordinate activation from the Huge chapter retained scrollTop 4055
  before opening, during the lock, and after Escape. Dismissal restored Menu
  focus and cleared overflow. Repeated opening/dismissal left no residual lock.
- Background wheel scrolling while the dialog was open did not move the underlying
  page. The panel supports its own scrolling and overscroll containment.
- 320 × 740 and 390 × 844: readable complete menu, wrapping, reachable contacts,
  and correct mobile destination positioning (CrowdComfort top ~217px below a
  193px header). No horizontal overflow observed.
- Text enlarged to root 32px at 320px width: panel scrollWidth/clientWidth both
  320; reverse Tab reached LinkedIn at internal scrollTop 1216. All controls
  remain reachable. Separate top/bottom viewport captures record reflow.
- Short landscape 844 × 390: menu internally scrolls to contacts. Selection of
  Huge in the static page focused the heading at ~121px below the header.
- Reduced-motion simulation: immediate menu changes, Home/bridge correctly
  positioned in static mode. Returning to normal and resizing while open kept
  controls usable, focus inside the modal, and cleanup functional.
- Opening regression: intermediate name opacity .8333, reversed opacity 1;
  keyboard Skip animation reached and focused the bridge at opacity 1. Header
  contact actions and all professional content/artwork are preserved.
- Development StrictMode remounts, reloads, repeated operations and viewport/
  preference changes produced no captured runtime warnings/errors.
- TypeScript and production build pass. Served production smoke test checked
  direct bridge load, modal, Huge selection/reload, and return Home. Temporary QA
  toolbar and matchMedia override were removed before building.

## Contrast, diagnostic observations, and limits

Spec review found Home could focus its heading below the viewport at 320px and
200% text. Static Home now reveals the heading when it does not fit at scroll
zero, preserving initial Opening content. Selection, direct/reloaded Home, and
Back restoration were rechecked at 320 × 740/root 32px: heading top ~24px, name
opacity 1, history/selection focus on the h1, initial load focus on body. The
normal-flow header is above the viewport in this constrained layout. Added
dedicated screenshots and labeled observations. The temporary root-font setting
was persisted only by an ignored QA helper to verify reload, then removed.

Menu text is #f3f4ed, accent #d5e9b9, on solid #0a121a; both exceed 4.5:1.
Existing artwork text surfaces retain the preceding feature's contrast treatment.

The observation log intentionally includes intermediate diagnostics. Early
history entries can show the prior focus before the two-frame layout settlement;
the complete final Back/Forward sweep records settled results. Locator click
automation sometimes scrolled a sticky Menu control into the center before
activation. Native coordinate activation isolated actual open/close restoration.
An initial body-overflow lock also affected sticky positioning; only root overflow
is now locked, retaining the header's normal scroll-container relationship.

One browser environment; no cross-browser or screen-reader certification.
Reduced motion used a temporary public matchMedia simulation rather than OS
settings; 200% text used root-font enlargement rather than page zoom. No email
was sent or LinkedIn navigation activated. Modified-click behavior was inspected
at the link/handler boundary; no external browser/new-tab compatibility claim.
Current-section indication and menu transitions are deferred to ticket 02.
