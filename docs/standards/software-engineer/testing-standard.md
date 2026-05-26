# Testing Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Testing Standard defines how developers add, update, and run tests for implementation work.

## Required Input

Before deciding test scope, the developer must review:

- Epic acceptance criteria.
- QA test strategy.
- QA test cases and coverage matrix.
- Technical Lead test automation expectations.
- Existing test patterns in the codebase.

## Test Requirements

Developers must add or update tests appropriate to the change, including one or more of:

- Unit tests.
- Component tests.
- Integration tests.
- API tests.
- End-to-end or workflow tests.
- Regression tests.
- Migration or data validation tests.
- Accessibility or performance checks where required by the epic.

## Test Quality Rules

Developer tests must:

- Map to acceptance criteria, user stories, defects, or technical risks.
- Be deterministic where possible.
- Use existing test utilities and project patterns.
- Cover meaningful edge cases and failure paths.
- Avoid brittle assertions that do not protect user or system behavior.
- Be runnable by another developer.

## Verification Evidence

Before requesting review, the developer must document:

- Tests added or updated.
- Tests run.
- Relevant command output summary.
- Known failures, skipped tests, or gaps.
- Manual verification performed, if any.

## Codex Workflow

When Codex supports testing, it must:

- Inspect existing test structure before adding tests.
- Prefer project-native test commands.
- Add focused tests based on implementation risk.
- Report tests that could not be run.
- Avoid claiming verification that was not performed.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Testing Standard. |

