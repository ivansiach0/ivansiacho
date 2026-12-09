# 02 — Separate artifact upload from Pages deployment

**Status:** done
**Blocked by:** 01 — Publish the portfolio through GitHub Pages (done, merged PR #12)
**Specification:** [GitHub Pages](../spec.md)
**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/13 (draft, open)
**Branch:** fix/github-pages-02-artifact-handoff
**Review baseline:** 3c5e262f4969255428e52b1228e5f188720fbef4

## Problem
Run 48384930279 (attempt 2) built and uploaded successfully but deployment reported
no `github-pages` artifact. The run API lists an unexpired artifact with that name
(ID 16324588507). Upload and deploy ran immediately in the same job, matching the
artifact visibility race described in actions/deploy-pages#451.

## Acceptance criteria
- [x] Build/upload complete in a separate job before deployment starts.
- [x] Upload and deployment explicitly agree on `github-pages`.
- [x] Preserve main-only triggers, locked dependencies, dist-only upload and environment.
- [x] Restrict Pages write and OIDC permissions to the deployment job.
- [x] Validate configuration and review both axes; publish a separate draft PR.

## Verification boundary
Inspect workflow structure and the failed run's API metadata. Run the existing
build. Hosted success requires integration into main and a new workflow run;
merging and manually deploying are outside this fix.

## Comments
This is a corrective ticket within the approved deployment feature. It adds no
website behavior. Unrelated local navigation and comment changes remain excluded.

Implementation and review are complete; merge and hosted verification remain pending.
