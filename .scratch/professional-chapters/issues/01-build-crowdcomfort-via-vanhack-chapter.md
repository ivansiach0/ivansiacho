# 01: Build the CrowdComfort via VanHack chapter

**Specification:** [Professional Chapters](../spec.md)

**Approved copy:** [CrowdComfort via VanHack](../copy-draft.md#crowdcomfort-via-vanhack)

**What to build:** A complete first Professional chapter after the Experience
bridge, letting recruiters assess Ivan's recent CrowdComfort assignment through
VanHack. Combine the approved professional content with original conceptual
artwork, restrained background motion, and accessible static alternatives.
Establish the focused chapter presentation that the next two tickets will reuse.

**Blocked by:** None (can start immediately).

**Status:** done

**Branch:** `feat/professional-chapters-01-crowdcomfort-via-vanhack`

**Review baseline:** `e0191060697ba146c506df84679e76266ccaeb21` (current `origin/main`).

- [x] The chapter follows the existing Experience bridge, outside the bounded Opening stage, and leads naturally to the existing footer without placeholders for later chapters.
- [x] Display CrowdComfort via VanHack, Software Developer, Jan 2024 – Sep 2026, the exact approved introduction, and all three approved contributions.
- [x] Clearly identify VanHack as the contractual relationship for the CrowdComfort assignment, preserving the approved attribution and avoiding invented metrics or outcomes.
- [x] Display the approved React, Hooks, and AG Grid technology labels without attributing unverified technologies to the work.
- [x] Original project-local artwork suggests building plans, buildings, and operational data within the existing nighttime city identity. A visible conceptual-artwork disclosure distinguishes it from a real product screenshot.
- [x] Background zoom and fades follow native scroll and reverse coherently. Chapter text remains legible and reachable in normal document flow, without pinning or scroll interception.
- [x] Mobile uses a readable composition and lighter motion. Reduced-motion and constrained-layout alternatives retain complete static content and artwork.
- [x] Viewport, text-size, and preference changes clean up or rebuild effects without duplicate artifacts, hidden text, or focus loss.
- [x] Semantic headings and contribution lists, readable typography, required contrast, visible focus, and keyboard access meet the specification.
- [x] The chapter remains readable when its artwork fails, without a loading gate or broken controls.
- [x] Existing Opening artwork, transition states, reversal, Skip animation destination/focus, and email/LinkedIn behavior remain correct on the extended page.
- [x] Establish shared presentation only for the approved chapter fields and behavior; introduce no general scene engine, CMS, or future-feature placeholders.
- [x] Verify rendered entry/middle/exit states, reverse scroll, desktop, 320px and typical mobile, short landscape, 200% text, static alternatives, contact/focus, image failure, and lifecycle cleanup; record evidence and environment limitations.
- [x] TypeScript checking and the production build pass, and the served build is smoke-tested at the agreed browser boundary.
- [x] Standards and Spec reviews are completed against a recorded fixed-point commit, with actionable findings resolved for this ticket's delivery subset.
- [x] Publish the implementation through its own branch and PR against main, recording the URL locally without automatically merging.

## Comments

The owner approved the three-ticket breakdown and reviewed the publication prompt.
This ticket delivers only the recent CrowdComfort chapter and the shared
presentation needed by tickets 02 and 03. The remaining chapter content and
artwork are not acceptance requirements for this PR.

Execute this ticket first. Subsequent branches must have its shared presentation
available in the current main base before reusing it. Expanded case studies,
recreated client interfaces, navigation, CV downloads, and deployment remain out
of scope.

Implementation and browser evidence: [verification](../verification-01.md).
Two-axis review: [review](../review-01.md). Local acceptance and remote publication are complete. PR remains open as a draft; no merge was performed.

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/3
