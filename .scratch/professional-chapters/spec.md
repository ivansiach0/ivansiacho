# Professional Chapters

**Status:** ready-for-agent

## Problem Statement

The portfolio introduces Ivan and demonstrates a cinematic Opening transition,
but the Experience bridge currently ends before a recruiter can evaluate the
professional work behind that positioning. The recruiter needs concise, credible
evidence of relevant frontend engineering experience, without having to complete
more animations or read a long case study.

## Solution

Continue after the existing Experience bridge with three consecutive vertical
Professional chapters, newest first. Each combines approved English content with
a distinct conceptual environment in the established nighttime city identity.
Subtle zoom and fades affect the background as the visitor scrolls; chapter text
stays readable in normal document flow.

The chapters cover CrowdComfort via VanHack, earlier CrowdComfort work, and
Huge's Google Pay project. Each presents the company/contractual relationship,
period, historical role, introduction, three contributions, and technology labels.
The [approved English copy](copy-draft.md) is the content source of truth.

## User Stories

1. As a recruiter, I want the portfolio to continue after Selected experience, so that I can evaluate the work behind Ivan's introduction.
2. As a recruiter, I want the three Professional chapters in reverse chronological order, so that I encounter the most recent relevant experience first.
3. As a recruiter, I want each chapter's company, period, and historical role to be clear, so that I can understand Ivan's actual employment experience.
4. As a recruiter, I want VanHack identified as the contractual relationship for the CrowdComfort assignment, so that I do not mistake it for a separate product engagement.
5. As a recruiter, I want Google Pay identified as a project delivered at Huge, so that the portfolio does not imply direct employment at Google.
6. As a recruiter, I want a short introduction and three contributions per chapter, so that I can scan relevant evidence efficiently.
7. As a recruiter, I want the recent CrowdComfort chapter to explain floor plans, AG Grid work, and React modernization, so that I can assess complex UI and platform evolution experience.
8. As a recruiter, I want the earlier CrowdComfort chapter to explain the SaaS frontend, styling migration, and state architecture, so that I can assess sustained product engineering experience.
9. As a recruiter, I want the Huge chapter to explain multi-country delivery, configurable UI, and styling, so that I can assess international brand experience.
10. As a recruiter, I want technology labels grounded in the CV, so that I can assess technical fit without unsupported stack attribution.
11. As a recruiter, I want claims without invented metrics or outcomes, so that the content remains credible.
12. As an English-speaking recruiter, I want the complete chapter content in English, so that I can evaluate it without translation.
13. As a visitor, I want distinct environments within one consistent nighttime city, so that each professional period feels like part of a coherent visual journey.
14. As a visitor, I want conceptual artwork clearly distinguished from product screenshots, so that the presentation does not misrepresent client deliverables.
15. As a visitor, I want subtle background zoom and fades linked to scroll, so that the journey remains cinematic and responsive to my pace.
16. As a reader, I want text to advance in normal document flow, so that animation never traps or clips professional information.
17. As a visitor scrolling upward, I want background progression to reverse coherently, so that revisiting a chapter does not leave stale visual states.
18. As a mobile visitor, I want a readable stacked composition and lighter motion, so that the same evidence is practical to review on a phone.
19. As a visitor who prefers reduced motion, I want complete static scenes, so that professional information is available without zoom or fades.
20. As a visitor on a short screen or with enlarged text, I want complete content in normal flow, so that all contributions and technology labels remain reachable.
21. As a keyboard or screen reader user, I want meaningful headings and lists in reading order, so that I can navigate the chapters without animation or a pointer.
22. As a visitor, I want sufficient text contrast over the artwork, so that cinematic presentation does not compete with reading.
23. As a visitor whose image request fails, I want all chapter content to remain readable, so that decorative assets do not gate professional information.
24. As a recruiter, I want the existing contact links to remain usable through the longer page, so that I can act when a chapter establishes fit.
25. As a visitor, I want the existing Opening transition and Skip animation destination to keep working, so that the new content does not break the journey into Selected experience.
26. As a visitor resizing or changing motion preference, I want chapter behavior to adapt cleanly, so that no duplicated artifacts or hidden content appear.
27. As the portfolio owner, I want each ticket independently reviewable and demoable, so that professional chapters can be added one at a time through their own branches and PRs.

## Implementation Decisions

### Content and attribution

- Use the approved English copy without introducing new visible claims, invented
  metrics, editorial slogans, or unapproved contribution changes.
- Present the three chapters in this order:
  1. CrowdComfort via VanHack — Software Developer — Jan 2024 to Sep 2026.
  2. CrowdComfort — Software Engineer — Jan 2020 to Dec 2023.
  3. Huge / Google Pay — Web Engineer — Jan 2018 to Dec 2019.
- Preserve the distinction between a historical role and the Opening's target-role
  professional headline.
- Use exactly three approved contribution items per chapter and the approved
  technology labels. Do not attribute an unspecified agent, API, or floor-plan
  technology based only on a general skills list.
- Render contributions as real lists, with company and role/period information
  clearly associated with the corresponding chapter.

### Composition and artwork

- Add the chapters after the Experience bridge, outside its bounded, pinned
  Opening stage. Preserve the bridge's heading, copy, skip destination, and focus
  behavior.
- Give each chapter a distinct conceptual environment within the established
  nighttime city palette and illustration style:
  - Recent CrowdComfort: building plans, buildings, and operational data.
  - Earlier CrowdComfort: building systems and operations.
  - Huge: international urban context supporting the Google Pay engagement.
- Artwork may suggest these themes but must not impersonate a real product UI,
  client screenshot, or supplied client asset. Expanded recreated interfaces
  belong to a later feature.
- Keep a concise visible conceptual-artwork disclosure. Treat decorative images
  appropriately for assistive technology rather than duplicating the chapter text.
- Use project-local, optimized delivery assets. Preserve a readable surface when
  any artwork fails; no loading sequence should gate the content.
- Keep the original Opening artwork and its independent layers intact.

### Motion and responsive behavior

- Keep React, Vite, TypeScript, GSAP/ScrollTrigger, and vanilla-extract.
- Apply subtle zoom and fades to chapter backgrounds only, coordinated with
  native scroll. Keep professional text in normal document flow and fully legible.
- Do not pin the chapter text, intercept wheel/touch input, or require a fixed
  amount of scrolling to unlock its contributions.
- Reverse background progression naturally when scrolling upward. Prevent stale
  imagery, exposed image edges, or overlap that obscures another chapter's text.
- Use lighter motion on mobile. When reduced motion is preferred or the viewport
  and text size make the animated composition unsuitable, use complete static
  scenes and normal scrolling.
- Respond to viewport, orientation, content-size, and motion-preference changes.
  Scope listeners and animation cleanup so remounts and rebuilds do not duplicate
  effects or leave inline styles hiding the content.
- Keep chapter motion separate from the existing Opening transition lifecycle;
  avoid replacing the first feature with a general scene engine.
- Reuse a focused chapter presentation for the three approved records where it
  reduces meaningful duplication. Do not build speculative content infrastructure.

### Accessibility and existing behavior

- Preserve one main landmark and the existing primary heading. Use a logical
  subordinate heading hierarchy for the new Professional chapters.
- Maintain readable typography, visible keyboard focus, and text contrast of
  at least 4.5:1 for normal text and 3:1 for qualifying large text.
- Preserve existing email and LinkedIn destinations and their target sizes. Keep
  the contact header usable in sticky and normal-flow modes on the extended page.
- Do not create placeholder chapter/case-study controls or links to unfinished
  content. Full-site navigation remains a separate feature.
- Do not move focus merely because a visitor scrolls through a chapter. Preserve
  focused controls and their visibility when the layout changes.
- Keep Skip animation directed to the existing Selected experience heading rather
  than silently changing it to a later professional period.

### Delivery

- Complete one ticket at a time, using one branch and one PR per ticket against
  the current main base. Record the review fixed point before implementation.
- Include that ticket's artwork, content, motion, static alternatives, browser
  checks, TypeScript/build validation, and two-axis review in its delivery.
- Keep project artifacts, commit messages, and PR text in English. Chat remains
  in Spanish. Do not deploy or merge PRs automatically.

## Testing Decisions

- The owner approved reuse of the rendered-browser behavior boundary, supported
  by TypeScript and the production build. No new internal testing seam is required.
- Follow the existing Opening and Opening transition evidence approach. Verify
  actual reading, scrolling, focus, and responsive behavior rather than component
  shapes, CSS class names, or GSAP calls.
- Check the exact approved role, period, introduction, contributions, technology
  labels, and contractual/project attribution for each delivered chapter.
- Check progression from the Experience bridge through the delivered chapters,
  their order, and complete access to text in both scroll directions.
- Inspect backgrounds at entry, middle, and exit. Confirm restrained zoom/fades,
  alignment, conceptual disclosure, readable surfaces, and absence of exposed edges.
- Verify desktop, mobile at 320 CSS pixels, typical mobile, and short landscape,
  including text at 200%, wrapping, overflow, and content reachability.
- Verify keyboard order, heading/list semantics, focus visibility, and contact
  usability at the beginning, middle, and end of the extended page.
- Verify reduced-motion/static output and live preference/viewport changes where
  supported. Record any simulation method or unavailable platform controls honestly.
- Verify image-failure fallbacks and repeated traversal/remount behavior without
  duplicated animation artifacts or runtime errors.
- Recheck the existing Opening's initial, intermediate, final, reverse, and skip
  states after extending the page. Confirm unchanged skip destination and contact.
- Run TypeScript and a production build, then smoke-test the served result.
- Record browser evidence and verification limits; do not imply cross-browser or
  screen reader certification from a single environment.
- Review each ticket against its own delivery subset of this specification. A
  staged ticket is not required to deliver chapters assigned to later tickets.

## Out of Scope

- Expanded case studies, detailed technical decisions, recreated client interfaces,
  or interactive demonstrations of the professional products.
- Additional employers, new biography sections, unapproved professional claims,
  invented metrics, or invented technology attribution.
- Full-site navigation, chapter indexes, CV downloads, and GitHub presentation.
- New routing, CMS, backend services, forms, analytics, authentication, or a
  reusable scene engine.
- WebGL, shaders, video, sound, loading gates, and automatic animation intros.
- External hosting/domain configuration and automatic PR merging.

## Further Notes

- The existing Opening and its transition were delivered through merged PRs #1
  and #2. The current feature extends their completed behavior.
- The copy was approved in chat before this specification was written. Its source
  is the owner-supplied CV:
  https://docs.google.com/document/d/1ABMRRrK59hPoNTjDXYETL8_buOsAeNZbc3Nrjo4mzzU
- This feature can be delivered chapter by chapter. The first complete chapter
  may establish shared presentation needed by the remaining two; each later
  chapter still includes its own content, environment, behavior, and verification.
- Real dependency edges should reflect shared implementation prerequisites,
  while the owner's one-ticket-at-a-time rule controls execution order.
- The full feature is complete when all three approved chapters are delivered
  and reviewed. No runtime chapter implementation exists at publication.
