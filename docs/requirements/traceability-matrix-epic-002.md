# EPIC-002 Requirements Traceability Matrix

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
- Requirements link: [EPIC-002 Requirements Analysis](requirements-analysis-epic-002.md)
- Business rules link: [Business Rules Catalog](business-rules.md)
- Backlog link: [Product Backlog](../product/backlog.md)

## Purpose

This matrix traces EPIC-002 acceptance criteria to Business Analyst requirements, business rules, and user stories.

## Epic Acceptance Criteria IDs

The epic currently documents acceptance criteria as bullets. The IDs below are traceability labels for this matrix.

| Acceptance Criterion ID | Epic Acceptance Criterion Summary |
| --- | --- |
| E2-AC-01 | AI players continue to choose only legal moves. |
| E2-AC-02 | AI bidding/trump decisions improve beyond EPIC-001 baseline using a documented rules-based heuristic engine. |
| E2-AC-03 | AI card play accounts for current trick context, trump, led suit, score, and basic team/partner context. |
| E2-AC-04 | AI heuristics are tunable over time without changing core game legality rules. |
| E2-AC-05 | AI simulation benchmark results identify heuristic version or configuration. |
| E2-AC-06 | AI behavior is evaluated primarily through the lightweight composite simulation benchmark. |
| E2-AC-07 | Simulation benchmark definitions, sample sizes, and pass/fail thresholds are documented before acceptance. |
| E2-AC-08 | Benchmark uses minimum 55% AI-vs-baseline win rate over 5,000 games, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail. |
| E2-AC-09 | Initial repeatable scenario catalog covers the confirmed bidding and trump-selection cases. |
| E2-AC-10 | Scenario catalog can later add discard, leading, and trick-play scenarios without changing benchmark strategy. |
| E2-AC-11 | Every AI decision has a player-visible explanation or accessible decision detail view. |
| E2-AC-12 | AI explanations provide high-detail reasoning, main reason, and applicable rules-engine or heuristic reference. |
| E2-AC-13 | AI explanations use progressive disclosure and do not interrupt play by default. |
| E2-AC-14 | Player can submit free-text feedback on AI decisions. |
| E2-AC-15 | Feedback controls are available from the decision detail view instead of permanently occupying table space. |
| E2-AC-16 | Submitted feedback is captured with enough context to review the AI decision later. |
| E2-AC-17 | EPIC-002 does not require online multiplayer support. |
| E2-AC-18 | EPIC-002 provides one standard AI difficulty level. |
| E2-AC-19 | EPIC-002 does not include easy, normal, hard, or other configurable AI difficulty levels. |
| E2-AC-20 | EPIC-002 does not include configurable AI personalities or themed play styles. |

## Requirement Traceability Matrix

| Requirement ID | Requirement Summary | Story / Epic Link | Business Rule Links | Epic Acceptance Criteria | Trace Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| BA2-FR-001 | AI players continue to choose only legal actions. | STORY-009 | BR-012 | E2-AC-01 | Traced | Preserves EPIC-001 legality baseline. |
| BA2-FR-002 | AI consumes game-state context and legal actions before choosing. | STORY-009 | BR-022 | E2-AC-01, E2-AC-02, E2-AC-03 | Traced | Legal action selection stays separate from game legality. |
| BA2-FR-003 | Bidding and trump decisions improve beyond EPIC-001 baseline using rules-based heuristics. | STORY-009, STORY-011 | BR-013, BR-022, BR-023 | E2-AC-02, E2-AC-09 | Traced | Initial scenarios focus on bidding and trump. |
| BA2-FR-004 | Card play considers current trick, trump, led suit, score, and basic team/partner context. | STORY-009 | BR-014, BR-022 | E2-AC-03 | Traced | Non-bidding scenario coverage expands later. |
| BA2-FR-005 | Heuristics are tunable without changing core legality rules. | STORY-009 | BR-022 | E2-AC-04 | Traced | Technical design should keep rules engine and AI tuning separated. |
| BA2-FR-006 | AI decision results identify heuristic version or configuration. | STORY-009, STORY-010 | BR-018, BR-022 | E2-AC-05 | Traced | Needed for benchmark evidence and replay review. |
| BA2-FR-007 | AI quality is evaluated primarily through the lightweight composite benchmark. | STORY-010 | BR-018 | E2-AC-06, E2-AC-07 | Traced | Scenario tests are supporting coverage. |
| BA2-FR-008 | Benchmark includes 55% AI-vs-baseline win rate over 5,000 games. | STORY-010 | BR-018 | E2-AC-08 | Traced | Baseline is EPIC-001 MVP AI. |
| BA2-FR-009 | Benchmark includes average points per hand, bidding scenario pass rate, and fixed-seed guardrail. | STORY-010 | BR-018 | E2-AC-08 | Traced | Avoids relying on win rate alone. |
| BA2-FR-010 | Initial scenario coverage includes confirmed bidding and trump-selection cases. | STORY-011 | BR-023 | E2-AC-09 | Traced | Six initial scenarios are listed in the epic. |
| BA2-FR-011 | Scenario catalog can expand to discard, leading, and trick-play later. | STORY-011 | BR-023 | E2-AC-10 | Traced | Expansion should not change the benchmark model. |
| BA2-FR-012 | Every AI decision has explanation or accessible detail view. | STORY-012 | BR-019 | E2-AC-11 | Traced | Explanation may be accessed through decision detail. |
| BA2-FR-013 | Explanation identifies main reason and applicable rule or heuristic. | STORY-012 | BR-019 | E2-AC-12 | Traced | Examples include trump strength, following suit, protecting partner, and score context. |
| BA2-FR-014 | Explanations use non-intrusive progressive disclosure. | STORY-012 | BR-019 | E2-AC-13 | Traced | Should not interrupt play by default. |
| BA2-FR-015 | Player can submit free-text feedback on AI decisions. | STORY-013 | BR-020 | E2-AC-14, E2-AC-15 | Traced | Feedback starts from decision detail. |
| BA2-FR-016 | Feedback includes enough context for later review. | STORY-013 | BR-020 | E2-AC-16 | Traced | Must include decision and game-state context. |
| BA2-FR-017 | EPIC-002 does not require online multiplayer. | STORY-009 | None currently identified | E2-AC-17 | Traced | Scope safeguard. |
| BA2-FR-018 | EPIC-002 provides one standard difficulty and no configurable difficulty settings. | STORY-009 | BR-017 | E2-AC-18, E2-AC-19 | Traced | Scope safeguard. |
| BA2-FR-019 | EPIC-002 does not include configurable AI personalities. | STORY-009 | BR-021 | E2-AC-20 | Traced | EPIC-006 owns personalities. |
| BA2-NFR-001 | Benchmark runs are repeatable enough to compare AI versions. | STORY-010 | BR-018 | E2-AC-05, E2-AC-08 | Traced | Supports fixed-seed regression guardrails. |
| BA2-NFR-002 | AI decision outputs are serializable for logs, explanations, benchmarks, and future runtime boundaries. | STORY-009, STORY-012 | BR-019, BR-022 | E2-AC-05, E2-AC-11, E2-AC-12 | Traced | Aligns to architecture direction. |
| BA2-NFR-003 | Explanation and feedback UI avoid occupying primary game-table space when inactive. | STORY-012, STORY-013 | BR-019, BR-020 | E2-AC-13, E2-AC-15 | Traced | Keeps interaction non-intrusive. |

## Story Coverage Matrix

| Story ID | Story Summary | Requirement Links | Business Rule Links | Epic Acceptance Criteria | Coverage Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| STORY-009 | Tune Solo AI Heuristic Decisions | BA2-FR-001, BA2-FR-002, BA2-FR-003, BA2-FR-004, BA2-FR-005, BA2-FR-006, BA2-FR-017, BA2-FR-018, BA2-FR-019, BA2-NFR-002 | BR-012, BR-013, BR-014, BR-017, BR-021, BR-022 | E2-AC-01, E2-AC-02, E2-AC-03, E2-AC-04, E2-AC-05, E2-AC-17, E2-AC-18, E2-AC-19, E2-AC-20 | Traced | Core AI behavior story. |
| STORY-010 | Run AI Simulation Benchmark | BA2-FR-006, BA2-FR-007, BA2-FR-008, BA2-FR-009, BA2-NFR-001 | BR-018 | E2-AC-05, E2-AC-06, E2-AC-07, E2-AC-08 | Traced | Primary quality evidence. |
| STORY-011 | Build Initial AI Scenario Catalog | BA2-FR-003, BA2-FR-010, BA2-FR-011 | BR-023 | E2-AC-09, E2-AC-10 | Traced | Starts bidding/trump first. |
| STORY-012 | Explain AI Decisions | BA2-FR-012, BA2-FR-013, BA2-FR-014, BA2-NFR-002, BA2-NFR-003 | BR-019 | E2-AC-11, E2-AC-12, E2-AC-13 | Traced | Progressive disclosure. |
| STORY-013 | Capture AI Decision Feedback | BA2-FR-015, BA2-FR-016, BA2-NFR-003 | BR-020 | E2-AC-14, E2-AC-15, E2-AC-16 | Traced | Feedback is review signal only. |

## Traceability Findings

| Finding ID | Finding | Impact | Recommended Action |
| --- | --- | --- | --- |
| E2-TF-001 | Resolved: benchmark evidence format is specified in the EPIC-002 technical plan as JSON plus Markdown reports. | QA, Product Owner, and Technical Lead have a shared evidence artifact expectation. | Implement benchmark report generation according to the technical plan. |
| E2-TF-002 | Resolved: equal-score heuristic behavior uses deterministic tie-breaking for acceptance behavior. | Repeatability and scenario expectations have a stable technical rule. | Implement and test deterministic tie-break metadata according to the technical plan. |
| E2-TF-003 | EPIC-002 is dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. | EPIC-002 can be planned, but development sequencing must account for EPIC-001 implementation availability. | Sequence EPIC-002 implementation after the needed EPIC-001 engine and baseline AI contracts exist. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.7 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.1.6 | 2026-05-26 | QA / Test Engineer | Accepted EPIC-002 QA evidence after passing test, build, benchmark, and E2E evidence. |
| 0.1.5 | 2026-05-26 | Technical Lead decision | Accepted EPIC-002 implementation evidence for Exit Amigos. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to Ready for PI after traceability remained complete for planning pickup. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Marked EPIC-002 as dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. |
| 0.1.2 | 2026-05-25 | Technical Lead decision | Resolved benchmark evidence format and equal-score tie-break traceability findings. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after traceability was complete enough for QA and Tech Lead work. |
| 0.1.0 | 2026-05-25 | Business Analyst | Created EPIC-002 traceability matrix. |
