# Epic Lifecycle Standard

## Document Control

- Version: 0.5.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

The Epic Lifecycle Standard defines how epics move from Product Owner idea through BA, UX, Solution Architect, QA, Tech Lead readiness work, cross-role review, and development pickup.

Epics are the primary Product Owner handoff artifact for larger work. They contain the business intent, scope, acceptance criteria, and enough context for other SDLC roles to begin their work.

## Applies To

This standard applies to:

- Product epics.
- Feature epics.
- Major enhancement epics.
- Workflow change epics.
- Technical or platform epics that require product prioritization.

## Epic Ownership

The Product Owner owns the epic while it is being shaped for business value and acceptance.

After the Product Owner creates a new epic and moves it into `UX & Tech Design`, the Business Analyst, UX / UI Designer, and Solution Architect may work concurrently from the same epic.

After those three roles complete their work, the epic moves to `QA & Tech Details` for QA and Tech Lead work.

After QA and Tech Lead complete their work, the epic moves to `Entry Amigos` for all roles to review the full epic package for gaps.

When all review gaps are resolved, the epic moves to `Ready for PI`. A developer may pick up any epic in `Ready for PI`, follow documented dependencies, and move the epic to `Development`.

When development work is complete, each story or other child artifact should have its own pull request unless the Technical Lead approves a different grouping. The Technical Lead reviews the epic's pull requests. If the pull requests are accepted, the epic moves to `QA Testing`.

In `QA Testing`, QA validates that all tests for the epic pass. If epic testing fails, the epic moves back to `Development` for fixes. If epic testing passes, the epic moves to `Exit Amigos`.

After an epic reaches `Exit Amigos`, QA examines the epic relative to all other epics that have reached at least `Exit Amigos` to determine whether new regression tests or end-to-end tests are needed.

In `Exit Amigos`, the Product Owner examines whether the epic passes product acceptance. If it does not pass, the Product Owner shares feedback and the epic moves back to `Development`. If it passes, the epic moves to `Stage Testing`.

Every time an epic moves to `Stage Testing`, QA runs regression tests and end-to-end tests. If a test fails, QA creates a defect for development to fix.

The Product Owner remains accountable for:

- Business goal.
- Priority.
- Scope boundaries.
- Acceptance criteria.
- Business acceptance.

Other roles add their own artifacts and findings back to the epic or link them from the epic.

## Required Epic Fields

Every epic must include:

- Epic ID.
- Title.
- Status.
- Product Owner.
- Business goal.
- User or stakeholder groups.
- Problem or opportunity statement.
- In scope.
- Out of scope.
- Acceptance criteria.
- Priority.
- Dependencies.
- Risks or assumptions.
- Links to BA, UX, and architecture artifacts when created.
- Links to QA and Tech Lead artifacts when created.
- Links to development artifacts when created.
- Created date.
- Last updated date.
- Change history or decision references.

## Epic Statuses

The initial epic statuses are:

- Backlog: shell idea captured for future consideration. The epic may be incomplete, unvalidated, or not yet ready for active Product Owner discovery.
- Discovery: the Product Owner is actively shaping the epic, clarifying business value, users, scope, priority, and acceptance criteria.
- UX & Tech Design: the epic is ready for Business Analyst, UX / UI Designer, and Solution Architect work to begin concurrently.
- QA & Tech Details: BA, UX, and Solution Architect work is complete enough for QA to map test coverage and the Tech Lead to add technical delivery details.
- Entry Amigos: all relevant roles review the full epic details for gaps and request revisions as needed.
- Ready for PI: all Entry Amigos review gaps are resolved and the epic is ready for a developer to pick up for implementation planning or development.
- Development: a developer has picked up the epic and is actively implementing the work.
- QA Testing: development pull requests have been accepted and the epic is ready for QA test execution.
- Exit Amigos: epic-level QA testing has passed and QA performs cross-epic regression and end-to-end test impact analysis while the Product Owner performs product acceptance review.
- Stage Testing: Product Owner acceptance has passed and QA runs regression and end-to-end testing.

Additional statuses will be defined in later SDLC versions.

## Backlog Entry Criteria

An epic may enter `Backlog` when:

- There is a named idea, opportunity, problem, or request.
- The idea is worth preserving.
- The Product Owner or requester is identified when known.

Backlog epics may be rough. They do not need complete acceptance criteria.

## Discovery Entry Criteria

An epic may enter `Discovery` when:

- The Product Owner agrees the epic is worth active analysis.
- The business goal or problem is known enough to investigate.
- Initial users or stakeholders are identified.
- The Product Owner expects to make a future prioritization or scope decision.

## UX & Tech Design Entry Criteria

An epic may enter `UX & Tech Design` when:

- The business goal is clear.
- Initial scope boundaries are documented.
- Acceptance criteria are present on the epic.
- Primary users or stakeholders are identified.
- Known constraints, dependencies, and assumptions are visible.
- The Product Owner has enough confidence for BA, UX, and architecture work to begin.

The epic does not need final design or technical answers before entering `UX & Tech Design`. That is the purpose of the next role work.

## Concurrent Role Handoff

When an epic enters `UX & Tech Design`:

- The Business Analyst analyzes requirements, workflows, business rules, and story breakdown.
- The UX / UI Designer analyzes user journeys, screens, interaction states, and accessibility needs.
- The Solution Architect analyzes technical structure, integration needs, data flow, non-functional needs, and architectural decisions.

These roles should work in parallel and coordinate on questions, conflicts, and decisions.

## QA & Tech Details Entry Criteria

An epic may enter `QA & Tech Details` when:

- Business Analyst requirements, business rules, and user stories are linked from the epic.
- UX / UI Designer flows, states, and design notes are linked from the epic.
- Solution Architect architecture, integration, and non-functional notes are linked from the epic.
- Product Owner acceptance criteria remain visible on the epic.
- Open questions that block QA or Tech Lead work are resolved or clearly assigned.

## QA and Tech Lead Handoff

When an epic enters `QA & Tech Details`:

- QA / Test Engineer creates or validates test cases that cover all user stories and acceptance criteria.
- Technical Lead adds technical delivery information to the epic and confirms engineering readiness.

These roles may work concurrently and should coordinate on testability, technical risk, automation approach, and implementation sequencing.

## Entry Amigos Entry Criteria

An epic may enter `Entry Amigos` when:

- QA confirms test case coverage for all user stories and acceptance criteria.
- QA documents test data, coverage gaps, risk areas, and test dependencies.
- Technical Lead adds implementation plan, technical task breakdown, impacted components, dependencies, and engineering risks.
- Technical Lead confirms the epic has enough technical detail for downstream engineering planning.
- QA and Tech Lead artifacts are linked from the epic.
- Any remaining open questions are visible with owners.

## Entry Amigos Review

When an epic is in `Entry Amigos`, all roles that contributed to the epic must review the full epic package for gaps.

At minimum, review should include:

- Product Owner review of business goal, priority, scope, and acceptance criteria.
- Business Analyst review of requirements, stories, business rules, and traceability.
- UX / UI Designer review of user flows, interaction states, accessibility notes, and user-facing behavior.
- Solution Architect review of architecture, integration, data flow, and non-functional requirements.
- QA / Test Engineer review of test coverage, test data, risks, and coverage gaps.
- Technical Lead review of implementation plan, technical risks, dependencies, sequencing, and engineering readiness.

Revisions may be made while the epic remains in `Entry Amigos`.

If a gap requires material rework by a prior role, the epic may remain in `Entry Amigos` with assigned revisions or move back to the appropriate prior status.

## Ready for PI Entry Criteria

An epic may enter `Ready for PI` when:

- All required Entry Amigos role reviews are complete.
- Review gaps are resolved, deferred with approval, or converted into visible follow-up work.
- Product Owner acceptance criteria remain current on the epic.
- Dependencies are documented and sequenced.
- Technical implementation details are complete enough for development pickup.
- QA coverage expectations are complete enough for implementation and verification.
- Open questions do not block development, or have owners and target resolution timing.

## Development Entry Criteria

An epic may enter `Development` when:

- The epic is in `Ready for PI`.
- A developer has picked up the epic.
- The developer has reviewed documented dependencies and sequencing.
- Any dependency that blocks development is resolved, assigned, or explicitly accepted as a risk.

When a developer picks up the epic, the developer should record:

- Developer owner.
- Pickup date.
- Implementation branch, issue, or work item link when available.
- Initial development notes or questions.

## Development Completion Criteria

Development work on an epic is complete when:

- All stories or child artifacts in the epic have implementation work completed.
- Each story or child artifact has a linked pull request, unless the Technical Lead approved grouping multiple items into one pull request.
- Each pull request links back to the epic and the story or child artifact it implements.
- Required tests, documentation, and verification evidence are included with the pull requests.
- Known implementation gaps, risks, or deferred work are documented.
- Documented dependencies were followed or exceptions were approved.

## Technical Lead PR Review

After development work is complete, the Technical Lead must review the pull requests for the epic.

The Technical Lead review must confirm:

- Pull requests map to all stories or child artifacts in the epic.
- Pull requests satisfy the relevant acceptance criteria.
- Implementation follows architecture, technical plan, dependency, and code review expectations.
- Required tests and verification evidence are present.
- Documentation updates are present where required.
- Known risks or gaps are acceptable or assigned.

If the pull requests are good, the Technical Lead accepts them according to the project's repository workflow. Acceptance may mean approval, merge, or another project-defined completion action.

## QA Testing Entry Criteria

An epic may enter `QA Testing` when:

- All required development pull requests are accepted.
- Technical Lead review is complete.
- Pull requests cover all stories or child artifacts, or approved exceptions are documented.
- Required implementation evidence is linked from the epic.
- The epic is ready for QA test execution.

## QA Testing Activities

When an epic is in `QA Testing`, QA must:

- Execute or validate all tests mapped to the epic.
- Confirm Product Owner acceptance criteria are covered by passing tests.
- Confirm user stories and child artifacts are covered by passing tests.
- Record test execution evidence.
- Record any failed tests, blocked tests, or coverage gaps.

If epic testing fails, QA must:

- Document the failed test or gap.
- Create or update a defect when appropriate.
- Move the epic back to `Development` for fixes.

If epic testing passes, QA moves the epic to `Exit Amigos`.

## Exit Amigos Entry Criteria

An epic may enter `Exit Amigos` when:

- Epic-level QA testing has passed.
- Failed or blocked tests have been resolved or explicitly accepted.
- QA test execution evidence is linked from the epic.
- The epic is ready for Product Owner acceptance review.

## Exit Amigos Review

When an epic is in `Exit Amigos`, QA must review the epic relative to all other epics that have reached at least `Exit Amigos`.

QA must determine whether:

- New regression tests are needed.
- New end-to-end tests are needed.
- Existing regression or end-to-end tests need updates.
- The epic changes a workflow, integration, data flow, user journey, or business rule that affects other epics.

Regression tests and end-to-end tests created from this review must be durable and included in future build validation.

In `Exit Amigos`, the Product Owner must examine the epic and decide whether it passed product acceptance.

If the Product Owner does not accept the epic:

- Product Owner feedback must be documented.
- The epic moves back to `Development`.

If the Product Owner accepts the epic:

- Acceptance must be documented.
- The epic moves to `Stage Testing`.

## Stage Testing Entry Criteria

An epic may enter `Stage Testing` when:

- The Product Owner has accepted the epic in `Exit Amigos`.
- QA has completed regression and end-to-end test impact analysis.
- New or updated regression and end-to-end tests are created or explicitly deferred with rationale.
- The epic is ready for stage-level validation.

## Stage Testing Activities

Every time an epic is marked `Stage Testing`, QA must:

- Run regression tests.
- Run end-to-end tests.
- Record execution evidence.
- Create a defect for development to fix when a regression or end-to-end test fails.

If stage testing fails:

- QA creates defects for failed tests.
- The epic moves back to `Development` when fixes are required.

If stage testing passes:

- QA records passing evidence.
- The epic remains ready for the next lifecycle status, to be defined in a future SDLC version.

## Codex Epic Workflow

When Codex helps create or update an epic, it must:

- Store the epic as a durable artifact or update the approved tracking system.
- Preserve acceptance criteria on the epic.
- Keep epic status explicit.
- Record assumptions and open questions.
- Link role artifacts back to the epic.
- Avoid moving an epic to `UX & Tech Design` without Product Owner confirmation.
- Avoid moving an epic to `QA & Tech Details` until BA, UX, and Solution Architect outputs are linked or explicitly waived.
- Avoid moving an epic to `Entry Amigos` until QA and Tech Lead completion criteria are met or explicitly waived.
- Avoid moving an epic to `Ready for PI` until Entry Amigos review gaps are resolved or explicitly deferred.
- Avoid moving an epic to `Development` until a developer has picked it up and reviewed dependencies.
- Avoid moving an epic to `QA Testing` until required pull requests are accepted by the Technical Lead or approved exceptions are documented.
- Avoid moving an epic to `Exit Amigos` until epic-level QA testing passes.
- Avoid moving an epic to `Stage Testing` until Product Owner acceptance passes and QA regression/end-to-end impact analysis is complete.
- Avoid inventing stakeholder approval, business rules, or acceptance criteria without review.

## Quality Bar

An epic is healthy when:

- Its current status is clear.
- Acceptance criteria are visible on the epic.
- Role handoff expectations are clear.
- Open questions and assumptions are visible.
- Role artifacts are linked as they are created.
- Scope changes are reflected in the epic, not only in downstream artifacts.
- Test coverage and technical details are visible before the epic reaches `Entry Amigos`.
- Entry Amigos review results are visible before the epic reaches `Ready for PI`.
- Developer pickup and dependency review are visible before the epic reaches `Development`.
- Pull request links and Technical Lead review are visible before the epic reaches `QA Testing`.
- Epic-level QA test results are visible before the epic reaches `Exit Amigos`.
- Product Owner acceptance and QA regression/end-to-end impact analysis are visible before the epic reaches `Stage Testing`.

## Not Done If

Epic lifecycle management is not done if:

- The epic exists only in chat.
- The status is missing or stale.
- Acceptance criteria live somewhere other than the epic.
- BA, UX, or architecture work starts from undocumented assumptions.
- QA or Tech Lead work starts without linked BA, UX, and architecture outputs unless explicitly waived.
- Scope changes are made downstream but not reflected on the epic.
- The epic moves to `Entry Amigos` without QA coverage notes or technical delivery details.
- The epic moves to `Ready for PI` without cross-role review.
- The epic moves to `Development` without a developer owner or dependency review.
- The epic moves to `QA Testing` without accepted pull requests or documented Technical Lead review.
- The epic moves to `Exit Amigos` without passing epic-level QA testing.
- The epic moves to `Stage Testing` without Product Owner acceptance.
- Stage testing fails and no defect is created for development.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.5.0 | 2026-05-25 | Codex | Added QA Testing outcomes, Exit Amigos, Stage Testing, regression and end-to-end testing rules. |
| 0.4.0 | 2026-05-25 | Codex | Added story-level PR expectations, Technical Lead PR review, and QA Testing status. |
| 0.3.0 | 2026-05-25 | Codex | Added Entry Amigos review, Ready for PI, and Development lifecycle rules. |
| 0.2.0 | 2026-05-25 | Codex | Added QA & Tech Details and Entry Amigos statuses with QA and Tech Lead handoff criteria. |
| 0.1.0 | 2026-05-25 | Codex | Created initial epic lifecycle with Backlog, Discovery, and UX & Tech Design statuses. |
