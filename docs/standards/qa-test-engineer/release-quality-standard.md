# Release Quality Standard

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Release Quality Standard defines how QA summarizes quality readiness and risk.

During `QA & Tech Details`, this standard is used to identify whether the epic has enough test coverage and quality evidence to move to `Entry Amigos`.

During `QA Testing`, this standard is used to determine whether epic-level testing passed and whether the epic can move to `Exit Amigos`.

During `Stage Testing`, this standard is used to summarize regression and end-to-end test execution.

## Required Artifact

The required artifact is a QA readiness summary linked from the epic.

## Required Sections

The QA readiness summary must include:

- Epic link and epic status.
- Coverage summary.
- User stories covered.
- Acceptance criteria covered.
- Test cases created.
- Automation candidates.
- Test data needs.
- Known gaps.
- Quality risks.
- Defects or blockers.
- QA recommendation.

For `QA Testing`, the summary must also include:

- Epic-level tests executed.
- Pass/fail result.
- Failed tests.
- Blocked tests.
- Defects created.
- Recommendation to move to `Exit Amigos` or return to `Development`.

For `Stage Testing`, the summary must also include:

- Regression tests executed.
- End-to-end tests executed.
- Build identifier when available.
- Pass/fail result.
- Defects created for failed tests.

## QA Recommendation Values

Use these recommendation values:

- Ready for Entry Amigos.
- Ready for Exit Amigos.
- Ready for Stage Testing.
- Ready with risks.
- Not ready.

For `Ready with risks` or `Not ready`, QA must document the risks, owners, and recommended next action.

## Codex Workflow

When Codex supports release quality or QA readiness work, it must:

- Summarize documented coverage rather than assuming coverage.
- Identify missing test cases or unmapped acceptance criteria.
- Keep QA recommendations separate from Product Owner approval.
- Link the readiness summary back to the epic.
- Avoid moving an epic forward without documented test execution evidence.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added QA Testing, Exit Amigos, and Stage Testing quality summaries. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Release Quality Standard. |
