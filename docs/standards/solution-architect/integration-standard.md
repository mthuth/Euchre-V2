# Integration Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Integration Standard defines how system-to-system interactions are identified and documented during architecture work.

## Required Integration Details

For each integration, document:

- Source system.
- Target system.
- Direction of data flow.
- Trigger or schedule.
- Data exchanged.
- Authentication or authorization needs.
- Error handling expectations.
- Retry or recovery expectations.
- Ownership and support boundaries.
- Testing expectations.

## Quality Rules

Integration design must:

- Identify upstream and downstream dependencies.
- Make failure behavior visible.
- Identify data privacy, security, and audit concerns.
- Identify operational monitoring needs.
- Avoid assuming external system behavior without evidence or owner confirmation.

## Codex Workflow

When Codex supports integration architecture, it must:

- Extract integration candidates from the epic, requirements, and existing system context.
- Mark unknown API, data, or vendor behavior as open questions.
- Preserve source and evidence for integration assumptions.
- Link integration notes back to the epic and architecture artifact.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Integration Standard. |

