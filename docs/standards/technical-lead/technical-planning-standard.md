# Technical Planning Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Technical Planning Standard defines how the Technical Lead turns an epic into a technically actionable delivery plan.

## Required Input

Technical planning must start from an epic in `QA & Tech Details`.

The epic should link:

- User stories.
- Acceptance criteria.
- BA requirements and business rules.
- UX flows and states.
- Architecture notes and ADRs.
- QA test strategy or coverage expectations.

## Required Artifact

The required artifact is a technical implementation plan or technical details section linked from the epic.

## Required Sections

The technical plan must include:

- Epic link and epic status.
- Implementation summary.
- Engineering task breakdown.
- Impacted systems and components.
- Data, API, integration, and configuration impacts.
- Dependencies.
- Sequencing notes.
- Test automation and verification expectations.
- Observability and operational considerations.
- Rollback or recovery considerations where relevant.
- Technical risks.
- Open questions.

## Engineering Task Breakdown

Tasks should be small enough to estimate, assign, implement, review, and test.

Each technical task should include:

- Task title.
- Purpose.
- Related user story or acceptance criterion.
- Expected code or configuration area.
- Dependencies.
- Test expectation.
- Review expectation.

## Entry Amigos Readiness

The technical plan is ready for `Entry Amigos` when:

- Engineers can understand the implementation path.
- Major dependencies and sequencing are visible.
- Testing expectations are aligned with QA.
- Known technical risks have owners or mitigation notes.
- Open questions are not hidden inside the plan.

## Codex Workflow

When Codex supports technical planning, it must:

- Inspect existing project structure before proposing tasks when a codebase is available.
- Map technical tasks back to stories and acceptance criteria.
- Identify missing architecture, UX, QA, or Product Owner decisions.
- Add technical details to the epic or linked artifact.
- Avoid creating fake certainty around unknown implementation details.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Technical Planning Standard. |

