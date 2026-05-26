# Code Review Standard

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Code Review Standard defines the review expectations the Technical Lead should establish before engineering begins.

During `QA & Tech Details`, this standard helps identify what implementation work will require heightened review.

During `Development`, this standard defines how the Technical Lead reviews pull requests before an epic moves to `QA Testing`.

## Required Review Notes

The Technical Lead must document:

- Expected review owners or specialist reviewers where known.
- High-risk code areas.
- Security-sensitive changes.
- Data or migration-sensitive changes.
- Integration-sensitive changes.
- Performance-sensitive changes.
- Required test evidence for review.
- Documentation updates expected with the change.

## Epic Pull Request Review

When development work for an epic is complete, the Technical Lead must review the epic's pull requests before the epic moves to `QA Testing`.

The review must confirm:

- Each story or child artifact has a linked pull request, unless grouping was approved.
- Grouped pull requests clearly identify all included stories or child artifacts.
- Pull requests satisfy relevant acceptance criteria.
- Pull requests follow architecture and technical planning expectations.
- Required tests and verification evidence are present.
- Required documentation updates are present.
- Known risks, gaps, or deferred work are documented.

If the pull requests are good, the Technical Lead accepts them according to the project repository workflow.

## Code Review Quality Rules

Code review expectations must:

- Match the risk of the change.
- Identify areas where architecture, QA, security, data, or operations review may be needed.
- Make required evidence visible before implementation starts.
- Avoid treating approval as automatic or ceremonial.
- Avoid moving an epic to `QA Testing` without reviewing the required pull requests.

## Codex Workflow

When Codex supports code review planning, it must:

- Identify likely review risks from the epic and technical plan.
- Suggest review focus areas tied to acceptance criteria and architecture decisions.
- Avoid approving code on behalf of human reviewers.
- Preserve review expectations in the epic or technical planning artifact.
- Summarize actual review findings and avoid claiming acceptance that was not performed.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added Technical Lead pull request review before QA Testing. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Code Review Standard. |
