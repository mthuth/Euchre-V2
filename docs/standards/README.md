# Standards Library

## Document Control

- Version: 0.6.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

This folder contains the role standards that Codex projects should follow.

## Implemented for v1

- [Document Versioning Standard](document-versioning-standard.md)
- [Epic Lifecycle Standard](epic-lifecycle-standard.md)
- [Product Owner Standards](product-owner/README.md)
- [Business Analyst Standards](business-analyst/README.md)
- [UX / UI Designer Standards](ux-ui-designer/README.md)
- [Solution Architect Standards](solution-architect/README.md)
- [QA / Test Engineer Standards](qa-test-engineer/README.md)
- [Technical Lead Standards](technical-lead/README.md)
- [Software Engineer Standards](software-engineer/README.md)

## Planned Role Standards

The following role standards are defined in the role catalog but not yet implemented:

- Scrum Master / Delivery Lead.
- Data Engineer.
- Security Engineer.
- DevOps / Platform Engineer.
- Project Manager.
- Compliance / Risk Lead.
- Data Privacy Lead.
- Change Manager.
- Release Manager.
- Site Reliability / Operations Engineer.
- Support Lead.
- Technical Writer.
- Codex Orchestrator.
- AI Governance Lead.

## Initial Epic Handoff Flow

The v1 implemented flow starts with the Product Owner creating and shaping an epic.

When the epic reaches `UX & Tech Design`, these roles work concurrently:

- Business Analyst.
- UX / UI Designer.
- Solution Architect.

When those roles complete their work, the epic moves to `QA & Tech Details`, where these roles work concurrently:

- QA / Test Engineer.
- Technical Lead.

When QA and Tech Lead complete their work, the epic moves to `Entry Amigos`.

In `Entry Amigos`, all contributing roles review the full epic package for gaps. Revisions are made as needed. Once gaps are resolved, the epic moves to `Ready for PI`.

A developer may pick up any epic marked `Ready for PI`. When development starts, the epic moves to `Development`.

Developers generally create one pull request per story or other child artifact. Once all work is complete and required pull requests exist, the Technical Lead reviews the pull requests. Accepted pull requests move the epic to `QA Testing`.

In `QA Testing`, QA validates that all epic tests pass. Failed testing sends the epic back to `Development`; passing testing moves the epic to `Exit Amigos`.

In `Exit Amigos`, QA reviews cross-epic regression and end-to-end test needs, and the Product Owner performs product acceptance. Product Owner rejection sends the epic back to `Development`; Product Owner acceptance moves the epic to `Stage Testing`.

Every time an epic reaches `Stage Testing`, QA runs regression and end-to-end tests. Failed tests become defects for development to fix.

All role outputs must link back to the epic so later SDLC roles can trace delivery work to Product Owner acceptance criteria.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.6.0 | 2026-05-25 | Codex | Added QA Testing outcomes, Exit Amigos, Stage Testing, regression, end-to-end, and PO acceptance flow. |
| 0.5.0 | 2026-05-25 | Codex | Added story-level PR workflow, Technical Lead PR acceptance, and QA Testing status. |
| 0.4.0 | 2026-05-25 | Codex | Added Entry Amigos review, Ready for PI, Development, and Software Engineer standards. |
| 0.3.0 | 2026-05-25 | Codex | Added QA & Tech Details flow with QA and Technical Lead standards. |
| 0.2.0 | 2026-05-25 | Codex | Added versioning, epic lifecycle, BA, UX, and Solution Architect standards. |
| 0.1.0 | 2026-05-25 | Codex | Created initial standards library index. |
