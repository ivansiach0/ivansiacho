# Artifact handoff verification

## Diagnosis
- Failed run: https://github.com/ivansiach0/ivansiacho/actions/runs/48384930279
- Attempt 2, revision `3c5e262f4969255428e52b1228e5f188720fbef4`.
- GitHub API: build and upload steps succeeded; deploy failed immediately after upload.
- Run artifacts API lists unexpired `github-pages` artifact ID `16324588507`,
  size 3,540,096 bytes. Thus the artifact was not missing from the completed run.
- This matches the reported upload/deploy lookup race:
  https://github.com/actions/deploy-pages/issues/451
- Full job log retrieval was unavailable (redirect returned HTTP 401); diagnosis
  uses step and artifact API metadata, the user's error, and the upstream report.

## Local checks
- `npm run build`: passed, including typecheck.
- `git diff --check`: passed.
- Parsed workflow YAML with Ruby's standard YAML parser and asserted: deploy
  needs build, matching explicit artifact names, dist-only upload, Pages/OIDC
  write permissions limited to deploy, main-ref guards on both jobs. Passed.
- Build has explicit contents/Pages read permissions for checkout/configuration;
  Pages write and OIDC permissions remain exclusive to deploy.
- Upload now finishes in an earlier job, as recommended in the upstream report.

## Limits
The separate-job arrangement mitigates the reported artifact visibility race;
it does not prove a hosted deployment has succeeded. A new run after merge is
required. No repository setting changes, reruns, manual deployments, or merge
were performed. No app runtime code changed.
