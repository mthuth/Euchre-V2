# QA / Test Engineer Standards

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

These standards define how the QA / Test Engineer works from epics in `QA & Tech Details`, `QA Testing`, `Exit Amigos`, and `Stage Testing`.

QA ensures there are test cases to cover all user stories, Product Owner acceptance criteria, business rules, and material risk areas before the epic moves to `Entry Amigos`.

QA also validates epic test execution in `QA Testing`, performs regression and end-to-end test impact analysis in `Exit Amigos`, and runs regression and end-to-end tests in `Stage Testing`.

## Standards Included

- [Test Strategy Standard](test-strategy-standard.md)
- [Test Case Standard](test-case-standard.md)
- [Regression and End-to-End Testing Standard](regression-and-end-to-end-testing-standard.md)
- [Defect Management Standard](defect-management-standard.md)
- [Release Quality Standard](release-quality-standard.md)

## QA Done Criteria

QA work for an epic is done when:

- Every user story has mapped test coverage.
- Every Product Owner acceptance criterion has mapped test coverage.
- Business rules and meaningful edge cases have mapped test coverage.
- Test data needs are documented.
- Automation candidates are identified.
- Coverage gaps, risks, and dependencies are visible.
- QA artifacts are linked from the epic.
- Epic-level QA testing passes before the epic moves to `Exit Amigos`.
- Regression and end-to-end test impacts are reviewed before the epic moves to `Stage Testing`.
- Regression and end-to-end tests are run when the epic reaches `Stage Testing`.
- Defects are created for failed stage regression or end-to-end tests.

## Codex Usage Expectations

When supporting QA, Codex must:

- Start from the epic, user stories, acceptance criteria, BA requirements, UX states, and architecture notes.
- Create durable test artifacts instead of chat-only test ideas.
- Map test cases back to user stories and acceptance criteria.
- Identify missing or untestable acceptance criteria.
- Avoid claiming test coverage exists unless it is documented.
- Avoid claiming tests passed unless execution evidence exists.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added QA Testing, Exit Amigos, Stage Testing, and regression/end-to-end responsibilities. |
| 0.1.0 | 2026-05-25 | Codex | Created initial QA / Test Engineer standards package. |
