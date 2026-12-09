# GitHub Pages publication

**Status:** ready-for-agent

## Problem
The portfolio has no repeatable GitHub Pages deployment and runtime artwork URLs
assume hosting at the domain root.

## Approved scope
The user approved the previously proposed GitHub Pages configuration and requested
its implementation in a separate PR with a descriptive body. One vertical slice
covers the repository subpath, assets, deployment workflow, and setup instructions.

## Requirements
1. Build for `/ivansiacho/` and preserve fragment-based section navigation.
2. Load Opening and Professional chapter artwork, favicon, CSS, and JS under that path.
3. Install locked dependencies, typecheck/build, and publish only `dist` through GitHub Actions on main pushes or manual runs from main.
4. Document the required Pages source setting and preview/public URLs.
5. Preserve unrelated local navigation and animation-comment changes outside the PR.

## Testing boundary
Run a production build and verify HTML, CSS, JavaScript and all referenced artwork
paths through a local subpath preview. Review workflow permissions and triggers.
Actual hosted deployment requires merging and enabling GitHub Actions as the Pages
source; neither action is part of this PR.

## Out of scope
Custom domains, new animation/content, automatic merging, repository settings changes,
and a new automated browser test suite.
