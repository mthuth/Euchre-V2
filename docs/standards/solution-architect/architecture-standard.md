# Architecture Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Architecture Standard defines how Solution Architects document the technical approach for an epic.

## Required Input

Architecture work must start from an epic in `UX & Tech Design`.

The architect should also use BA requirements and UX artifacts as they become available.

## Required Artifact

The required artifact is a solution architecture note or architecture section linked from the epic.

## Required Sections

Architecture documentation must include:

- Epic link and epic status.
- Architecture summary.
- Systems or components impacted.
- Proposed solution approach.
- Data flow or sequence notes.
- Dependencies.
- Constraints.
- Risks and tradeoffs.
- Open technical questions.
- Decisions required.

## Quality Rules

Architecture must:

- Align with the epic acceptance criteria.
- Respect existing project architecture unless there is a documented reason to change it.
- Make major tradeoffs visible.
- Identify security, data, integration, operations, and performance implications.
- Be specific enough for engineering planning.

## Codex Workflow

When Codex supports architecture work, it must:

- Inspect existing architecture and codebase conventions when available.
- Avoid proposing new platforms or patterns without reason.
- Capture assumptions separately from decisions.
- Link architecture notes back to the epic.
- Identify questions for Product Owner, BA, UX, security, data, or platform roles as needed.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Architecture Standard. |

