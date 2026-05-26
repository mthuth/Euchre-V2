# Software Engineer Standards

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

These standards define how a developer works from epics in `Ready for PI` and `Development`.

A developer may pick up any epic marked `Ready for PI`. When the developer starts work, the epic must be marked `Development`.

## Standards Included

- [Coding Standard](coding-standard.md)
- [Testing Standard](testing-standard.md)
- [Security Engineering Standard](security-engineering-standard.md)
- [Documentation Standard](documentation-standard.md)
- [Pull Request Standard](pull-request-standard.md)

## Developer Done Criteria

Developer work for an epic is done when:

- The epic is moved from `Ready for PI` to `Development` when picked up.
- Documented dependencies are reviewed and followed.
- Code changes satisfy the epic acceptance criteria and mapped user stories.
- Each story or other child artifact has its own pull request unless the Technical Lead approves another grouping.
- Tests are added or updated according to risk and QA expectations.
- Security, privacy, data, and operational considerations are handled as documented.
- Relevant developer, user, or operational documentation is updated.
- Local verification evidence is captured.
- Pull requests are linked to the epic and story or child artifact they implement.

## Codex Usage Expectations

When supporting a developer, Codex must:

- Start from the epic, acceptance criteria, dependencies, technical plan, QA test expectations, and linked role artifacts.
- Inspect the existing codebase before making implementation choices.
- Follow existing project patterns, helpers, and conventions.
- Keep implementation work traceable to the epic.
- Update durable artifacts when implementation changes scope, behavior, dependencies, or risks.
- Avoid bypassing documented dependencies unless explicitly approved.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added story-level pull request expectation for epic development. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Software Engineer standards package. |
