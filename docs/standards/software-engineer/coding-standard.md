# Coding Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Coding Standard defines how developers implement code changes from epics in `Development`.

## Required Input

Before coding, the developer must review:

- Epic acceptance criteria.
- User stories.
- Dependencies and sequencing notes.
- BA requirements and business rules.
- UX flows and states.
- Architecture notes and ADRs.
- QA test strategy and test cases.
- Technical Lead implementation plan.

## Coding Rules

Developers must:

- Follow existing project architecture, style, helpers, and conventions.
- Keep changes scoped to the epic and related tasks.
- Prefer simple, maintainable implementation over unnecessary abstraction.
- Preserve existing behavior unless the epic requires a change.
- Handle errors, edge cases, loading states, empty states, and validation behavior documented in the epic.
- Keep code observable and diagnosable where the technical plan requires it.
- Avoid committing secrets, credentials, local-only paths, or sensitive data.

## Dependency Rules

Developers must follow documented dependencies.

If a dependency blocks development, the developer must:

- Record the blocker on the epic or work item.
- Notify or assign the dependency owner when known.
- Avoid implementing around the dependency in a way that changes scope without approval.
- Document any approved workaround or risk acceptance.

## Codex Workflow

When Codex supports coding work, it must:

- Inspect relevant files before editing.
- Avoid unrelated refactors.
- Preserve user or teammate changes already present in the workspace.
- Use project conventions rather than inventing new patterns.
- Explain implementation-impacting assumptions in the durable artifact or change summary.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Coding Standard. |

