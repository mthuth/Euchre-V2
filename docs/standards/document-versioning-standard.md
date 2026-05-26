# Document Versioning Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Document Versioning Standard defines how SDLC standards, templates, and role artifacts are versioned over time.

The goal is to make changes traceable as the SDLC evolves and is republished for future Codex projects.

## Applies To

This standard applies to:

- SDLC standards documents.
- Role standards packages.
- Workflow standards.
- Artifact templates.
- Published SDLC base rules.
- Major project artifacts that are maintained over time.

## Required Document Control

Every SDLC standard must include a document control section with:

- Version.
- Status.
- Owner.
- Created date.
- Last updated date.

Recommended statuses:

- Draft: proposed and available for review.
- Approved: accepted as current SDLC guidance.
- Deprecated: no longer preferred, but retained for history.
- Superseded: replaced by a newer document or version.

## Version Numbering

Use semantic versioning:

- Major version: breaking or material process change.
- Minor version: new section, new requirement, or meaningful expansion.
- Patch version: typo, clarification, link fix, or non-material wording update.

Examples:

- 0.1.0: first reviewable draft.
- 0.2.0: added new required artifact.
- 1.0.0: approved first production version.
- 1.0.1: corrected wording without changing requirements.
- 2.0.0: changed lifecycle rules in a way that affects project execution.

## Change Log

Each standards document must include a change log with:

- Version.
- Date.
- Author or source.
- Summary of change.

The change log should be short but specific enough to explain why the document changed.

## Codex Versioning Workflow

When Codex creates or updates SDLC documents, it must:

- Add or maintain the document control section.
- Update the version when requirements or standards change.
- Update the last updated date.
- Add a change log entry.
- Preserve prior decisions when they remain relevant.
- Avoid silently changing approved process rules without a version update.

## Publication Expectations

When the SDLC is republished for new projects:

- The standards library should identify which role standards are implemented.
- Draft standards should be clearly labeled.
- Approved standards should be treated as the default base rules.
- Deprecated or superseded standards should not be used for new projects unless explicitly approved.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial document versioning rules. |

