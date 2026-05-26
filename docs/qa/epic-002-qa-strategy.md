# EPIC-002 QA Strategy

## Document Control

- Version: 0.1.4
- Status: Draft
- Owner: QA / Test Engineer
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic

- Epic ID: EPIC-002
- Epic status: Exit Amigos
- Epic link: [Solo AI Player Quality](../product/epics.md#epic-002-solo-ai-player-quality)
- Requirements link: [EPIC-002 Requirements Analysis](../requirements/requirements-analysis-epic-002.md)
- Traceability matrix link: [EPIC-002 Requirements Traceability Matrix](../requirements/traceability-matrix-epic-002.md)
- UX brief link: [EPIC-002 AI Quality UX Brief](../ux/epic-002-ai-quality-ux-brief.md)
- Architecture link: [EPIC-002 Solo AI Player Quality Architecture](../architecture/epic-002-solo-ai-quality-architecture.md)

## Strategy Goal

Validate that EPIC-002 improves solo/local AI quality beyond the EPIC-001 baseline while preserving legal gameplay, explainability, feedback capture, and the explicitly limited scope of one standard AI profile. QA must evaluate quality with repeatable evidence rather than subjective play review alone.

## Scope

### In Scope

- AI legal-action preservation.
- Rules-based heuristic decision behavior.
- AI heuristic version or configuration traceability.
- Lightweight composite simulation benchmark evidence.
- 5,000-game AI-vs-EPIC-001-baseline benchmark runs.
- Minimum 55% AI-vs-baseline win-rate threshold.
- Average points per hand reporting.
- Bidding scenario pass-rate reporting.
- Fixed-seed regression guardrail.
- Initial bidding and trump-selection scenario catalog.
- High-detail decision explanations with rules-engine or heuristic references.
- Non-intrusive progressive disclosure for decision details.
- Free-text feedback capture with decision and game-state context.
- One standard AI difficulty profile.
- No configurable AI personalities.
- No online multiplayer dependency.

### Out Of Scope

- Multiplayer fill-in behavior.
- Online table synchronization.
- Human-vs-human AI behavior.
- House-rule-specific AI strategy.
- Multiple AI difficulty levels.
- AI personalities.
- Automated AI learning or retraining from feedback.
- Ranking impact from AI-assisted games.

## Test Levels

| Level | Focus |
| --- | --- |
| Unit tests | Heuristic scoring, legal-action filtering, version metadata, explanation metadata, deterministic tie-break behavior, and feedback payload validation. |
| Contract tests | Game engine to AI request/result shape, legal-action preservation, serializable decision outputs, and no AI mutation of game state. |
| Scenario tests | Six initial bidding and trump-selection scenarios plus scenario-catalog structure extensibility. |
| Benchmark tests | 5,000-game benchmark output, 55% threshold, average points per hand, bidding scenario pass rate, fixed-seed guardrail, and incomplete-run handling. |
| UI integration tests | Decision-detail affordance, explanation content, feedback form, validation, success, error, and focus behavior. |
| End-to-end tests | AI decision to visible explanation to free-text feedback submission in the local game table. |
| Accessibility and responsive checks | Keyboard access, accessible labels, non-color-only status, reduced disruption, and compact landscape-mobile detail/feedback behavior. |

## Benchmark Evidence Format

EPIC-002 benchmark evidence should be emitted as both a machine-readable JSON result and a human-readable Markdown summary. The JSON result is the automation source of truth, and the Markdown summary is the Product Owner and QA review artifact.

Benchmark evidence must include:

| Field | Required |
| --- | --- |
| Benchmark run ID | Yes |
| Run timestamp | Yes |
| AI heuristic version or configuration ID | Yes |
| EPIC-001 baseline AI version or configuration ID | Yes |
| Seed set or seed range | Yes |
| Game count | Yes, must be 5,000 for acceptance benchmark |
| AI-vs-baseline win rate | Yes |
| Win-rate threshold | Yes, minimum 55% |
| Win-rate pass/fail | Yes |
| Average points per hand | Yes |
| Bidding scenario pass rate | Yes |
| Fixed-seed regression result | Yes |
| Incomplete run reason | Required if run does not complete |
| Scenario result summary | Yes |
| Overall benchmark pass/fail | Yes |

This format aligns with the EPIC-002 technical plan. Acceptance benchmark artifacts should be written under `reports/epic-002/benchmarks/` as paired JSON and Markdown files.

## Initial Scenario Catalog

| Scenario ID | Scenario | Expected QA Evidence |
| --- | --- | --- |
| E2-SC-001 | Strong right-bower hand | Setup, legal actions, expected aggressive trump behavior, actual decision, explanation, pass/fail. |
| E2-SC-002 | Weak off-suit hand | Setup, legal actions, expected pass or non-aggressive behavior, actual decision, explanation, pass/fail. |
| E2-SC-003 | Dealer pickup decision | Setup, dealer context, expected pickup/discard decision, actual decision, explanation, pass/fail. |
| E2-SC-004 | Second-round call | Setup after first-round passes, expected eligible suit selection or pass, actual decision, explanation, pass/fail. |
| E2-SC-005 | Partner ordered up | Setup, partner relationship, expected partner-aware bidding response, actual decision, explanation, pass/fail. |
| E2-SC-006 | Loner consideration | Setup with strong maker hand, expected alone/no-alone decision, actual decision, explanation, pass/fail. |

## Quality Gates

| Gate | Required Evidence |
| --- | --- |
| QA & Tech Details completion | EPIC-002 test cases, QA readiness summary, and Technical Lead plan linked from the epic. Testability decisions resolved or documented with owners. |
| Development completion | Automated unit, contract, scenario, benchmark, and UI tests exist for P1 coverage, or exceptions are documented. |
| QA Testing completion | EPIC-002 test execution evidence recorded, benchmark pass/fail report reviewed, failed tests linked to defects. |
| Exit Amigos | QA confirms whether EPIC-002 changes require new regression or end-to-end tests across EPIC-001 local play. |

## Risks And Test Response

| Risk | Test Response |
| --- | --- |
| AI improves benchmark score but still makes bad visible decisions. | Combine benchmark gate with initial scenario catalog, explanation review, and feedback capture tests. |
| AI tuning changes legal-action behavior. | Contract and regression tests verify AI only selects from engine-provided legal actions and game-engine legality remains separate. |
| Benchmark results are not reproducible. | Fixed-seed guardrail and benchmark metadata must record seed set, versions, and configuration. |
| Explanations are too vague to be useful. | Explanation tests require main reason and rules-engine or heuristic reference. |
| Explanation or feedback UI clutters the game table. | Progressive-disclosure and responsive UI tests verify details remain secondary and non-blocking. |
| Feedback lacks enough context for review. | Feedback payload tests require decision ID, game-state context, selected action, explanation reference, AI version, and timestamp. |
| Multiple AI difficulty or personality settings creep into scope. | Negative scope tests verify one standard AI profile and no personality controls. |

## Open QA And Testability Items

None currently identified.

## QA Recommendation For This Stage

EPIC-002 QA strategy is complete. QA completion evidence is recorded in [EPIC-002 QA Completion Summary](epic-002-qa-completion-summary.md).

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.5 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.1.4 | 2026-05-26 | QA / Test Engineer | Accepted EPIC-002 QA evidence after passing test, build, benchmark, and E2E evidence. |
| 0.1.3 | 2026-05-26 | Technical Lead decision | Accepted EPIC-002 implementation evidence for Exit Amigos. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Updated EPIC-002 QA strategy status and recommendation to Ready for PI after planning-readiness cleanup. |
| 0.1.1 | 2026-05-25 | Technical Lead decision | Updated QA strategy after TL resolved deterministic tie-breaks, benchmark report format, feedback persistence, and AI response-time target. |
| 0.1.0 | 2026-05-25 | QA / Test Engineer | Created EPIC-002 QA strategy, benchmark evidence format, scenario catalog, quality gates, and testability risks. |
