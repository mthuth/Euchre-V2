# Test Case Standard

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Test Case Standard defines how QA creates test cases that cover user stories and acceptance criteria.

## Required Artifact

The required artifact is a test case set, test matrix, or test management record linked from the epic.

## Required Test Case Fields

Each test case must include:

- Test case ID.
- Epic ID or link.
- User story ID or link.
- Acceptance criterion ID or reference.
- Title.
- Preconditions.
- Test data.
- Steps.
- Expected result.
- Test type.
- Priority or risk level.
- Automation candidate status.
- Regression candidate status.
- End-to-end candidate status.
- Owner.

## Coverage Matrix

QA must maintain a coverage matrix showing:

- Each user story.
- Each acceptance criterion.
- Related test cases.
- Coverage status.
- Known gaps.

Minimum coverage statuses:

- Covered.
- Partially covered.
- Not covered.
- Blocked.
- Not applicable.

## Test Case Quality Rules

Test cases must be:

- Executable by someone other than the author.
- Specific enough to produce pass or fail evidence.
- Linked to user stories and acceptance criteria.
- Clear about expected results.
- Updated when stories or acceptance criteria change.

## Codex Workflow

When Codex supports test case creation, it must:

- Generate test cases from documented stories and acceptance criteria.
- Include positive, negative, boundary, permission, validation, and regression cases where relevant.
- Mark inferred expected behavior as an assumption.
- Produce or update the coverage matrix.
- Flag user stories or acceptance criteria with no test coverage.
- Identify tests that should become regression or end-to-end tests after the epic reaches `Exit Amigos`.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added regression and end-to-end candidate fields. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Test Case Standard. |
