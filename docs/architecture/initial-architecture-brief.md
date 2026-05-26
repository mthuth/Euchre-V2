# Initial Architecture Brief

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Solution Architect
- Created: 2026-05-25
- Last updated: 2026-05-25

## Architecture Goal

Support a solo/local first Euchre MVP with deterministic standard-rule enforcement, AI-filled seats, and unranked completed-game results. The architecture should not block future player records, ranking, configurable house rules, or real-time online multiplayer.

The EPIC-001 implementation stack is accepted in [ADR-001](adrs/adr-001-technology-stack.md): TypeScript, Vite + React, npm workspaces, shared game-engine and AI packages, Vitest, React Testing Library, Playwright, local-first deployment, and no gameplay API for MVP actions or results.

## Proposed System Capabilities

| Capability | Responsibility |
| --- | --- |
| Web client | Render the game table, player hand, prompts, setup, and completed-game result. Future scope includes records and ranking. |
| Game engine | Own core Euchre rules, valid actions, trick resolution, hand scoring, and match scoring. |
| Real-time session service | Future capability: synchronize table state and player actions across connected clients using native WebSockets. Realtime implementation is deferred for EPIC-001. |
| AI engine | Select legal AI actions through a separate worker/service boundary using a tunable rules-based heuristic engine; future EPIC-002 must expose decision explanations. |
| Persistence layer | Not required for MVP local history; future scope includes account-backed cloud persistence for players, email-based account identity, records, rankings, approved record fields, privacy settings, account soft deletion, and persisted game history. |
| Ranking service | Future EPIC-003 capability using account-backed, cloud-persisted all-time Elo with Simple Standard parameters: starting rating 1200, K-factor 32, team rating as average of both teammates, no provisional state, and no rating floor; not required for MVP. |
| Audit/logging | Future capability: preserve enough game history to debug invalid states, including completed AI-assisted games marked no Elo impact and incomplete/abandoned/disconnected games marked no-contest, with at least the most recent 100 completed games retained once audit/replay persistence exists; future ranking disputes require additional audit detail. |
| AI feedback capture | Future EPIC-002 capability: capture player feedback on AI decisions with game-state context. |

## Architectural Principles

- Game rules should be deterministic and testable outside the UI.
- EPIC-001 should implement standard Euchre rules first; future house-rule configuration should not require rewriting the core rules engine.
- MVP standard rules should be encoded as explicit rule definitions rather than implicit UI behavior.
- The game engine should be authoritative for game state; future online play should preserve server-authoritative state.
- Clients should submit intended actions, not directly mutate game state.
- AI players should use the same legal-action interface as human players.
- MVP AI does not require configurable difficulty settings.
- AI decision-making should run through a separate worker/service boundary so AI execution stays isolated from UI rendering and core game legality.
- AI action presentation timing should be UI-controlled and tunable so AI turns feel natural without changing rules-engine behavior.
- Future EPIC-002 AI decision logic should live in a tunable heuristic/rules engine that consumes legal actions from the core game engine.
- AI tuning must not change the core game engine's definition of legal actions.
- Future EPIC-002 benchmark architecture should support a lightweight composite model: minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail.
- Future EPIC-002 scenario test architecture should support a bidding-first catalog that starts with strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration, then expands to discard, lead, and trick-play cases over time.
- Future EPIC-002 AI decisions should produce structured high-detail explanation data separate from UI copy, including applicable rules-engine or heuristic rule references.
- Future EPIC-002 AI feedback should capture free-text feedback with enough context for review without automatically changing AI behavior.
- Future EPIC-002 explanation and feedback UI should be non-intrusive and use progressive disclosure over modal interruption or permanent game-table controls.
- House-rule configuration should be data-driven where practical.
- Future records and rankings should be derived from completed game outcomes, not transient client state.
- Future EPIC-003 PlayerRecord data should support wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- Future EPIC-003 account identity should support email sign-up, no duplicate email addresses, nickname display names, email or magic-link recovery, and soft deletion.
- Future EPIC-003 PlayerRecord aggregation should use completed eligible ranked games and hand outcomes: current win/loss streak, final-score points for/against, euchres by the player's team, successful loners by the player's team, and partner rollups by authenticated teammate account.
- Future EPIC-003 game history should include completed AI-assisted games while excluding them from Elo updates and ranked aggregation.
- Future EPIC-003 game history and state models should represent no-contest outcomes for incomplete, abandoned, and disconnected games and exclude them from stat and Elo aggregation.
- Future EPIC-003 record and ranking visibility should support only Private and Public values, default to Private, be player-configurable, and be enforced before any leaderboard, profile, or shared record display. Private players should be omitted entirely from leaderboard result sets.

## Candidate Domain Model

- Player.
- Table.
- Seat.
- Match.
- Hand.
- Trick.
- Card.
- Action.
- RuleConfig.
- AIProfile.
- MatchResult.
- PlayerRecord.
- RecordPrivacySetting.
- All-time Elo ranking.

## Key Decisions Needed

| ADR Candidate | Decision Needed |
| --- | --- |
| ADR-001 | Accepted in [ADR-001](adrs/adr-001-technology-stack.md): TypeScript, Vite + React, Express if an API/runtime is needed, small single-repo shared-package shape, pure game-engine and consuming AI package boundaries, React local state/useReducer, Vitest/React Testing Library/Playwright, npm, local-first EPIC-001 deployment, and no API for EPIC-001 gameplay actions/results. |
| ADR-002 | Real-time communication model. Realtime implementation is deferred for EPIC-001; native WebSockets are selected for future multiplayer in [ADR-002](adrs/adr-002-real-time-communication-model.md). |
| ADR-003 | Accepted in [ADR-003](adrs/adr-003-authentication-and-guest-model.md): no auth for EPIC-001; EPIC-003 ranked records require email-based accounts with nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion; remaining multiplayer authentication and guest model details are deferred until multiplayer epic design. |
| ADR-004 | Persistence technology. |
| ADR-005 | Accepted in [ADR-005](adrs/adr-005-ranking-scope-and-human-only-rankings.md): rankings apply only to human players; AI seats do not receive ranked identities or leaderboard positions. |
| ADR-006 | Accepted in [ADR-006](adrs/adr-006-ai-strategy-and-runtime-model.md): AI uses a separate worker/service boundary, tunable heuristic engine, lightweight composite simulation benchmarks, and a bidding-first scenario catalog. |
| ADR-007 | Accepted in [ADR-007](adrs/adr-007-audit-and-replay-history-retention.md): retain enough audit/replay history for at least the most recent 100 completed games once persistence exists. |

## Non-Functional Risks

| Risk | Mitigation Direction |
| --- | --- |
| Multiplayer state divergence | Server-authoritative state and event sequencing. |
| AI feels too weak | Lightweight composite simulation benchmarks, a bidding-first scenario catalog, play review, and iterative strategy tuning. |
| House-rule complexity | Rule catalog, configuration validation, modular rule engine. |
| Ranking fairness | Future EPIC-003 uses all-time Elo and excludes AI-assisted games from human Elo updates. |
| Disconnects corrupt games | Defined reconnect/substitution/forfeit policy and durable state transitions. |

## Initial Recommendation

Start with a small but rigorous rules engine and simulation harness before building ranking or real online multiplayer. A reliable game engine will reduce defects in AI, future multiplayer synchronization, scoring, and ranking.

## Epic-Specific Architecture Artifacts

| Epic | Artifact | Notes |
| --- | --- | --- |
| EPIC-002 | [Solo AI Player Quality Architecture](epic-002-solo-ai-quality-architecture.md) | Documents AI decision boundaries, heuristic model, benchmarks, explanations, feedback capture, NFRs, integrations, and resolved technical decisions for solo AI quality. |
| EPIC-002 | [Technical Implementation Plan](../technical/epic-002-technical-plan.md) | Documents Technical Lead implementation tasks, resolved handoff decisions, contracts, benchmark artifacts, local feedback persistence, and verification expectations. |

## Open Architecture Questions

| ID | Question |
| --- | --- |
| AQ-001 | Resolved in ADR-001 for EPIC-001: use a Vite + React web app with local/direct shared-package calls; keep Express available only if an API/runtime becomes needed. |
| AQ-002 | Resolved in ADR-003 for EPIC-001 and EPIC-003: no auth for local MVP; ranked records require email-based accounts with nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion; remaining multiplayer authentication and guest model details are deferred until multiplayer epic design. |
| AQ-003 | Resolved in ADR-002: defer realtime for EPIC-001 and use native WebSockets for future multiplayer game actions and state updates. |
| AQ-004 | Resolved in ADR-006: AI decision-making runs through a separate worker/service boundary. |
| AQ-005 | Resolved in ADR-007: once audit/replay persistence exists, retain enough game history for at least the most recent 100 completed games. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.49 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 account identity details: email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |
| 0.1.48 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 no-contest outcomes for incomplete, abandoned, and disconnected games do not impact stats or Elo. |
| 0.1.47 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 AI-assisted games appear in game history but do not update Elo. |
| 0.1.46 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Private players are hidden entirely from leaderboards. |
| 0.1.45 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 PlayerRecord aggregation rules for streaks, points for/against, euchres, loners, and partner history. |
| 0.1.44 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 privacy visibility options are Private and Public only, with Private as the default. |
| 0.1.43 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Simple Standard Elo parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.1.42 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record and ranking privacy settings are configurable and private by default. |
| 0.1.41 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 PlayerRecord fields: wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.1.40 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 0.1.39 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 records are account-backed and cloud-persisted. |
| 0.1.38 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranked records require an account. |
| 0.1.37 | 2026-05-25 | Solution Architect | Added EPIC-002 solution architecture artifact link. |
| 0.1.36 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranking scope is all-time. |
| 0.1.35 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for future EPIC-003. |
| 0.1.34 | 2026-05-25 | Product Owner decision | Selected Elo as the future EPIC-003 ranking formula. |
| 0.1.33 | 2026-05-25 | Product Owner decision | Updated architecture brief wording to reflect the accepted ADR-001 implementation stack. |
| 0.1.32 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.1.31 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.1.29 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 lightweight composite benchmark architecture. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Accepted ADR-007: retain audit/replay history for at least the most recent 100 completed games once persistence exists. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Accepted ADR-006: AI decision-making uses a separate worker/service boundary. |
| 0.1.26 | 2026-05-25 | Product Owner decision | Accepted ADR-005: rankings apply only to human players. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Accepted ADR-003: defer future authentication and guest model until multiplayer epic design. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 scenario test architecture starts with bidding scenarios and expands over time. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Added non-intrusive progressive disclosure expectation for AI explanation and feedback UI. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Accepted ADR-001 and recorded no API for EPIC-001 gameplay actions/results. |
| 0.1.21 | 2026-05-25 | Product Owner decision | Recorded pure game-engine and consuming AI package boundaries for ADR-001. |
| 0.1.20 | 2026-05-25 | Product Owner decision | Added tunable UI-controlled AI action pacing expectation. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Recorded Express as ADR-001 Node server framework. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Accepted ADR-002: defer realtime for EPIC-001 and select native WebSockets for future multiplayer. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Recorded local-first deployment target for EPIC-001 in ADR-001. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Recorded npm as ADR-001 package manager and workspace tool. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Recorded Vitest, React Testing Library, and Playwright as ADR-001 testing stack. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Recorded React local state/useReducer as MVP state management approach for ADR-001. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Recorded small single-repo shared-package project shape for ADR-001. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Recorded Vite + React for ADR-001 frontend framework and build tooling. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Recorded TypeScript for React and Node in ADR-001. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Added EPIC-002 architecture direction for a tunable rules-based AI heuristic engine. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Added EPIC-002 architecture expectations for AI explanations and feedback capture. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI quality should be evaluated by simulation benchmarks. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Removed MVP local-history persistence expectation. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Added architecture expectation that MVP standard rules are explicit and testable. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Added MVP AI baseline architecture expectations. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Confirmed no account/authentication requirement for MVP. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Removed ranking from MVP architecture scope and deferred it to EPIC-003. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Clarified that MVP uses standard rules with future house-rule extensibility. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated architecture direction for solo/local MVP before real-time multiplayer. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial architecture brief. |
