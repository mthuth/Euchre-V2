# Business Rules Standard

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Business Rules Standard defines how business rules are captured so they can be designed, implemented, tested, and accepted.

## Required Artifact

Business rules must be captured in a business rules catalog or a clearly labeled section of the BA requirements artifact.

## Required Rule Fields

Each business rule must include:

- Rule ID.
- Rule name.
- Rule statement.
- Trigger or condition.
- Expected outcome.
- Exceptions.
- Source or decision owner.
- Related epic or story.
- Acceptance criteria impacted.

## Rule Quality Rules

Business rules must be:

- Unambiguous.
- Testable.
- Separated from UI wording unless the wording itself is the rule.
- Separated from technical implementation unless the implementation is a business constraint.
- Reviewed by the Product Owner when they affect acceptance.

## Codex Workflow

When Codex supports business rule work, it must:

- Extract candidate rules from epics, conversations, requirements, and examples.
- Mark inferred rules as assumptions until confirmed.
- Detect conflicts between rules.
- Link rules to acceptance criteria and test expectations.
- Update the rule catalog when Product Owner decisions change.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-25 | Codex | Created initial Business Rules Standard. |

