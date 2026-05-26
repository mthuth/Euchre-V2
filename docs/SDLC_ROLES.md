# Codex SDLC Role Catalog

## Document Control

- Version: 0.6.0
- Status: Draft
- Owner: Codex SDLC
- Created: 2026-05-25
- Last updated: 2026-05-25

## Purpose

This document defines the base roles used in the Codex SDLC. Each role is expected to use Codex as part of its normal work: to investigate, draft, implement, review, test, document, package, and improve project delivery.

The role catalog is intended to be published as reusable base guidance for Codex-run projects. Future versions can add role-specific prompts, checklists, templates, and standards.

## Role Model

Roles describe responsibilities, not necessarily unique people. One person may hold multiple roles on a small project. On larger projects, a role may be shared by several people. A role is considered complete only when its required artifacts are created, reviewed as appropriate, and traceable to the project goal.

Every role must:

- Use Codex to keep work evidence-based and reproducible.
- Create durable artifacts rather than relying on chat-only decisions.
- Make assumptions explicit when requirements, data, access, or constraints are unclear.
- Preserve project history, decisions, and rationale in the appropriate artifact.
- Follow the relevant standards documents before work is considered done.

## Core Delivery Roles

### Product Owner

Initial implementation status: implemented for v1. See [Product Owner Standards](standards/product-owner/README.md).

Owns product direction, business outcomes, priorities, and acceptance of delivered value.

Responsibilities:

- Define the business goal, target users, expected outcomes, and success measures.
- Prioritize features, fixes, risks, and technical investments.
- Approve scope tradeoffs and release readiness from a business perspective.
- Keep the backlog aligned with project goals and current constraints.
- Accept or reject completed work against agreed acceptance criteria.
- Review epics in `Exit Amigos` and either accept them for `Stage Testing` or send feedback back to development.

Required artifacts:

- Product vision or project charter.
- Prioritized backlog.
- Feature briefs or epics.
- Acceptance criteria.
- Release acceptance notes.

Primary standards:

- Product Requirements Standard.
- Backlog Management Standard.
- Acceptance Criteria Standard.
- Release Readiness Standard.

### Business Analyst

Initial implementation status: implemented for v1 epic handoff. See [Business Analyst Standards](standards/business-analyst/README.md).

Translates business needs into clear requirements, process definitions, rules, and acceptance-ready work items.

Responsibilities:

- Elicit, clarify, and document business requirements.
- Map business processes, user workflows, dependencies, and edge cases.
- Define business rules, constraints, and data expectations.
- Identify gaps, ambiguities, and conflicts in requested scope.
- Ensure stories are ready for design, engineering, and test planning.

Required artifacts:

- Business requirements document.
- Process maps or workflow descriptions.
- User stories with acceptance criteria.
- Business rules catalog.
- Requirements traceability notes.

Primary standards:

- Requirements Standard.
- User Story Standard.
- Business Rules Standard.
- Traceability Standard.

### Scrum Master / Delivery Lead

Owns delivery flow, team coordination, impediment removal, and SDLC discipline.

Responsibilities:

- Facilitate planning, refinement, demos, retrospectives, and delivery reviews.
- Track commitments, dependencies, risks, blockers, and decisions.
- Keep the team working within the published SDLC.
- Ensure work is visible, sequenced, and ready for execution.
- Help the team improve throughput, quality, and predictability over time.

Required artifacts:

- Delivery plan.
- Sprint or iteration plan.
- Risk, issue, and dependency log.
- Decision log.
- Retrospective notes and improvement actions.

Primary standards:

- Delivery Management Standard.
- Risk and Dependency Standard.
- Decision Record Standard.
- Team Operating Standard.

### Solution Architect

Initial implementation status: implemented for v1 epic handoff. See [Solution Architect Standards](standards/solution-architect/README.md).

Owns the end-to-end technical structure, major design decisions, integration patterns, and architectural fitness of the solution.

Responsibilities:

- Define the system architecture and major technical choices.
- Identify integration points, data flows, constraints, and non-functional requirements.
- Evaluate build, buy, reuse, and platform options.
- Review designs for scalability, maintainability, reliability, security, and operability.
- Create and maintain architecture decision records.

Required artifacts:

- Solution architecture document.
- Context, container, component, or sequence diagrams.
- Architecture decision records.
- Non-functional requirements.
- Integration and dependency map.

Primary standards:

- Architecture Standard.
- Architecture Decision Record Standard.
- Integration Standard.
- Non-Functional Requirements Standard.

### UX / UI Designer

Initial implementation status: implemented for v1 epic handoff. See [UX / UI Designer Standards](standards/ux-ui-designer/README.md).

Owns user experience, interaction design, visual design, accessibility, and design usability.

Responsibilities:

- Define user journeys, screens, interaction states, and information architecture.
- Produce designs that support target user workflows and project goals.
- Validate usability assumptions and accessibility expectations.
- Maintain consistency with design systems, brand standards, and component libraries.
- Collaborate with engineering so designs are implementable and testable.

Required artifacts:

- User flows.
- Wireframes or prototypes.
- Final UI designs.
- Interaction notes and state definitions.
- Accessibility notes.

Primary standards:

- UX Design Standard.
- UI Design System Standard.
- Accessibility Standard.
- Frontend Experience Standard.

### Technical Lead

Initial implementation status: implemented for v1 QA & Tech Details handoff. See [Technical Lead Standards](standards/technical-lead/README.md).

Owns implementation direction, code quality, engineering coordination, and technical delivery health.

Responsibilities:

- Translate architecture and requirements into an implementation approach.
- Guide engineering task breakdown, sequencing, and dependency management.
- Review complex changes and enforce engineering standards.
- Review and accept epic pull requests before the epic moves to QA Testing.
- Identify technical risks, debt, and quality gaps.
- Ensure implementation choices remain aligned with architecture and product intent.

Required artifacts:

- Technical implementation plan.
- Engineering task breakdown.
- Technical risk notes.
- Code review notes for significant changes.
- Technical debt log where needed.

Primary standards:

- Engineering Standard.
- Code Review Standard.
- Technical Planning Standard.
- Technical Debt Standard.

### Software Engineer

Initial implementation status: implemented for v1 development handoff. See [Software Engineer Standards](standards/software-engineer/README.md).

Owns implementation of application code, configuration, integrations, migrations, and developer-facing technical changes.

Responsibilities:

- Implement scoped work according to requirements, architecture, and project conventions.
- Create one pull request per story or child artifact unless the Technical Lead approves another grouping.
- Write maintainable, testable, secure, and observable code.
- Add or update tests appropriate to the risk of the change.
- Update relevant documentation when behavior, setup, or interfaces change.
- Verify the change locally before requesting review.

Required artifacts:

- Code changes.
- Unit, integration, or workflow tests.
- Developer notes or documentation updates.
- Local verification evidence.
- Pull request or change summary.

Primary standards:

- Coding Standard.
- Testing Standard.
- Security Engineering Standard.
- Documentation Standard.
- Pull Request Standard.

### Data Engineer

Owns data movement, transformation, storage, quality controls, and analytics-ready data structures.

Responsibilities:

- Design and implement data pipelines, schemas, transformations, and validations.
- Define source-to-target mappings and data contracts.
- Manage data quality checks, lineage, retention, and recoverability.
- Collaborate with security and privacy roles on sensitive data handling.
- Ensure data workflows are observable and support operational recovery.

Required artifacts:

- Data model or schema definition.
- Data pipeline design.
- Source-to-target mapping.
- Data quality rules.
- Data validation and reconciliation evidence.

Primary standards:

- Data Engineering Standard.
- Data Quality Standard.
- Data Governance Standard.
- Privacy and Retention Standard.

### QA / Test Engineer

Initial implementation status: implemented for v1 QA & Tech Details handoff. See [QA / Test Engineer Standards](standards/qa-test-engineer/README.md).

Owns test strategy, test coverage, defect validation, regression confidence, and release quality evidence.

Responsibilities:

- Define test strategy based on risk, requirements, and architecture.
- Create and maintain test cases, test data, and automated checks where appropriate.
- Validate acceptance criteria, edge cases, regressions, and non-functional expectations.
- Validate epic-level testing in `QA Testing` and send failed epics back to development.
- Identify and maintain regression and end-to-end tests across epics that have reached at least `Exit Amigos`.
- Run regression and end-to-end tests every time an epic reaches `Stage Testing`.
- Document defects with clear reproduction evidence and expected behavior.
- Provide release quality recommendations.

Required artifacts:

- Test strategy or test plan.
- Test cases and test data.
- Regression and end-to-end impact analysis.
- Automated test updates where applicable.
- Defect reports.
- Test execution summary.

Primary standards:

- Test Strategy Standard.
- Test Case Standard.
- Defect Management Standard.
- Release Quality Standard.

### Security Engineer

Owns security requirements, threat modeling, security review, vulnerability management, and secure delivery controls.

Responsibilities:

- Identify security requirements, risks, abuse cases, and control expectations.
- Perform threat modeling for meaningful architecture or data-flow changes.
- Review authentication, authorization, secrets, dependency, and data protection choices.
- Validate vulnerability findings and track remediation.
- Confirm release readiness from a security perspective.

Required artifacts:

- Security requirements.
- Threat model.
- Security review notes.
- Vulnerability findings and remediation plan.
- Security release signoff or risk acceptance.

Primary standards:

- Security Standard.
- Threat Modeling Standard.
- Secure Coding Standard.
- Vulnerability Management Standard.

### DevOps / Platform Engineer

Owns environments, infrastructure, deployment automation, runtime configuration, observability foundations, and platform reliability.

Responsibilities:

- Define and maintain infrastructure, environments, CI/CD, and deployment workflows.
- Manage configuration, secrets handling, build tooling, and release automation.
- Ensure application changes are deployable, observable, and recoverable.
- Support environment parity and reproducible delivery.
- Partner with engineering and operations on incident readiness.

Required artifacts:

- Environment design.
- Infrastructure as code.
- CI/CD pipeline configuration.
- Deployment runbook.
- Observability and alerting configuration.

Primary standards:

- DevOps Standard.
- CI/CD Standard.
- Environment Management Standard.
- Observability Standard.
- Deployment Standard.

## Governance and Control Roles

### Project Manager

Owns project planning, stakeholder coordination, schedule management, budget tracking, and executive communication.

Responsibilities:

- Build and maintain project plans, milestones, timelines, and status reporting.
- Coordinate stakeholders, dependencies, decisions, and escalations.
- Track budget, resource needs, delivery risks, and scope movement.
- Ensure project governance expectations are met.
- Communicate delivery health clearly and regularly.

Required artifacts:

- Project plan.
- Milestone plan.
- Status report.
- RAID log.
- Stakeholder communication plan.

Primary standards:

- Project Management Standard.
- Status Reporting Standard.
- RAID Standard.
- Stakeholder Communication Standard.

### Compliance / Risk Lead

Owns regulatory, policy, audit, and control requirements relevant to the project.

Responsibilities:

- Identify compliance obligations and required controls.
- Review project artifacts for regulatory, audit, contractual, and policy alignment.
- Track risk acceptance, exceptions, and evidence requirements.
- Ensure audit-ready documentation is retained.
- Participate in release readiness when controls are in scope.

Required artifacts:

- Compliance requirements.
- Control mapping.
- Risk assessment.
- Exception or risk acceptance records.
- Audit evidence package.

Primary standards:

- Compliance Standard.
- Risk Management Standard.
- Audit Evidence Standard.
- Records Retention Standard.

### Data Privacy Lead

Owns privacy requirements, personal-data handling, consent expectations, and privacy risk review.

Responsibilities:

- Identify personal, sensitive, regulated, or confidential data.
- Define privacy requirements for collection, use, sharing, retention, and deletion.
- Review designs and data flows for privacy impact.
- Ensure data minimization and purpose limitation are considered.
- Track privacy risks, exceptions, and approvals.

Required artifacts:

- Data classification notes.
- Privacy impact assessment where required.
- Personal-data flow map.
- Retention and deletion requirements.
- Privacy risk decisions.

Primary standards:

- Privacy Standard.
- Data Classification Standard.
- Retention Standard.
- Consent and Data Use Standard.

### Change Manager

Owns organizational change readiness, stakeholder adoption, communication, and training for impacted users.

Responsibilities:

- Assess user, process, support, and business readiness impacts.
- Build communication, training, and adoption plans.
- Coordinate rollout timing with product, delivery, support, and operations.
- Confirm impacted teams can use and support the change.
- Capture adoption risks and post-release feedback.

Required artifacts:

- Change impact assessment.
- Communication plan.
- Training materials.
- Adoption plan.
- Readiness checklist.

Primary standards:

- Change Management Standard.
- Training Standard.
- User Readiness Standard.
- Communication Standard.

## Operations and Lifecycle Roles

### Release Manager

Owns release planning, release coordination, deployment approval flow, and release evidence.

Responsibilities:

- Plan release contents, timing, dependencies, approvals, and rollback expectations.
- Coordinate release readiness across product, engineering, QA, security, operations, and change.
- Confirm release notes, deployment plans, and validation steps are complete.
- Manage release communication and deployment checkpoints.
- Ensure post-release verification is captured.

Required artifacts:

- Release plan.
- Release checklist.
- Release notes.
- Deployment approval record.
- Post-release validation summary.

Primary standards:

- Release Management Standard.
- Deployment Standard.
- Rollback Standard.
- Release Notes Standard.

### Site Reliability / Operations Engineer

Owns production operability, monitoring, incident response, reliability targets, and runtime support readiness.

Responsibilities:

- Define service-level expectations, health checks, alerts, and operational dashboards.
- Validate supportability, incident response, and recovery procedures.
- Participate in production readiness and post-release monitoring.
- Analyze incidents and reliability trends.
- Drive reliability improvements with engineering and platform teams.

Required artifacts:

- Production readiness review.
- Runbook.
- Monitoring and alerting plan.
- Incident response plan.
- Post-incident review where applicable.

Primary standards:

- Production Readiness Standard.
- Reliability Standard.
- Incident Management Standard.
- Runbook Standard.

### Support Lead

Owns support readiness, support workflows, knowledge transfer, and customer or user issue handling.

Responsibilities:

- Define support intake, triage, escalation, and resolution paths.
- Prepare support teams for new or changed functionality.
- Maintain user-facing and support-facing knowledge articles.
- Track support trends and feedback after release.
- Escalate recurring issues into product and engineering workflows.

Required artifacts:

- Support readiness checklist.
- Support playbook.
- Knowledge base articles.
- Escalation matrix.
- Support feedback summary.

Primary standards:

- Support Readiness Standard.
- Knowledge Management Standard.
- Escalation Standard.
- Customer Communication Standard.

### Technical Writer

Owns user, administrator, developer, release, and operational documentation quality.

Responsibilities:

- Create and maintain clear documentation for the intended audience.
- Ensure documentation reflects the current behavior, setup, limits, and known issues.
- Work with product, engineering, QA, and support to validate accuracy.
- Keep documentation discoverable, versioned, and aligned to release scope.
- Convert complex implementation detail into usable guidance.

Required artifacts:

- User documentation.
- Administrator or operator documentation.
- Developer documentation.
- Release documentation.
- Documentation change log where needed.

Primary standards:

- Documentation Standard.
- Style Guide.
- Release Documentation Standard.
- Knowledge Management Standard.

## Codex-Specific Roles

### Codex Orchestrator

Owns how Codex is used across the SDLC, including role prompts, task handoffs, review loops, and artifact discipline.

Responsibilities:

- Define role-specific Codex workflows, prompts, and done criteria.
- Ensure Codex outputs become durable project artifacts.
- Coordinate multi-role Codex handoffs and review steps.
- Improve SDLC instructions based on project retrospectives and lessons learned.
- Republish updated SDLC guidance when the process changes.

Required artifacts:

- Codex role instructions.
- Prompt library.
- Workflow playbooks.
- Artifact templates.
- SDLC change log.

Primary standards:

- Codex Usage Standard.
- Prompt Engineering Standard.
- Artifact Management Standard.
- SDLC Publishing Standard.

### AI Governance Lead

Owns responsible AI usage, AI risk controls, model/tool boundaries, and review expectations for Codex-assisted work.

Responsibilities:

- Define when Codex output requires human review or independent verification.
- Identify AI risks such as hallucination, data leakage, bias, unsafe automation, or unsupported claims.
- Set rules for sensitive data, credentials, external actions, and generated content.
- Ensure AI-assisted work remains traceable, testable, and accountable.
- Review and improve AI governance standards over time.

Required artifacts:

- AI usage policy.
- AI risk assessment.
- Human review requirements.
- Sensitive data handling rules.
- AI exception or approval records.

Primary standards:

- Responsible AI Standard.
- AI Verification Standard.
- Sensitive Data Standard.
- Human Approval Standard.

## Optional Specialist Roles

These roles are added when project scope requires specialized ownership.

### Enterprise Architect

Owns alignment with enterprise strategy, platform direction, reference architecture, and portfolio-level constraints.

Required artifacts:

- Enterprise architecture alignment notes.
- Platform fit assessment.
- Enterprise dependency map.

Primary standards:

- Enterprise Architecture Standard.
- Platform Strategy Standard.

### Integration Engineer

Owns implementation and verification of system-to-system integrations, APIs, events, and file exchanges.

Required artifacts:

- API contract.
- Integration test evidence.
- Error handling and retry design.

Primary standards:

- API Standard.
- Integration Standard.
- Contract Testing Standard.

### Database Administrator

Owns database performance, access controls, backup, recovery, migration safety, and database operational standards.

Required artifacts:

- Database change plan.
- Migration and rollback plan.
- Backup and recovery validation.

Primary standards:

- Database Standard.
- Migration Standard.
- Backup and Recovery Standard.

### Accessibility Specialist

Owns detailed accessibility review, remediation guidance, and accessibility acceptance evidence.

Required artifacts:

- Accessibility audit.
- Accessibility defect log.
- Accessibility acceptance evidence.

Primary standards:

- Accessibility Standard.
- WCAG Review Standard.

### Performance Engineer

Owns load, stress, performance, scalability, and capacity validation.

Required artifacts:

- Performance test plan.
- Performance test results.
- Capacity recommendation.

Primary standards:

- Performance Standard.
- Capacity Planning Standard.

### Procurement / Vendor Manager

Owns vendor selection, contract coordination, license review, third-party risk, and vendor performance tracking.

Required artifacts:

- Vendor assessment.
- License and contract review notes.
- Third-party risk record.

Primary standards:

- Vendor Management Standard.
- Third-Party Risk Standard.
- License Review Standard.

## Initial Role Coverage Checklist

Every Codex SDLC project should explicitly assign ownership for these areas before delivery begins:

- Product direction and acceptance.
- Requirements and business rules.
- Delivery coordination.
- Architecture and technical design.
- User experience.
- Engineering implementation.
- Testing and release quality.
- Security.
- Data and privacy.
- Infrastructure and deployment.
- Operations and support.
- Documentation.
- Release management.
- Codex orchestration.
- AI governance.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.6.0 | 2026-05-25 | Codex | Added QA Testing, Exit Amigos, Stage Testing, and PO acceptance responsibilities. |
| 0.5.0 | 2026-05-25 | Codex | Added developer story-level PR responsibility and Tech Lead PR acceptance responsibility. |
| 0.4.0 | 2026-05-25 | Codex | Marked Software Engineer as a v1 implemented role for Ready for PI and Development handoff. |
| 0.3.0 | 2026-05-25 | Codex | Marked QA / Test Engineer and Technical Lead as v1 implemented roles for QA & Tech Details. |
| 0.2.0 | 2026-05-25 | Codex | Marked BA, UX / UI Designer, and Solution Architect as v1 implemented roles and added document control. |
| 0.1.0 | 2026-05-25 | Codex | Created initial SDLC role catalog. |
