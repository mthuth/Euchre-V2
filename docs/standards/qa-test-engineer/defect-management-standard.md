# Defect Management Standard

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Defect Management Standard defines how QA documents defects, test blockers, and quality risks discovered during test planning or execution.

During `QA Testing` and `Stage Testing`, failed tests that require development fixes must become defects.

## Required Defect Fields

Each defect must include:

- Defect ID.
- Epic ID or link.
- User story or acceptance criterion impacted.
- Title.
- Environment or context.
- Steps to reproduce.
- Actual result.
- Expected result.
- Severity.
- Priority.
- Evidence.
- Owner.
- Status.
- Target return status when fixed.

## Severity Levels

Use these severity levels unless a project defines a more specific scale:

- Critical: blocks release or core workflow, causes data loss, security exposure, or severe operational impact.
- High: major workflow or acceptance failure with no reasonable workaround.
- Medium: meaningful issue with workaround or limited impact.
- Low: minor defect, cosmetic issue, or non-blocking inconsistency.

## Defect Quality Rules

Defects must:

- Be reproducible or clearly marked as intermittent.
- Include enough evidence for engineering to investigate.
- Link to impacted acceptance criteria when known.
- Identify whether the defect blocks `Entry Amigos`, implementation, or release readiness.
- Identify whether the defect sends the epic back to `Development`.

## Codex Workflow

When Codex supports defect management, it must:

- Draft defect reports with clear expected and actual behavior.
- Avoid overstating severity without evidence.
- Link defects to stories, acceptance criteria, and test cases.
- Preserve defect decisions such as accepted risk, deferred, duplicate, or not reproducible.
- Create defects for failed regression or end-to-end tests in `Stage Testing`.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added QA Testing and Stage Testing defect handling expectations. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Defect Management Standard. |
