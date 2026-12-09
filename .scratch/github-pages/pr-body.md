## Problem and result

The portfolio currently assumes it is hosted at the domain root and has no
repeatable GitHub Pages deployment. This change prepares it for
https://ivansiach0.github.io/ivansiacho/ with working artwork and build assets.

## Changes

- Set Vite's base to `/ivansiacho/` and derive runtime chapter artwork URLs from
  `import.meta.env.BASE_URL`, including flattened fallbacks.
- Add Vite client types for the environment API.
- Add a main-only GitHub Actions workflow using Node 24, `npm ci`, typecheck/build,
  and Pages deployment of `dist/` only; pin actions to full commit SHAs.
- Document the Pages source setting, local preview URL, and publication process.
- Keep existing uncommitted navigation and animation-comment changes outside this PR.

## Tracking

- Specification: `.scratch/github-pages/spec.md`
- Ticket: `.scratch/github-pages/issues/01-deployment.md`
- Review baseline: `fd43088359614140f3a20a4b20ef4bbd62532666`
- Verification: `.scratch/github-pages/verification.md` and `verification.json`
- Review: `.scratch/github-pages/review.md`

## Validation

- `npm run build` passed, including TypeScript validation.
- `git diff --check` passed.
- Local production preview returned HTTP 200 for 19 URLs under `/ivansiacho/`:
  HTML, JS, CSS, favicon, and all 15 referenced WebP images.
- Workflow permissions, main-only execution, and artifact scope reviewed.
- Independent Standards review: 0 findings. Spec review: 0 findings.

## Publication steps and limits

Select **Settings → Pages → Source: GitHub Actions**, then merge this PR into
`main` to trigger publication. The workflow can also be started manually from
`main`. Neither the repository setting nor the merge is performed by this PR.
The public URL remains expected until a successful deployment is confirmed.
No hosted Actions run or browser interaction regression run was performed.
