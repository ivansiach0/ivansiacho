# 02: Build the CrowdComfort chapter

**Specification:** [Professional Chapters](../spec.md)

**Approved copy:** [CrowdComfort](../copy-draft.md#crowdcomfort)

**What to build:** A complete Professional chapter covering Ivan's earlier
CrowdComfort work, following the recent CrowdComfort via VanHack chapter. Present
the approved SaaS frontend, styling migration, and state-architecture evidence
with its own conceptual environment, motion/static behavior, and verification.

**Blocked by:** 01 — Build the CrowdComfort via VanHack chapter; its shared
presentation must be available in the current main base before implementation.

**Status:** done

**Branch:** `feat/professional-chapters-02-crowdcomfort`

**Review baseline:** `a7e489dc725f77bd9fbfaf61e1aa9896e2baadca` (current `origin/main`, including merged PR #3).

- [x] The chapter follows CrowdComfort via VanHack in reverse chronological order, outside the bounded Opening stage, with all content in normal document flow.
- [x] Display CrowdComfort, Software Engineer, Jan 2020 – Dec 2023, the exact approved introduction, and all three approved contributions.
- [x] Present the SaaS frontend integrated with Python/Flask, the Material UI styling migration, and MobX state management without adding unapproved outcomes or metrics.
- [x] Display the exact approved React, TypeScript, MUI, MobX, and Python / Flask technology labels.
- [x] Add a distinct original environment suggesting building systems and operations, consistent with the nighttime city identity and visibly identified as conceptual artwork.
- [x] Reuse the established chapter presentation and shared behavior; keep company, period, role, contributions, and artwork correctly associated with this chapter.
- [x] Subtle background zoom and fades follow native scroll and reverse coherently, without trapping text or obscuring the adjacent chapter.
- [x] Preserve complete static alternatives for reduced motion and constrained layouts, lighter mobile motion, and clean adaptation to size/preference changes.
- [x] Maintain semantic headings/lists, contrast, visible focus, complete text reflow, keyboard usability, and a readable image-failure fallback.
- [x] Preserve the prior chapter's content and visual behavior and the existing Opening transition, skip destination/focus, and contact links.
- [x] Verify this chapter and its boundaries with adjacent delivered content on desktop, 320px and typical mobile, short landscape, and 200% text; include reverse scroll, preference changes, image failure, and lifecycle checks with recorded limits.
- [x] TypeScript and the production build pass, with a smoke check of the served build.
- [x] Complete Standards and Spec reviews against the recorded base, resolving actionable findings within this ticket's delivery subset.
- [x] Publish this ticket through its own branch and PR against main, recording the URL locally without automatically merging.

## Comments

The owner approved execution order 01 → 02 → 03. Ticket 01 is a real prerequisite
because it establishes the shared chapter presentation and its integration into
the page. This ticket does not require the Huge chapter, expanded cases, recreated
client interfaces, navigation, CV downloads, or deployment.

Implementation evidence: [verification](../verification-02.md).
Independent Standards and Spec reviews: [review](../review-02.md), both 0 findings.
Local acceptance and remote publication are complete. The PR remains open as a draft; no merge was performed.

**Pull request:** https://github.com/ivansiach0/ivansiacho/pull/4
