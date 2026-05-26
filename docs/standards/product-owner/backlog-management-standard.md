# Backlog Management Standard

## Document Control

- Version: 0.6.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Backlog Management Standard defines how Product Owners create, prioritize, maintain, and approve backlog items in the Codex SDLC.

The backlog is the delivery team's source of truth for what should be worked on next and why it matters.

## Applies To

This standard applies to:

- Product backlogs.
- Project backlogs.
- Feature backlogs.
- Technical work that competes for product capacity.
- Defects, risks, and enhancements that require Product Owner prioritization.

## Required Artifact

The required artifact is a prioritized backlog in a durable system or file. The backlog may live in a project management tool, spreadsheet, markdown file, issue tracker, or repository, but it must be accessible to the delivery team.

Epics are the primary Product Owner handoff artifact for larger work. Epics must contain their acceptance criteria directly on the epic, even when supporting requirements, research, or design artifacts are linked elsewhere.

## Backlog Item Types

The backlog may include:

- Epic.
- Feature.
- User story.
- Defect.
- Technical enablement item.
- Research spike.
- Risk reduction item.
- Documentation item.
- Operational readiness item.

Each item type should be labeled clearly.

## Required Backlog Fields

Each backlog item must include:

- Unique identifier.
- Title.
- Item type.
- Business value or reason.
- User or stakeholder served.
- Description.
- Acceptance criteria or link to acceptance criteria.
- Priority.
- Status.
- Owner.
- Dependencies.
- Date created.
- Date last updated.

When applicable, include:

- Estimate.
- Target release.
- Risk level.
- Relevant requirement, decision, or design link.
- Notes on scope exclusions.

## Epic Status Rules

Epics must use these initial statuses:

- Backlog: shell idea captured for future consideration.
- Discovery: Product Owner is actively shaping business value, users, scope, priority, and acceptance criteria.
- UX & Tech Design: ready for Business Analyst, UX / UI Designer, and Solution Architect work to begin concurrently.
- QA & Tech Details: BA, UX, and Solution Architect work is complete enough for QA and Technical Lead work to begin concurrently.
- Entry Amigos: all relevant roles review the full epic details for gaps and request revisions as needed.
- Ready for PI: all Entry Amigos review gaps are resolved and the epic is available for developer pickup.
- Development: a developer has picked up the epic and is actively implementing the work.
- QA Testing: development pull requests have been accepted and the epic is ready for QA test execution.
- Exit Amigos: epic-level QA testing has passed and Product Owner acceptance review is ready.
- Stage Testing: Product Owner acceptance has passed and QA runs regression and end-to-end testing.

Additional statuses will be defined in future SDLC versions.

## Priority Rules

Priority must be explicit. Product Owners should prioritize using a consistent method, such as:

- Business value.
- User impact.
- Risk reduction.
- Regulatory or compliance need.
- Revenue impact.
- Cost of delay.
- Dependency sequencing.
- Learning value.

Priority cannot be based only on who requested the work most recently or most loudly.

## Minimum Priority Levels

Use these priority levels unless a project defines a more specific scale:

- P0: Required immediately to protect production, compliance, security, revenue, or critical delivery.
- P1: Required for the next committed release or business milestone.
- P2: Important but not required for the next committed release.
- P3: Useful enhancement, optimization, or future consideration.

## Definition of Ready

A backlog item is ready for delivery planning when:

- The business reason is clear.
- The desired user or stakeholder outcome is clear.
- Acceptance criteria are present.
- Dependencies are identified.
- Major unknowns are resolved or captured as spikes.
- The item is small enough to estimate, sequence, and review.
- The Product Owner has confirmed that the item still matters.

An epic is ready to enter `UX & Tech Design` when it satisfies the entry criteria in the [Epic Lifecycle Standard](../epic-lifecycle-standard.md).

## Refinement Expectations

Backlog refinement must:

- Clarify requirements and acceptance criteria.
- Split overly large items.
- Remove duplicate or stale items.
- Reprioritize based on new information.
- Convert uncertainty into research spikes where needed.
- Identify cross-role review needs.
- Preserve rationale for meaningful priority changes.

## Codex Backlog Workflow

When Codex helps manage a backlog, it must:

- Keep backlog changes durable in the approved project artifact or system.
- Summarize proposed additions, removals, splits, and priority changes before they are treated as final.
- Preserve the reason for major priority changes.
- Flag items that do not meet the Definition of Ready.
- Avoid silently deleting backlog items; mark them deferred, rejected, duplicate, or replaced unless the Product Owner explicitly asks for deletion.
- Keep business work, technical work, defects, and research items distinguishable.

## Backlog Review Cadence

The Product Owner should review the backlog:

- Before sprint or iteration planning.
- Before release planning.
- After major stakeholder decisions.
- After production incidents or critical defects.
- When new constraints, deadlines, or dependencies emerge.

## Quality Bar

The backlog is healthy when:

- The top-priority items are ready for delivery planning.
- Each item has a visible business reason.
- Items are sized and sequenced well enough for the team to act.
- Stale, duplicate, or unclear items are regularly cleaned up.
- Technical and operational work are visible rather than hidden.
- Priority reflects current product goals.

## Not Done If

Backlog management is not done if:

- The backlog exists only in conversation.
- The next work items lack acceptance criteria.
- Priority is ambiguous.
- Dependencies are hidden.
- Old items remain without review or disposition.
- Codex changes backlog scope without Product Owner review.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.6.0 | 2026-05-25 | Codex | Added Exit Amigos and Stage Testing statuses. |
| 0.5.0 | 2026-05-25 | Codex | Added QA Testing status after Technical Lead PR acceptance. |
| 0.4.0 | 2026-05-25 | Codex | Added Ready for PI and Development epic statuses. |
| 0.3.0 | 2026-05-25 | Codex | Added QA & Tech Details and Entry Amigos epic statuses. |
| 0.2.0 | 2026-05-25 | Codex | Added document control, epic acceptance criteria rule, and initial epic statuses. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Backlog Management Standard. |
