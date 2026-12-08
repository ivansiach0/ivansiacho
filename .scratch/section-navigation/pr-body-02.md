The Menu now highlights the section at the visitor's actual reading position, including the pinned Opening/Experience bridge and all three Professional chapters. Accent color, underline, and aria-current identify exactly one destination without changing the URL during manual scrolling.

Brief content transitions retain the dialog shell, controls, focus containment, and background lock until actual dismissal. Reduced motion is immediate. Destination selection can replace a pending close; history cancels pending actions; preference changes settle active motion. This completes the approved Section Navigation implementation.

## Scope

- Ticket: `.scratch/section-navigation/issues/02-add-current-section-and-menu-motion.md`
- Specification: `.scratch/section-navigation/spec.md`
- Baseline: `4ad971ced20cfaa16bc58b78b9ef5c116db7a697` (merged ticket 01)
- Existing content, artwork, Opening transition, and history implementation are preserved.
- Independent review: Standards 0 findings; Spec 0 findings. Report: `.scratch/section-navigation/review-02.md`.

## Validation

TypeScript and production build passed; a fresh production tab was smoke-tested with no captured warnings/errors. Browser checks covered bidirectional section tracking, five menu/direct/reloaded destinations, history/fallbacks, 320px/390px mobile, short landscape, 200% text, keyboard focus, background lock/restoration, repeated actions, and preference/history/destination conflicts during motion.

Evidence: `.scratch/section-navigation/verification-02.md` and `evidence/02/`. Temporary UI fixtures recorded public DOM style frames and simulated motion preferences/rapid conflicting actions. One browser only; no cross-browser or screen-reader certification. Temporary fixtures removed before the final build. No deployment or automatic merge.
