# EPIC-002 Requirements Analysis

## Document Control

- Version: 0.1.6
- Status: Draft
- Owner: Business Analyst
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic

- Epic ID: EPIC-002
- Epic status: Exit Amigos
- Epic link: [Solo AI Player Quality](../product/epics.md#epic-002-solo-ai-player-quality)

## Business Objective Summary

EPIC-002 improves solo/local AI quality after the EPIC-001 playable MVP baseline. The AI should remain legal, become more credible in bidding, trump selection, card play, and partner-aware decisions, and be measured through repeatable benchmarks and targeted scenarios. Players should also be able to understand why AI decisions happened and submit feedback when a decision feels wrong.

## User and Stakeholder Needs

| User / Stakeholder | Need |
| --- | --- |
| Solo player | Play against and alongside AI that feels more credible than the MVP baseline. |
| Product Owner | Judge AI quality with repeatable evidence rather than subjective play impressions only. |
| Testers | Validate AI improvements through benchmark results, scenario tests, explanations, and feedback records. |
| Future players who rely on AI seats | Benefit from AI behavior that can improve over time without rewriting game legality rules. |

## Current-State Process

1. EPIC-001 provides a solo/local game with 1 human and 3 AI seats.
2. MVP AI must choose legal moves and use basic trump, bidding, and partner-aware play.
3. MVP AI quality is intentionally minimal and may still feel weak or inconsistent.
4. AI behavior is not yet measured by the EPIC-002 benchmark model.
5. AI decisions do not yet have high-detail player-visible explanations or feedback capture.

## Future-State Process

1. The game engine exposes legal actions and game-state context to the AI runtime.
2. The AI heuristic engine selects from legal actions using documented, tunable rules or weights.
3. The AI returns a serializable decision result that includes action, heuristic version or configuration, and explanation details.
4. The player can view a non-intrusive explanation for relevant AI decisions.
5. The player can submit free-text feedback from the decision detail view.
6. AI changes are evaluated through repeatable simulation benchmarks.
7. Bidding and trump-selection scenarios provide targeted coverage for key decisions.
8. Benchmark and scenario evidence is reviewed before EPIC-002 acceptance.

## Functional Requirements

| ID | Requirement | Related Epic / Story |
| --- | --- | --- |
| BA2-FR-001 | EPIC-002 AI players must continue to choose only legal game actions supplied by the game engine. | STORY-009 |
| BA2-FR-002 | The AI decision process must consume game-state context and legal actions before choosing an action. | STORY-009 |
| BA2-FR-003 | AI bidding and trump decisions must improve beyond the EPIC-001 baseline using documented rules-based heuristics. | STORY-009, STORY-011 |
| BA2-FR-004 | AI card-play decisions must consider current trick context, trump, led suit, score, and basic team or partner context. | STORY-009 |
| BA2-FR-005 | AI heuristics must be tunable over time without changing core game legality rules. | STORY-009 |
| BA2-FR-006 | AI decision results must identify the AI heuristic version or configuration used. | STORY-009, STORY-010 |
| BA2-FR-007 | EPIC-002 AI quality must be evaluated primarily through the lightweight composite simulation benchmark. | STORY-010 |
| BA2-FR-008 | The benchmark must include minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI. | STORY-010 |
| BA2-FR-009 | The benchmark must include average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail evidence. | STORY-010 |
| BA2-FR-010 | Initial targeted scenario coverage must include strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration. | STORY-011 |
| BA2-FR-011 | The scenario catalog must allow discard, leading, and trick-play scenarios to be added later without changing the benchmark strategy. | STORY-011 |
| BA2-FR-012 | Every AI decision must have a player-visible explanation or accessible decision detail view. | STORY-012 |
| BA2-FR-013 | AI explanations must identify the main reason for the decision and reference the applicable rules-engine rule or heuristic rule. | STORY-012 |
| BA2-FR-014 | AI explanations must be available through non-intrusive progressive disclosure and must not interrupt play by default. | STORY-012 |
| BA2-FR-015 | Players must be able to submit free-text feedback on AI decisions from the relevant decision detail view. | STORY-013 |
| BA2-FR-016 | Submitted AI feedback must include enough decision and game-state context to review the decision later. | STORY-013 |
| BA2-FR-017 | EPIC-002 must not require online multiplayer support. | STORY-009 |
| BA2-FR-018 | EPIC-002 must provide one standard AI difficulty level and must not include easy, normal, hard, or other configurable difficulty levels. | STORY-009 |
| BA2-FR-019 | EPIC-002 must not include configurable AI personalities or themed play styles. | STORY-009 |

## Non-Functional Requirements

| ID | Requirement | Related Epic / Story |
| --- | --- | --- |
| BA2-NFR-001 | AI benchmark runs must be repeatable enough to compare heuristic versions or configurations. | STORY-010 |
| BA2-NFR-002 | AI decision outputs must be serializable so they can be logged, explained, benchmarked, and reused by future runtime boundaries. | STORY-009, STORY-012 |
| BA2-NFR-003 | AI explanation and feedback UI must avoid occupying primary game-table space when no explanation or feedback action is being used. | STORY-012, STORY-013 |

## Data Requirements

Candidate entities:

- AI heuristic version or configuration.
- AI decision request.
- AI decision result.
- AI explanation.
- AI feedback entry.
- Simulation benchmark run.
- Simulation benchmark result.
- Scenario test case.
- Scenario test result.

Data requirements:

- AI decision results must record selected action, legal-action set reference, relevant game-state context, heuristic version or configuration, and explanation reference.
- Benchmark runs must record AI version, baseline version, seed or seed set, game count, win rate, average points per hand, bidding scenario pass rate, fixed-seed regression result, and pass/fail status.
- Scenario results must record scenario ID, scenario name, expected behavior, actual decision, pass/fail status, and AI heuristic version or configuration.
- Feedback entries must capture free-text feedback, AI decision reference, game-state context, selected action, explanation shown, and timestamp.

## Reporting or Audit Requirements

- EPIC-002 must produce benchmark evidence that can be reviewed by Product Owner, QA, and engineering.
- Benchmark evidence must show whether the 55% AI-vs-baseline target was met.
- Scenario evidence must show pass/fail results for the initial bidding and trump-selection catalog.
- Feedback data must be reviewable without implying automatic model retraining.
- AI explanations must provide enough detail to support player understanding and later review.

## Exceptions and Edge Cases

| ID | Edge Case | Expected Handling |
| --- | --- | --- |
| E2-EC-001 | The game engine supplies no legal actions. | AI must not invent an action; the condition should be surfaced as a game-state defect. |
| E2-EC-002 | Multiple actions have equal heuristic scores. | AI should use a documented deterministic tie-breaker or seeded randomization that is reproducible in tests. |
| E2-EC-003 | A benchmark run fails the 55% win-rate threshold. | EPIC-002 acceptance is not met until tuning, evidence, or Product Owner-approved risk disposition resolves the failure. |
| E2-EC-004 | A scenario passes but simulation performance regresses. | Fixed-seed regression and benchmark evidence should override isolated scenario success. |
| E2-EC-005 | An AI decision lacks explanation data. | The decision fails EPIC-002 explanation acceptance until explanation data is restored. |
| E2-EC-006 | Player feedback is submitted without decision context. | Feedback capture is incomplete and should fail acceptance for that flow. |
| E2-EC-007 | Explanation detail becomes too intrusive during gameplay. | Explanation should move behind progressive disclosure rather than interrupting the table. |

## Assumptions

- EPIC-002 is dependent on EPIC-001 for the playable local game flow, stable rules engine, standard-rule implementation, and MVP AI baseline.
- The simulation benchmark harness can run repeatable 5,000-game benchmark sets.
- EPIC-002 improves one standard AI behavior profile only.
- Player feedback is a review signal and does not automatically retrain or retune AI.
- The initial scenario catalog is intentionally bidding and trump focused.
- Discard, leading, and trick-play scenarios can be added later without changing the benchmark model.

## Open Questions

None currently identified.

## Decisions Needed

| ID | Decision | Owner |
| --- | --- | --- |
| E2-D-001 | No Product Owner scope decision is currently open for EPIC-002. | Product Owner |
| E2-D-002 | Resolved in the EPIC-002 technical plan: benchmark evidence uses JSON plus Markdown reports, and equal-score AI heuristic decisions use deterministic tie-breaking for acceptance behavior. | Technical Lead / Architecture |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.7 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.1.6 | 2026-05-26 | QA / Test Engineer | Accepted EPIC-002 QA evidence after passing test, build, benchmark, and E2E evidence. |
| 0.1.5 | 2026-05-26 | Technical Lead decision | Accepted EPIC-002 implementation evidence for Exit Amigos. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to Ready for PI after planning readiness cleanup. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Marked EPIC-002 as dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. |
| 0.1.2 | 2026-05-25 | Technical Lead decision | Resolved EPIC-002 benchmark evidence format and equal-score AI tie-break behavior. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA handoff artifacts were linked and open items were assigned. |
| 0.1.0 | 2026-05-25 | Business Analyst | Created EPIC-002 requirements analysis. |
