## Problem and result

The first Pages deployment built and uploaded successfully, but `deploy-pages`
reported no `github-pages` artifact. The run API lists that artifact, matching
the upload/deploy visibility race reported in actions/deploy-pages#451.

Separate build/upload and deployment into two jobs, with `deploy` depending on
`build`, so upload completes before the deployment job starts.

## Changes

- Keep install, typecheck/build, Pages configuration, and dist upload in `build`.
- Add a separate `deploy` job with `needs: build`.
- Explicitly use `github-pages` on both upload and deployment.
- Limit Pages write/OIDC permissions to deployment; retain main-only execution.
- Update README and record diagnosis and verification.

## Tracking

- Spec: `.scratch/github-pages/spec.md`
- Ticket: `.scratch/github-pages/issues/02-artifact-handoff.md`
- Baseline: `3c5e262f4969255428e52b1228e5f188720fbef4`
- Evidence: `.scratch/github-pages/verification-02.md`
- Review: `.scratch/github-pages/review-02.md`
- Failed run: https://github.com/ivansiach0/ivansiacho/actions/runs/48384930279
- Upstream issue: https://github.com/actions/deploy-pages/issues/451

## Validation and limits

`npm run build` and `git diff --check` passed. YAML parsing and structural
assertions passed for job dependency, artifact names, upload scope, permissions,
and main guards. No website runtime code changed; unrelated working-tree edits
are excluded. Hosted success remains pending a new run after merge. This PR
mitigates the reported race; it does not claim a successful production deployment.

Independent review: Standards 0 findings; Spec 0 findings. Build explicitly has
Pages read permission for configuration; deployment alone has Pages write/OIDC.
