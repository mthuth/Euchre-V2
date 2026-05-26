# Documentation Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Documentation Standard defines how developers update durable documentation when implementation changes behavior, setup, interfaces, or operations.

## Documentation Triggers

Developers must update documentation when a change affects:

- User-visible behavior.
- Setup or configuration.
- Environment variables.
- APIs, events, files, or integrations.
- Data model or migrations.
- Operational runbooks.
- Troubleshooting steps.
- Test or development commands.
- Known limitations.

## Required Documentation Quality

Documentation must be:

- Accurate for the implemented behavior.
- Written for the intended audience.
- Linked from the epic, pull request, or project documentation index.
- Updated in the same change when practical.
- Clear about known limitations, assumptions, or manual steps.

## Codex Workflow

When Codex supports documentation updates, it must:

- Inspect existing documentation conventions.
- Update the durable docs rather than leaving notes only in chat.
- Avoid documenting future behavior as current behavior.
- Include references to changed commands, files, APIs, or workflows when useful.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Documentation Standard. |

