# Pull Request Standard

## Document Control

- Version: 0.2.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Pull Request Standard defines how developers package implementation work for review.

Developers should generally create one pull request for each story or other child artifact on an epic. A different grouping is allowed only when the Technical Lead approves it and the rationale is documented.

## Required Pull Request Content

A pull request or change summary must include:

- Epic link.
- Story or child artifact link.
- Acceptance criteria addressed.
- Summary of changes.
- Tests added or updated.
- Verification performed.
- Documentation updated.
- Known risks or gaps.
- Dependencies or rollout notes.
- Screenshots or recordings for meaningful UI changes when practical.

## Pull Request Quality Rules

Pull requests must:

- Stay focused on one story or child artifact unless approved by the Technical Lead.
- Avoid unrelated refactors or formatting churn.
- Include enough context for reviewers to understand intent and risk.
- Call out breaking changes, migrations, configuration changes, and operational impacts.
- Identify any acceptance criteria not fully satisfied.

## Epic PR Coverage

Before an epic can move from `Development` to `QA Testing`:

- Every story or child artifact must have a linked pull request.
- Any grouped pull request must identify all stories or child artifacts included.
- Any missing pull request must have an approved exception.
- Pull requests must be ready for Technical Lead review.

## Review Readiness

A pull request is ready for review when:

- Local verification is complete or gaps are documented.
- Tests are passing or known failures are explained.
- Documentation changes are included when needed.
- Security, data, operations, and QA review needs are called out.
- The epic or work item reflects current implementation status.

## Codex Workflow

When Codex supports pull request work, it must:

- Summarize actual changes made, not intended changes.
- Report verification honestly.
- Avoid claiming approvals or passing checks that were not observed.
- Link the pull request back to the epic when a repository workflow exists.
- Preserve the story or child artifact relationship in the pull request summary.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.0 | 2026-05-25 | Codex | Added one-PR-per-story expectation and epic PR coverage rules. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Pull Request Standard. |
