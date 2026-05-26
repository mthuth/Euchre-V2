# Test Strategy Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Test Strategy Standard defines how QA determines the right test approach for an epic.

## Required Input

QA strategy work must start from an epic in `QA & Tech Details`.

The epic should link:

- User stories.
- Acceptance criteria.
- BA requirements and business rules.
- UX flows and states.
- Architecture and non-functional requirements.

## Required Artifact

The required artifact is a test strategy or test plan linked from the epic.

## Required Sections

The test strategy must include:

- Epic link and epic status.
- Testing scope.
- Out-of-scope testing.
- User stories covered.
- Acceptance criteria covered.
- Test levels needed, such as unit, integration, API, UI, end-to-end, regression, performance, accessibility, or security.
- Test data needs.
- Environments or dependencies.
- Automation approach.
- Manual testing approach.
- Risks and coverage gaps.
- Open questions.

## Quality Rules

The test strategy must:

- Trace to user stories and acceptance criteria.
- Cover primary workflows, alternate workflows, error paths, and edge cases.
- Identify non-functional testing needs where relevant.
- Identify which tests should be automated and which can remain manual.
- Make untestable or ambiguous requirements visible.

## Codex Workflow

When Codex supports test strategy work, it must:

- Read the epic and linked BA, UX, and architecture artifacts before drafting.
- Build the strategy from documented requirements, not assumptions.
- Flag missing stories, missing acceptance criteria, and unclear expected behavior.
- Link the strategy back to the epic.
- Avoid claiming quality readiness without documented coverage.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Test Strategy Standard. |

