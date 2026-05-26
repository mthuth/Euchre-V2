# Technical Debt Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Technical Debt Standard defines how the Technical Lead identifies, records, and manages known technical compromises.

## Required Debt Fields

Each technical debt item must include:

- Debt ID.
- Epic ID or link.
- Description.
- Reason the debt exists or may be introduced.
- Impact.
- Risk level.
- Affected system, component, or workflow.
- Recommended resolution.
- Owner.
- Target timing or disposition.

## Technical Debt Rules

Technical debt must be documented when:

- A short-term implementation choice creates future maintenance cost.
- A known quality gap is accepted.
- A workaround is chosen over the preferred design.
- A dependency or platform limitation affects the solution.
- Test, observability, or operational coverage is intentionally deferred.

## Codex Workflow

When Codex supports technical debt analysis, it must:

- Identify likely debt from the technical plan and architecture tradeoffs.
- Avoid labeling every imperfection as debt.
- Link debt items to business or technical impact.
- Preserve accepted debt decisions and follow-up actions.
- Flag undocumented compromises before the epic moves to `Entry Amigos`.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Technical Debt Standard. |

