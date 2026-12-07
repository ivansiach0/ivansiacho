# Professional chapters design notes

## Current stage

`grill-with-docs` is complete. The owner approved scene composition, content
structure, exact English copy, motion treatment, and the verification boundary.
The specification and approved ticket breakdown are published locally. All three
tickets are ready-for-agent; no runtime implementation has started.

## Approved scope

- Three consecutive vertical Professional chapters, after the Experience bridge.
- A distinct environment for each chapter within the established nighttime city:
  building plans and data for CrowdComfort via VanHack; building operations and
  systems for the earlier CrowdComfort period; international urban context for
  Huge's Google Pay project.
- Images are conceptual artwork, not real product screenshots.
- Each chapter presents company/contractual relationship, period, role, a short
  introduction, three contributions, and technology labels.
- The recent CrowdComfort period prioritizes interactive floor plans, AG Grid,
  and React modernization.
- The earlier CrowdComfort period prioritizes the SaaS frontend, styling
  migration, and state architecture.
- Huge prioritizes multi-country Google Pay delivery, configurable UI, and
  consistent styling.
- VanHack is the contractual relationship for the CrowdComfort assignment;
  Google Pay is a project delivered at Huge, not an employer.
- Claims remain grounded in the owner-supplied CV, without invented metrics.
- Expanded case studies, recreated interfaces, and full-site navigation remain
  separate features.
- Backgrounds use subtle scroll-linked zoom and fades while text stays in normal
  document flow. Mobile motion is lighter; reduced motion or constrained layouts
  present static, complete scenes.
- Verify all chapter content and visuals, reverse scroll, keyboard, contrast,
  mobile, enlarged text, image failure, TypeScript, and production build. Include
  regression checks for the existing Opening transition, Skip animation, and
  contact links.

## Design frontier

No unresolved design decisions remain. The owner approved the granularity,
dependency edges, execution order, and ticket-publication prompt.

## Published tickets

1. [CrowdComfort via VanHack](issues/01-build-crowdcomfort-via-vanhack-chapter.md):
   no blockers; the first implementation frontier.
2. [CrowdComfort](issues/02-build-crowdcomfort-chapter.md): blocked by ticket 01.
3. [Huge / Google Pay](issues/03-build-huge-google-pay-chapter.md): blocked by
   ticket 01, without an invented dependency on ticket 02.

Execute one ticket at a time in the approved order 01 → 02 → 03, each with its
own branch, verification, two-axis review, and PR. Keep parent specification
status separate from ticket progress. Ticket publication does not begin runtime
implementation or create Git branches/PRs by itself.
