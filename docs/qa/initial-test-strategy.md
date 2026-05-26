# Initial Test Strategy

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: QA / Test Engineer
- Created: 2026-05-25
- Last updated: 2026-05-25

## Test Strategy Goal

Validate that the first solo/local Online Euchre MVP is fair, playable, and reliable with 1 human player, 3 AI seats, standard Euchre rules, and unranked completed-game results. Future testing will extend coverage to player records, ranking, configurable house rules, and 1 to 4 human-player online configurations.

## Test Scope

### In Scope

- Core Euchre rule enforcement.
- Local game setup with 1 human player and 3 AI players.
- No-account game start.
- AI seat fill and AI legal action selection.
- Basic AI trump and bidding logic.
- Basic AI partner-aware play.
- Standard MVP rule behavior.
- MVP standard rule coverage for deck, teams, deal, trump selection, bowers, follow suit, trick winner, scoring, going alone, and first team to 10 points.
- Scoring and match completion.
- Match completion at 10 points.
- Completed-game result display.
- Main UI states and responsive behavior.

### Out of Scope Initially

- Native mobile app testing.
- Payment or wagering flows.
- Persistent player records until EPIC-003 is prioritized.
- Ranking until EPIC-003 is prioritized.
- Configurable house rules until EPIC-004 is prioritized.
- Multiplayer synchronization and disconnect handling until EPIC-005 is prioritized.
- Large-scale public matchmaking load testing until matchmaking is in scope.

## Test Levels

| Level | Focus |
| --- | --- |
| Unit tests | Card model, valid actions, trump/bower ranking, follow-suit behavior, trick winner, scoring, going alone, and standard MVP rules. Future EPIC-003 adds Elo formula tests. |
| Scenario tests | Full hands and matches under known setups. For EPIC-002, the initial scenario catalog starts with AI bidding and trump-selection cases: strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration. |
| AI tests | AI always selects legal actions, uses basic trump/bidding logic, uses basic partner-aware play, and has no MVP difficulty setting dependency. |
| Simulation tests | Primary EPIC-002 AI quality evidence through a lightweight composite benchmark: minimum 55% AI-vs-baseline win rate across 5,000 games against EPIC-001 MVP AI, average points per hand, bidding scenario pass rate, fixed-seed regression guardrail, and documented pass/fail thresholds. |
| Integration tests | Client actions through the local authoritative game engine. |
| End-to-end tests | Start local game, fill AI seats, play game, and show unranked completed-game result. |
| Accessibility checks | Keyboard, contrast, labels, mobile touch targets. |

## Initial Test Matrix

| Area | Required Coverage |
| --- | --- |
| Human player counts | MVP: 1 local human. Future multiplayer: 1, 2, 3, and 4 humans. |
| Account model | MVP: no account creation or login required. Future EPIC-003: email sign-up, no duplicate email addresses, nickname display names, email or magic-link recovery, and soft deletion. |
| AI seats | MVP: 3 AI players. Future multiplayer: 0, 1, 2, and 3 AI players. |
| AI behavior | Legal moves always, basic trump/bidding logic, basic partner-aware play, no difficulty settings. |
| Future AI quality | EPIC-002 uses one standard AI difficulty level; easy/normal/hard settings are out of scope. |
| AI quality measurement | EPIC-002 is judged by a lightweight composite simulation benchmark; scenario tests provide supporting targeted coverage. |
| AI benchmark definition | Primary: minimum 55% AI-vs-baseline win rate over 5,000 games against EPIC-001 MVP AI. Secondary: average points per hand. Targeted: bidding scenario pass rate. Guardrail: no major regression on fixed simulation seeds. |
| AI benchmark thresholds | AI-vs-baseline win-rate target is 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| AI benchmark evidence | EPIC-002 benchmark evidence must include JSON as the automation source of truth and a Markdown summary for Product Owner and QA review. |
| AI scenario catalog | EPIC-002 initial scenario tests focus on strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration. Discard, leading, and trick-play scenarios are added later. |
| AI heuristic tuning | EPIC-002 verifies the tunable rules-based AI heuristic engine separately from core game legality rules. |
| AI tie-breaks | Equal-score AI heuristic choices use deterministic tie-breaking for acceptance behavior. |
| AI explanations | EPIC-002 must verify that every AI decision can show a high-detail explanation that references the applicable rules-engine rule or heuristic rule. |
| AI feedback | EPIC-002 must verify that free-text player feedback can be submitted with enough decision context for review, stored locally, capped at the most recent 100 entries, exported as JSON, and cleared/reset locally. |
| AI response time | EPIC-002 AI decision computation target is 250 ms p95 for local single-decision execution, measured separately from intentional UI pacing. |
| AI personalities | EPIC-002 has no AI personality testing; future EPIC-006 covers personality behavior. |
| Game phases | Deal, bidding, trump selection, discard, trick play, scoring, match end. |
| Standard rules | 24-card deck, 4 seats/2 teams, dealer rotation, two-round trump selection, bowers, follow suit, trick winner, maker/euchre/loner scoring. |
| Match target score | MVP game ends when the first team reaches 10 points. |
| House rules | MVP: no mandatory house rules. Future EPIC-004: each confirmed rule on and off, plus invalid combinations. |
| Records | MVP: match-complete result screen only. Future EPIC-003: account-backed cloud-persisted record fields for wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history; account game history includes completed AI-assisted games marked unranked/no Elo impact; aggregation from completed eligible ranked games; Private/Public visibility with Private default; incomplete, abandoned, and disconnected games count as no-contest and do not impact stats or Elo. |
| Ranking | MVP: no ranking. Future EPIC-003: account-backed cloud-persisted all-time Elo formula tests using starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, no rating floor, all-human ranked games, AI-assisted games excluded from Elo updates while still appearing in game history, Private/Public ranking visibility with Private default, and full leaderboard exclusion for Private players. |
| UI | Latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, Chrome Android landscape, loading, error, and invalid action states. |

## Quality Risks

| Risk | Test Response |
| --- | --- |
| Illegal moves slip through | Exhaustive valid-action tests and E2E invalid-action checks. |
| Scoring defects | Known-hand fixtures and full-match scenario tests. |
| Match-ending defects | Boundary tests for scores below 10, reaching 10, and scores above 10 after a hand. |
| AI degrades experience | Use the lightweight composite benchmark plus curated scenario review for specific decision gaps. |
| Win rate hides weak decisions | Pair win rate with average points per hand, bidding scenario pass rate, and fixed-seed regression checks. |
| Scenario catalog starts too narrow | Treat bidding scenarios as the first catalog slice and keep simulation benchmarks plus play review as coverage for non-bidding behavior until later scenarios are added. |
| AI tuning changes legality | Regression tests verify AI tuning never changes legal-action rules from the core game engine. |
| AI explanations are misleading | Scenario tests verify high-detail explanations align with the selected AI action, game state, and referenced rules-engine or heuristic rule. |
| AI feedback lacks context | Feedback tests verify captured free-text feedback includes hand/trick/action context. |
| Multiplayer race conditions | Server event sequencing tests and reconnect scenarios. |
| Ranking disputes | Future EPIC-003: formula tests and persisted result audit checks. |
| Record aggregation defects | Future EPIC-003: fixture-driven tests for streaks, points for/against, euchres, loners, and partner-history rollups. |
| AI-assisted history ambiguity | Future EPIC-003: tests verify AI-assisted games appear in game history with no Elo changes and no ranked aggregation impact. |
| No-contest stats leakage | Future EPIC-003: tests verify incomplete, abandoned, and disconnected games appear only as no-contest and do not change record fields or Elo. |
| Account identity defects | Future EPIC-003: tests verify email sign-up, duplicate-email prevention, nickname display names, email or magic-link recovery, and soft deletion behavior. |
| Privacy regression | Future EPIC-003: default-Private visibility tests, explicit Private/Public opt-in/opt-out coverage for record and ranking views, and leaderboard tests proving Private players are hidden entirely. |
| Rule variants conflict | Configuration validation tests. |

## Entry Criteria For QA & Tech Details

- Product Owner confirmed no mandatory MVP house rules on 2026-05-25.
- BA requirements and business rules are updated.
- Architecture identifies authoritative local game state model and future multiplayer constraints.
- Ranking formula is explicitly deferred from MVP; future EPIC-003 uses all-time Elo with Simple Standard parameters.
- Disconnect policy is explicitly deferred from MVP.

## QA Questions And Future-Scope Notes

| ID | Question |
| --- | --- |
| QAQ-001 | What AI quality metrics should define "good enough" for MVP? Resolved baseline: legal moves always, basic trump/bidding, basic partner-aware play, no difficulty settings. |
| QAQ-002 | Future EPIC-003: should ranked games require all-human play, or can AI-filled games count? Resolved 2026-05-25: AI-assisted games do not update human Elo rankings. |
| QAQ-003 | What browsers and device sizes are required for release acceptance? Resolved by TLQ-001 in the EPIC-001 technical plan: latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, and Chrome Android landscape. |
| QAQ-004 | Future EPIC-005: what is the acceptable reconnect window after disconnect? Non-blocking for EPIC-001 Ready for PI because multiplayer and disconnect handling are deferred from MVP scope. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.38 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 QA coverage for account identity details. |
| 0.1.37 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 QA coverage for no-contest games not impacting stats or Elo. |
| 0.1.36 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 QA coverage for AI-assisted games appearing in history with no Elo impact. |
| 0.1.35 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 QA coverage for hiding Private players entirely from leaderboards. |
| 0.1.34 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record aggregation test coverage for streaks, points for/against, euchres, loners, and partner history. |
| 0.1.33 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 privacy test coverage for Private/Public visibility with Private as the default. |
| 0.1.32 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Simple Standard Elo test coverage: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.1.31 | 2026-05-25 | Technical Lead decision | Added EPIC-002 technical verification expectations for benchmark reports, deterministic tie-breaks, local feedback storage, and AI compute-time target. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 privacy test coverage for configurable, private-by-default record and ranking visibility. |
| 0.1.29 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record field test coverage for wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details for QA and Technical Lead handoff. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 records are account-backed and cloud-persisted. |
| 0.1.26 | 2026-05-25 | QA / Test Engineer | Marked future-scope QA questions as non-blocking for EPIC-001 Ready for PI. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranked records require an account. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranking scope is all-time. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for future EPIC-003. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Selected Elo as the future EPIC-003 ranking formula. |
| 0.1.21 | 2026-05-25 | Technical Lead decision | Updated EPIC-001 integration-test wording to use the local authoritative game engine instead of server-authoritative game state. |
| 0.1.20 | 2026-05-25 | Technical Lead decision | Updated QAQ-003 to reference the resolved Lean MVP browser matrix from the EPIC-001 technical plan. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Entry Amigos after QA readiness completion. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 lightweight composite benchmark definition. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 scenario test catalog starts with bidding scenarios and expands over time. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Added QA expectations for tunable rules-based AI heuristics. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Deferred AI personality testing to future EPIC-006. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Added EPIC-002 QA expectations for AI explanations and player feedback. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Confirmed simulation benchmarks are the primary EPIC-002 AI quality evidence. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI quality testing targets one standard difficulty level. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP tests require match-complete screen only, not local history. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Added explicit MVP standard-rule test coverage. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Added MVP AI baseline test expectations and resolved AI difficulty setting scope. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Added no-account MVP start coverage. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Added MVP test coverage for first team to 10 points. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Removed ranking from MVP test scope and deferred ranking tests to EPIC-003. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Confirmed no mandatory house rules for MVP and updated QA scope. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated test strategy for solo/local MVP before multiplayer expansion. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial test strategy. |
