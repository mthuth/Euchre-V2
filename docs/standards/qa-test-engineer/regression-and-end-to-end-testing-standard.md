# Regression and End-to-End Testing Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Regression and End-to-End Testing Standard defines how QA identifies, creates, updates, and executes regression and end-to-end tests.

Regression tests and end-to-end tests are executed every time a build is created.

## Applies To

This standard applies when:

- An epic reaches `Exit Amigos`.
- An epic reaches `Stage Testing`.
- A build is created.
- A defect fix changes behavior covered by regression or end-to-end tests.

## Exit Amigos Impact Analysis

When an epic reaches `Exit Amigos`, QA must examine the epic relative to all other epics that have reached at least `Exit Amigos`.

QA must determine whether the epic:

- Changes an existing user workflow.
- Adds a new user workflow.
- Changes a shared component, API, integration, or data flow.
- Changes a business rule used by other epics.
- Changes permissions, validation, calculations, notifications, reports, or audit behavior.
- Introduces risk to previously accepted epic behavior.

## Required Artifact

QA must create or update a regression and end-to-end impact analysis linked from the epic.

The artifact must include:

- Epic link.
- Related epics reviewed.
- Regression tests needed.
- End-to-end tests needed.
- Existing tests to update.
- Tests explicitly not needed, with rationale.
- Automation candidates.
- Owner.
- Status.

## Test Creation Rules

QA must create or request new regression or end-to-end tests when:

- A user-critical workflow could be broken by future changes.
- Multiple epics interact in a shared flow.
- A business rule affects more than one story, feature, or user path.
- Integration or data-flow behavior must remain stable across builds.
- A prior defect should be prevented from recurring.

## Stage Testing Rules

Every time an epic is marked `Stage Testing`, QA must:

- Run regression tests.
- Run end-to-end tests.
- Record execution evidence.
- Create defects for failures.

If regression or end-to-end tests fail, the epic must not be treated as stage-passed.

## Build Validation Rules

Regression tests and end-to-end tests are executed every time a build is created.

Build validation must record:

- Build identifier.
- Tests executed.
- Pass/fail result.
- Defects created.
- Known skipped or blocked tests.
- QA owner.

## Codex Workflow

When Codex supports regression or end-to-end testing work, it must:

- Compare the epic to other epics that have reached at least `Exit Amigos` when those artifacts are available.
- Identify likely cross-epic workflow, integration, data, or business-rule impacts.
- Avoid claiming regression coverage exists without a durable test artifact.
- Create or update the impact analysis as a durable artifact.
- Create defects for failed regression or end-to-end tests when requested or when the workflow requires it.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial regression and end-to-end testing standard. |

