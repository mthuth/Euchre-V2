# Acceptance Criteria Standard

## Document Control

- Version: 0.3.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Acceptance Criteria Standard defines how Product Owners describe the conditions that must be true for work to be accepted.

Acceptance criteria connect product intent to design, engineering, testing, review, and release decisions.

## Applies To

This standard applies to:

- User stories.
- Features.
- Defects.
- Workflow changes.
- Reports and dashboards.
- Integrations.
- Operational or support-facing changes.

## Required Artifact

Acceptance criteria must be documented on the backlog item, feature brief, defect record, or linked requirements artifact.

Acceptance criteria must not live only in chat, meeting notes, or undocumented Product Owner memory.

For epics, acceptance criteria must be documented directly on the epic. Supporting artifacts may expand or refine acceptance details, but the epic remains the source of truth for Product Owner acceptance.

## Required Qualities

Acceptance criteria must be:

- Testable.
- Observable.
- Specific.
- Business-readable.
- Traceable to the requirement or user need.
- Written before implementation is treated as ready for delivery.

## Recommended Format

Use whichever format is clearest for the work.

Scenario format:

```text
Given [context]
When [action or event]
Then [expected result]
```

Rule format:

```text
The system must [expected behavior] when [condition].
```

Checklist format:

```text
- [ ] [Specific condition that must be true]
- [ ] [Specific condition that must be true]
```

## Required Coverage Areas

Acceptance criteria should cover:

- Primary success path.
- Important alternate paths.
- Error or exception behavior.
- Permission or access expectations.
- Data creation, update, display, and retention expectations.
- User-visible wording or messaging that matters for acceptance.
- Reporting, audit, or notification requirements.
- Compatibility or migration expectations where applicable.

For UI work, include:

- Required states.
- Empty state.
- Loading state.
- Error state.
- Validation behavior.
- Accessibility expectations that affect acceptance.

For defects, include:

- Current incorrect behavior.
- Expected correct behavior.
- Reproduction condition.
- Regression expectation.

## Product Owner Responsibilities

The Product Owner must:

- Define acceptance criteria before the item is considered ready.
- Clarify business intent when acceptance is ambiguous.
- Approve changes to acceptance criteria after work starts.
- Confirm whether partial acceptance is allowed.
- Distinguish must-have acceptance criteria from nice-to-have preferences.

## Codex Acceptance Workflow

When Codex helps create acceptance criteria, it must:

- Draft criteria from the documented requirement and business goal.
- Ask or flag questions when expected behavior is unclear.
- Include edge cases and failure modes that are likely to affect acceptance.
- Avoid making business commitments that the Product Owner has not confirmed.
- Update the durable artifact when acceptance criteria change.
- Preserve rejected or deferred criteria when that decision matters.

## Acceptance Review

Before work is accepted, the Product Owner should review:

- Whether each acceptance criterion is met.
- Whether testing evidence supports the criteria.
- Whether known defects or gaps are acceptable.
- Whether any criteria changed during implementation.
- Whether release notes or user communications are needed.

## Exit Amigos Product Acceptance

When an epic is in `Exit Amigos`, the Product Owner must examine whether the epic passed product acceptance.

The Product Owner must review:

- Epic acceptance criteria.
- QA test execution evidence.
- Known defects, risks, or gaps.
- User story completion.
- Scope changes since `Ready for PI`.
- Any feedback from QA, development, or Tech Lead review.

If the epic does not pass Product Owner acceptance:

- Product Owner feedback must be documented.
- The epic moves back to `Development`.

If the epic passes Product Owner acceptance:

- Product Owner acceptance must be documented.
- The epic moves to `Stage Testing`.

## Quality Bar

Acceptance criteria are ready when:

- A tester can determine pass or fail.
- An engineer can understand the intended behavior.
- A stakeholder can understand the business expectation.
- Edge cases that materially affect acceptance are included.
- The criteria avoid implementation prescription unless implementation is a real constraint.

## Not Done If

Acceptance criteria are not done if:

- They say only "works as expected."
- They describe tasks rather than outcomes.
- They are impossible to test.
- They depend on undocumented stakeholder preference.
- They omit known exception cases.
- Codex inferred critical acceptance rules without Product Owner review.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.3.0 | 2026-05-25 | Codex | Added Product Owner Exit Amigos acceptance review. |
| 0.2.0 | 2026-05-25 | Codex | Added document control and clarified epic acceptance criteria ownership. |
| 0.1.0 | 2026-05-25 | Codex | Created initial Acceptance Criteria Standard. |
