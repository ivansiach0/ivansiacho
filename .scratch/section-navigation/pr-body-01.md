Recruiters previously had to scroll through every professional period to reach a specific chapter. This adds an accessible full-screen Menu with five direct destinations and the existing contact actions. Choosing a section closes the panel and focuses a visible heading; Close/Escape returns to the reading position.

Shareable fragments support direct load, reload, and browser Back/Forward, including the unfragmented initial Opening. Home and Selected experience resolve through the existing Opening transition control, so hidden animated elements do not become broken destinations. Manual scrolling leaves the address unchanged.

## Scope

- Ticket: `.scratch/section-navigation/issues/01-build-accessible-navigation-and-history.md`
- Specification: `.scratch/section-navigation/spec.md`
- Review baseline: `4d0b76f02ee5e4eb6537bb18772a7dd465eed0ed`
- Static usable panel only; section indication and panel transitions remain ticket 02.
- Independent review: Standards 0 findings; Spec 1 P2 resolved, 0 unresolved. Report: `.scratch/section-navigation/review-01.md`.

## Validation

TypeScript and production build passed; served build smoke-tested. Rendered checks covered all five menu/direct/reloaded destinations, Back/Forward, unknown fragments, native modal keyboard/focus and Tab wrapping, background scroll lock and dismissal restoration, 320px/390px mobile, short landscape, 200% text, reduced motion, repeated actions, and Opening/Skip animation regressions.

Evidence and limits: `.scratch/section-navigation/verification-01.md` and `evidence/01/`. One in-app browser; reduced motion simulated via matchMedia and 200% text via root-font enlargement. Modified clicks preserve native handler behavior, without claiming other-browser certification. Temporary QA controls removed before build. No deployment or automatic merge.

Review identified an off-screen Home heading in the enlarged static layout. The fix reveals the heading when necessary; selection, direct reload, and history restoration were rechecked at 320px/200% text. Final production smoke passed.
