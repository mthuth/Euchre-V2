# EPIC-002 Test Cases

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
- QA strategy link: [EPIC-002 QA Strategy](epic-002-qa-strategy.md)

## Purpose

This test case set defines QA coverage for EPIC-002 solo AI quality. It covers Product Owner acceptance criteria, BA requirements, business rules, UX states, benchmark evidence, initial AI scenario catalog, explanation behavior, feedback capture, and out-of-scope safeguards.

## Test Data Conventions

| Test Data ID | Description |
| --- | --- |
| TD2-AI-001 | EPIC-002 standard AI heuristic configuration with a version or configuration ID. |
| TD2-AI-BASELINE-001 | EPIC-001 MVP AI baseline version or configuration used for comparison. |
| TD2-LEGAL-001 | AI decision request with a game-state snapshot and engine-provided legal actions. |
| TD2-NOLEGAL-001 | AI decision request where the game engine supplies no legal actions. |
| TD2-TIE-001 | AI decision fixture where two or more legal actions have equal heuristic scores. |
| TD2-BENCH-001 | 5,000-game benchmark seed set comparing EPIC-002 AI against EPIC-001 MVP AI. |
| TD2-BENCH-FAIL-001 | Benchmark result below the 55% AI-vs-baseline win-rate threshold. |
| TD2-FIXED-SEED-001 | Fixed-seed regression set used to detect quality regressions across AI configurations. |
| TD2-SC-001 | Strong right-bower hand scenario. |
| TD2-SC-002 | Weak off-suit hand scenario. |
| TD2-SC-003 | Dealer pickup decision scenario. |
| TD2-SC-004 | Second-round call scenario. |
| TD2-SC-005 | Partner ordered up scenario. |
| TD2-SC-006 | Loner consideration scenario. |
| TD2-EXPLAIN-001 | AI decision result for bidding, trump, discard, lead, follow, and card-play decisions with explanation metadata. |
| TD2-FEEDBACK-001 | AI decision detail view with selected action, legal actions considered, explanation metadata, game-state context, and AI version. |
| TD2-VIEWPORT-001 | Desktop game table viewport. |
| TD2-VIEWPORT-002 | Landscape mobile game table viewport. |

## Test Cases

### AI Decision Legality And Heuristic Boundary

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-001 | EPIC-002 | STORY-009 | E2-AC-01 | AI selects only engine-provided legal actions | AI decision boundary is available. | TD2-LEGAL-001 | Send AI a state snapshot and legal-action set; run decision. | Selected action is a member of the supplied legal-action set. | Contract | P1 | Yes | Yes | No | QA |
| E2-TC-002 | EPIC-002 | STORY-009 | E2-AC-01 | AI does not invent action when no legal action exists | AI decision boundary is available. | TD2-NOLEGAL-001 | Send AI request with no legal actions. | AI returns an explicit failure or defect signal and does not invent a move. | Negative | P1 | Yes | Yes | No | QA |
| E2-TC-003 | EPIC-002 | STORY-009 | E2-AC-01, E2-AC-04 | AI cannot mutate game state directly | Game engine applies actions through authoritative transition API. | TD2-LEGAL-001 | Run AI decision; inspect game state before engine applies selected action. | AI result contains selected action and metadata only; game state changes only through game engine. | Contract | P1 | Yes | Yes | No | QA |
| E2-TC-004 | EPIC-002 | STORY-009 | E2-AC-02, E2-AC-03 | AI consumes state context and legal actions before scoring | AI heuristic scoring is observable through test hooks or decision explanation. | TD2-LEGAL-001 | Run decision; inspect scoring inputs or explanation context. | Decision output shows relevant game-state facts and legal actions were considered. | Unit | P1 | Yes | Yes | No | QA |
| E2-TC-005 | EPIC-002 | STORY-009 | E2-AC-02, E2-AC-04 | Rules-based heuristic is documented and versioned | AI configuration exists. | TD2-AI-001 | Inspect heuristic configuration and decision metadata. | AI uses named heuristic rules or weights and identifies the configuration version. | Review / Unit | P1 | Yes | Yes | No | QA |
| E2-TC-006 | EPIC-002 | STORY-009 | E2-AC-04 | Tuning changes AI configuration without changing legality rules | Baseline game-engine legal-action tests exist. | TD2-AI-001 | Change AI weights/configuration; run game-engine legal-action regression. | Legal-action rules remain unchanged while AI scores or choices may change. | Regression | P1 | Yes | Yes | No | QA |
| E2-TC-007 | EPIC-002 | STORY-009 | E2-AC-05 | AI decision result identifies heuristic version | AI decision has completed. | TD2-AI-001 | Inspect decision result. | Decision result includes heuristic version or configuration ID. | Unit | P1 | Yes | Yes | No | QA |
| E2-TC-008 | EPIC-002 | STORY-009 | E2-AC-04 | Equal-score decisions use deterministic tie-breaks | Deterministic tie-break approach is implemented. | TD2-TIE-001 | Run equal-score scenario repeatedly with the same AI config. | Same AI config produces repeatable selected action, explanation, and tie-break metadata. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-009 | EPIC-002 | STORY-009 | E2-AC-17 | AI quality improvement does not require online multiplayer | Local AI decision flow is available with multiplayer disabled. | TD2-AI-001 | Run AI decision and scenario tests with no online table/session. | AI improvement and tests run without invite, lobby, WebSocket, or remote player dependency. | Integration | P1 | Yes | Yes | No | QA |
| E2-TC-010 | EPIC-002 | STORY-009 | E2-AC-18, E2-AC-19 | Exactly one standard AI difficulty profile is available | Game setup and AI config are available. | TD2-AI-001 | Inspect setup and AI config. | EPIC-002 provides one standard AI profile and no easy, normal, hard, or other difficulty selectors. | UI / Config | P1 | Yes | Yes | Yes | QA |
| E2-TC-011 | EPIC-002 | STORY-009 | E2-AC-20 | No configurable AI personalities are introduced | Game setup and AI config are available. | TD2-AI-001 | Inspect setup, AI profile config, and decision detail UI. | No configurable AI personality or themed play-style control is present. | UI / Config | P2 | Yes | Yes | Yes | QA |
| E2-TC-012 | EPIC-002 | STORY-009 | E2-AC-03 | AI card play accounts for trick and team context | AI card-play state is available. | TD2-LEGAL-001 | Run AI card-play decision with trump, led suit, score, trick position, and partner context. | Decision output or explanation references relevant trick, trump, led-suit, score, or partner context. | Scenario | P1 | Yes | Yes | No | QA |

### Benchmark Evidence

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-013 | EPIC-002 | STORY-010 | E2-AC-05, E2-AC-06 | Benchmark identifies AI and baseline versions | Benchmark harness is available. | TD2-BENCH-001 | Run benchmark; inspect report metadata. | Report identifies EPIC-002 AI version/configuration and EPIC-001 baseline AI version/configuration. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-014 | EPIC-002 | STORY-010 | E2-AC-07, E2-AC-08 | Acceptance benchmark runs 5,000 games | Benchmark harness is available. | TD2-BENCH-001 | Run acceptance benchmark. | Completed benchmark report records exactly 5,000 games for the primary result. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-015 | EPIC-002 | STORY-010 | E2-AC-08 | Benchmark compares against EPIC-001 MVP AI baseline | EPIC-001 baseline AI is available. | TD2-AI-BASELINE-001, TD2-BENCH-001 | Run benchmark comparison. | Report shows EPIC-002 AI was compared against EPIC-001 MVP AI baseline. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-016 | EPIC-002 | STORY-010 | E2-AC-08 | Benchmark passes minimum 55% AI-vs-baseline win rate | Acceptance benchmark completes. | TD2-BENCH-001 | Inspect win-rate metric. | AI-vs-baseline win rate is at least 55% and report marks win-rate threshold as passed. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-017 | EPIC-002 | STORY-010 | E2-AC-07, E2-AC-08 | Benchmark below 55% fails acceptance | Benchmark result can be simulated or seeded below threshold. | TD2-BENCH-FAIL-001 | Run or inject below-threshold benchmark result. | Report marks benchmark as failed and EPIC-002 acceptance is not met without approved disposition. | Negative | P1 | Yes | Yes | No | QA |
| E2-TC-018 | EPIC-002 | STORY-010 | E2-AC-08 | Benchmark reports average points per hand | Acceptance benchmark completes. | TD2-BENCH-001 | Inspect benchmark report. | Average points per hand is present and tied to the evaluated AI version/configuration. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-019 | EPIC-002 | STORY-010 | E2-AC-08, E2-AC-09 | Benchmark reports bidding scenario pass rate | Scenario catalog is available. | TD2-BENCH-001, TD2-SC-001 through TD2-SC-006 | Run benchmark or scenario summary. | Report includes bidding scenario pass rate and scenario pass/fail counts. | Benchmark | P1 | Yes | Yes | No | QA |
| E2-TC-020 | EPIC-002 | STORY-010 | E2-AC-08 | Fixed-seed regression guardrail detects drift | Fixed-seed regression set exists. | TD2-FIXED-SEED-001 | Run guardrail for current and changed AI config. | Report identifies pass/fail for fixed-seed regression and flags major regression. | Regression | P1 | Yes | Yes | No | QA |
| E2-TC-021 | EPIC-002 | STORY-010 | E2-AC-07, E2-AC-08 | Incomplete benchmark is not treated as pass | Benchmark run can be interrupted or fail. | TD2-BENCH-001 | Trigger incomplete benchmark. | Report marks run incomplete with reason and does not count it as acceptance pass. | Negative | P1 | Yes | Yes | No | QA |
| E2-TC-022 | EPIC-002 | STORY-010 | E2-AC-07 | Benchmark report includes documented thresholds | Benchmark evidence format is implemented. | TD2-BENCH-001 | Inspect benchmark report. | Report includes pass/fail thresholds for win rate, scenario pass rate, and fixed-seed guardrail. | Review / Benchmark | P1 | Yes | Yes | No | QA |

### Initial Scenario Catalog

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-023 | EPIC-002 | STORY-011 | E2-AC-09 | Strong right-bower scenario is present and executable | Scenario harness is available. | TD2-SC-001 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-024 | EPIC-002 | STORY-011 | E2-AC-09 | Weak off-suit scenario is present and executable | Scenario harness is available. | TD2-SC-002 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-025 | EPIC-002 | STORY-011 | E2-AC-09 | Dealer pickup scenario is present and executable | Scenario harness is available. | TD2-SC-003 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-026 | EPIC-002 | STORY-011 | E2-AC-09 | Second-round call scenario is present and executable | Scenario harness is available. | TD2-SC-004 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-027 | EPIC-002 | STORY-011 | E2-AC-09 | Partner ordered-up scenario is present and executable | Scenario harness is available. | TD2-SC-005 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-028 | EPIC-002 | STORY-011 | E2-AC-09 | Loner consideration scenario is present and executable | Scenario harness is available. | TD2-SC-006 | Run scenario. | Scenario defines setup, expected behavior, actual AI decision, explanation, and pass/fail result. | Scenario | P1 | Yes | Yes | No | QA |
| E2-TC-029 | EPIC-002 | STORY-011 | E2-AC-10 | Scenario catalog can add later decision types | Scenario catalog schema exists. | TD2-SC-001 | Add placeholder metadata for discard, leading, and trick-play scenario categories. | Catalog supports later categories without changing benchmark strategy or AI request/result contract. | Review / Unit | P2 | Yes | Yes | No | QA |
| E2-TC-030 | EPIC-002 | STORY-011 | E2-AC-09, E2-AC-10 | Scenario result records AI version and pass/fail | Scenario harness is available. | TD2-SC-001 | Run any scenario and inspect result. | Scenario result includes scenario ID, expected behavior, actual decision, pass/fail, and AI version/configuration. | Scenario | P1 | Yes | Yes | No | QA |

### Explanation And Decision Detail UX

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-031 | EPIC-002 | STORY-012 | E2-AC-11 | Every accepted AI decision type has detail access | AI decisions occur for bidding, trump, discard, lead, follow, and card play. | TD2-EXPLAIN-001 | For each decision type, inspect recent action or affordance. | Each decision has player-visible explanation or accessible decision detail view. | UI | P1 | Yes | Yes | Yes | QA |
| E2-TC-032 | EPIC-002 | STORY-012 | E2-AC-12 | Explanation identifies main reason | Decision detail is open. | TD2-EXPLAIN-001 | Inspect explanation content. | Explanation includes a clear main reason for selected action. | UI / Content | P1 | Yes | Yes | Yes | QA |
| E2-TC-033 | EPIC-002 | STORY-012 | E2-AC-12 | Explanation references rule or heuristic | Decision detail is open. | TD2-EXPLAIN-001 | Inspect explanation content. | Explanation references applicable rules-engine rule ID or heuristic rule ID. | UI / Content | P1 | Yes | Yes | Yes | QA |
| E2-TC-034 | EPIC-002 | STORY-012 | E2-AC-12 | Explanation includes relevant decision context | Decision detail is open. | TD2-EXPLAIN-001 | Inspect detail fields. | Detail includes relevant context such as trump, led suit, score, maker/defender status, partner status, trick position, or card strength. | UI / Content | P1 | Yes | Yes | Yes | QA |
| E2-TC-035 | EPIC-002 | STORY-012 | E2-AC-13 | Explanation uses progressive disclosure | Game table is active after AI decision. | TD2-EXPLAIN-001 | Observe default state; open detail affordance. | Explanation is hidden by default and appears only when player opens detail. | UI | P1 | Yes | Yes | Yes | QA |
| E2-TC-036 | EPIC-002 | STORY-012 | E2-AC-13 | Explanation does not interrupt play by default | Game table is active after AI decision. | TD2-EXPLAIN-001 | Let AI act and continue game flow. | No blocking modal or forced dismissal appears; player can continue normal play. | E2E | P1 | Yes | Yes | Yes | QA |
| E2-TC-037 | EPIC-002 | STORY-012 | E2-AC-11 | Missing explanation is treated as defect | AI decision result lacks explanation metadata. | TD2-EXPLAIN-001 modified without explanation | Render recent AI action. | UI shows concise unavailable state if needed, and QA marks missing explanation as EPIC-002 defect for accepted decision type. | Negative | P1 | Yes | Yes | No | QA |
| E2-TC-038 | EPIC-002 | STORY-012 | E2-AC-13 | Decision detail is keyboard accessible | Game table is active. | TD2-EXPLAIN-001 | Use keyboard to focus, open, read, close detail. | Affordance has accessible name, focus moves into detail, and closing restores focus. | Accessibility | P1 | Yes | Yes | Yes | QA |
| E2-TC-039 | EPIC-002 | STORY-012 | E2-AC-13 | Compact viewport detail preserves critical table context | Game table is active on landscape mobile. | TD2-VIEWPORT-002, TD2-EXPLAIN-001 | Open decision detail. | Detail does not hide player hand, current trick, active player, score, or available actions beyond acceptable temporary overlay behavior. | Responsive | P2 | Yes | Yes | Yes | QA |

### Feedback Capture

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-040 | EPIC-002 | STORY-013 | E2-AC-14, E2-AC-15 | Feedback control is available from decision detail | Decision detail is open. | TD2-FEEDBACK-001 | Inspect detail view. | Feedback entry point is available from the relevant decision detail view. | UI | P1 | Yes | Yes | Yes | QA |
| E2-TC-041 | EPIC-002 | STORY-013 | E2-AC-14 | Player can submit free-text feedback | Feedback form is open. | TD2-FEEDBACK-001 | Enter text and submit. | Free-text feedback submits successfully and confirmation is shown. | E2E | P1 | Yes | Yes | Yes | QA |
| E2-TC-042 | EPIC-002 | STORY-013 | E2-AC-14 | Empty feedback is validated | Feedback form is open. | TD2-FEEDBACK-001 | Submit empty feedback. | Submit is disabled or validation message asks for feedback text. | Negative | P1 | Yes | Yes | Yes | QA |
| E2-TC-043 | EPIC-002 | STORY-013 | E2-AC-16 | Feedback captures decision reference | Feedback submission succeeds. | TD2-FEEDBACK-001 | Inspect captured feedback payload. | Feedback includes decision ID or local correlation ID. | Integration | P1 | Yes | Yes | No | QA |
| E2-TC-044 | EPIC-002 | STORY-013 | E2-AC-16 | Feedback captures game-state context | Feedback submission succeeds. | TD2-FEEDBACK-001 | Inspect captured feedback payload. | Feedback includes hand, trick, action, seat/team, score or relevant game-state context. | Integration | P1 | Yes | Yes | No | QA |
| E2-TC-045 | EPIC-002 | STORY-013 | E2-AC-16 | Feedback captures explanation shown or reference | Feedback submission succeeds. | TD2-FEEDBACK-001 | Inspect captured feedback payload. | Feedback includes the explanation shown to the player or a stable explanation reference. | Integration | P1 | Yes | Yes | No | QA |
| E2-TC-046 | EPIC-002 | STORY-013 | E2-AC-15 | Feedback controls do not permanently occupy table space | Game table is in default state. | TD2-FEEDBACK-001 | Observe table before opening detail; open and close detail. | Feedback controls are absent from primary table by default and only appear in decision detail flow. | UI | P1 | Yes | Yes | Yes | QA |
| E2-TC-047 | EPIC-002 | STORY-013 | E2-AC-16 | Feedback failure does not alter game state or AI behavior | Feedback adapter returns failure. | TD2-FEEDBACK-001 | Submit feedback during local game. | Error is shown, local play remains valid, and AI behavior is not changed by failed feedback. | Negative | P2 | Yes | Yes | Yes | QA |
| E2-TC-048 | EPIC-002 | STORY-013 | E2-AC-14, E2-AC-16 | Feedback does not retrain or retune AI automatically | Feedback has been submitted. | TD2-FEEDBACK-001, TD2-AI-001 | Submit feedback; inspect AI configuration/version. | Feedback is stored as review signal only; AI configuration/version does not change automatically. | Integration | P1 | Yes | Yes | No | QA |
| E2-TC-052 | EPIC-002 | STORY-013 | E2-AC-16 | Feedback local storage retention and export work | Local feedback storage adapter is available. | TD2-FEEDBACK-001 | Submit more than 100 feedback entries, export feedback JSON, then clear local feedback. | The most recent 100 entries are retained, export JSON includes decision and game context, and clear/reset removes local entries without affecting gameplay. | Integration | P1 | Yes | Yes | No | QA |

### Integrated Regression And Scope Safeguards

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E2-TC-049 | EPIC-002 | STORY-009, STORY-010 | E2-AC-01, E2-AC-04, E2-AC-08 | AI tuning regression suite preserves legality and benchmark guardrails | AI configuration changes are ready for validation. | TD2-LEGAL-001, TD2-FIXED-SEED-001, TD2-BENCH-001 | Run legality contract tests, fixed-seed guardrail, and benchmark smoke. | AI remains legal, fixed-seed guardrail passes, and benchmark report remains reviewable. | Regression | P1 | Yes | Yes | No | QA |
| E2-TC-050 | EPIC-002 | STORY-012, STORY-013 | E2-AC-11, E2-AC-14, E2-AC-16 | Decision explanation to feedback E2E flow works | Local game table and AI detail flow are available. | TD2-EXPLAIN-001, TD2-FEEDBACK-001 | Let AI act; open detail; review explanation; submit feedback. | Player can complete explanation and feedback flow without interrupting or corrupting play. | E2E | P1 | Yes | Yes | Yes | QA |
| E2-TC-051 | EPIC-002 | STORY-009 | E2-AC-17, E2-AC-18, E2-AC-19, E2-AC-20 | EPIC-002 scope safeguard smoke test | Game setup/config UI is available. | TD2-AI-001 | Inspect setup/config and run local AI flow. | No multiplayer dependency, no difficulty selector, and no personality selector are introduced. | Regression | P1 | Yes | Yes | Yes | QA |

## Acceptance Criteria Coverage Matrix

| Acceptance Criterion | Related Test Cases | Coverage Status | Known Gaps |
| --- | --- | --- | --- |
| E2-AC-01 | E2-TC-001, E2-TC-002, E2-TC-003, E2-TC-049 | Covered | None. |
| E2-AC-02 | E2-TC-004, E2-TC-005, E2-TC-013, E2-TC-016, E2-TC-023 through E2-TC-030 | Covered | Benchmark execution evidence depends on implementation. |
| E2-AC-03 | E2-TC-004, E2-TC-012, E2-TC-034 | Covered | Initial scenario catalog is bidding-first; discard, leading, and trick-play scenarios are future extensions. |
| E2-AC-04 | E2-TC-003, E2-TC-005, E2-TC-006, E2-TC-008, E2-TC-049 | Covered | Deterministic tie-break behavior is defined in the EPIC-002 technical plan. |
| E2-AC-05 | E2-TC-007, E2-TC-013, E2-TC-018, E2-TC-030 | Covered | None. |
| E2-AC-06 | E2-TC-013 through E2-TC-022 | Covered | None. |
| E2-AC-07 | E2-TC-014, E2-TC-017, E2-TC-021, E2-TC-022 | Covered | None. |
| E2-AC-08 | E2-TC-014 through E2-TC-022, E2-TC-049 | Covered | None. |
| E2-AC-09 | E2-TC-019, E2-TC-023 through E2-TC-030 | Covered | None. |
| E2-AC-10 | E2-TC-029, E2-TC-030 | Covered | None. |
| E2-AC-11 | E2-TC-031, E2-TC-037, E2-TC-050 | Covered | None. |
| E2-AC-12 | E2-TC-032, E2-TC-033, E2-TC-034 | Covered | None. |
| E2-AC-13 | E2-TC-035, E2-TC-036, E2-TC-038, E2-TC-039 | Covered | AI decision computation target is 250 ms p95, measured separately from intentional UI pacing. |
| E2-AC-14 | E2-TC-040, E2-TC-041, E2-TC-042, E2-TC-050 | Covered | None. |
| E2-AC-15 | E2-TC-040, E2-TC-046 | Covered | None. |
| E2-AC-16 | E2-TC-043, E2-TC-044, E2-TC-045, E2-TC-047, E2-TC-048, E2-TC-050, E2-TC-052 | Covered | Feedback persistence is local-only with 100-entry retention, JSON export, and clear/reset behavior. |
| E2-AC-17 | E2-TC-009, E2-TC-051 | Covered | None. |
| E2-AC-18 | E2-TC-010, E2-TC-051 | Covered | None. |
| E2-AC-19 | E2-TC-010, E2-TC-051 | Covered | None. |
| E2-AC-20 | E2-TC-011, E2-TC-051 | Covered | None. |

## Story Coverage Matrix

| Story | Related Test Cases | Coverage Status | Known Gaps |
| --- | --- | --- | --- |
| STORY-009 Tune Solo AI Heuristic Decisions | E2-TC-001 through E2-TC-012, E2-TC-049, E2-TC-051 | Covered | Deterministic tie-break behavior is defined. |
| STORY-010 Run AI Simulation Benchmark | E2-TC-013 through E2-TC-022, E2-TC-049 | Covered | Execution evidence depends on benchmark harness implementation. |
| STORY-011 Build Initial AI Scenario Catalog | E2-TC-023 through E2-TC-030 | Covered | None. |
| STORY-012 Explain AI Decisions | E2-TC-031 through E2-TC-039, E2-TC-050 | Covered | AI decision computation target is 250 ms p95. |
| STORY-013 Capture AI Decision Feedback | E2-TC-040 through E2-TC-048, E2-TC-050, E2-TC-052 | Covered | Local-only feedback persistence, 100-entry retention, JSON export, and clear/reset behavior are defined. |

## Regression And End-To-End Candidates

| Candidate Type | Test Cases | Recommendation |
| --- | --- | --- |
| AI legality and contract regression | E2-TC-001 through E2-TC-008, E2-TC-049 | Automate as permanent gate before any AI tuning change is accepted. |
| Benchmark regression | E2-TC-013 through E2-TC-022, E2-TC-049 | Automate benchmark smoke and fixed-seed guardrail; run full 5,000-game benchmark for acceptance. |
| Scenario regression | E2-TC-023 through E2-TC-030 | Automate all six initial bidding/trump scenarios. |
| Explanation and feedback E2E | E2-TC-031 through E2-TC-050, E2-TC-052 | Automate critical UI path with Playwright after the local game table supports decision details. |
| Scope safeguard regression | E2-TC-009, E2-TC-010, E2-TC-011, E2-TC-051 | Keep in smoke suite to prevent multiplayer, difficulty, or personality scope creep. |

## Open QA Follow-Ups

None currently identified.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.5 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.1.4 | 2026-05-26 | QA / Test Engineer | Accepted EPIC-002 QA evidence after passing test, build, benchmark, and E2E evidence. |
| 0.1.3 | 2026-05-26 | Technical Lead decision | Accepted EPIC-002 implementation evidence for Exit Amigos. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Updated EPIC-002 status to Ready for PI after QA readiness cleanup. |
| 0.1.1 | 2026-05-25 | Technical Lead decision | Updated test cases after TL resolved deterministic tie-breaks, response-time target, and local feedback persistence. |
| 0.1.0 | 2026-05-25 | QA / Test Engineer | Created EPIC-002 test cases, coverage matrix, regression candidates, end-to-end candidates, and QA follow-ups. |
