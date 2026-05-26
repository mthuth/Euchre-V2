# EPIC-001 Technical Implementation Plan

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Technical Lead
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic Link

- Epic: [EPIC-001: Solo/Local Playable Euchre MVP](../product/epics.md#epic-001-sololocal-playable-euchre-mvp)
- Epic status: Stage Testing
- Priority: P1
- Effort: 48 story points

## Implementation Summary

EPIC-001 should be implemented as a local-first TypeScript Euchre application using the stack accepted in [ADR-001](../architecture/adrs/adr-001-technology-stack.md). The first delivery should create a Vite + React web client, a deterministic shared game engine package, and a separate AI package that chooses from legal actions exposed by the game engine.

The current workspace contains documentation only. No application source tree exists yet, so initial engineering work includes scaffolding the repository shape from ADR-001 before implementing the game loop.

EPIC-001 gameplay actions and results should stay local/direct in the web client. No gameplay API, authentication, persistence, ranking, online multiplayer, or house-rule configuration is required for MVP acceptance.

## Impacted Systems And Components

| Area | EPIC-001 Impact |
| --- | --- |
| `apps/web` | New Vite + React app for local game setup, table play, AI seat display, prompts, score, current trick, and match-complete result. |
| `packages/game-engine` | New pure TypeScript package for cards, rule config, match state, legal actions, bidding, discard, trick resolution, scoring, dealer rotation, and match completion. |
| `packages/ai` | New TypeScript package for MVP AI decisions using legal actions and basic trump, bidding, discard, and partner-aware card-play heuristics. |
| Test tooling | New Vitest, React Testing Library, and Playwright setup per ADR-001. |
| `apps/api` | Not required for EPIC-001 gameplay. Create only if a concrete local runtime need appears during implementation. |
| Persistence | Not required for EPIC-001. Completed result is shown in memory only. |
| Realtime transport | Not required for EPIC-001. Future multiplayer remains deferred to EPIC-005. |

## Ownership Boundaries

- The game engine owns legal action calculation and state transitions.
- The AI package may score and select legal actions, but it must not create legal actions or bypass validation.
- The React app owns presentation state, user prompts, disabled controls, animation or pacing delays, and restart flow.
- UI timing must not change rules-engine outcomes.
- Future API, WebSocket, persistence, ranking, and account concerns must not be embedded into EPIC-001 game-engine logic.

## Domain Model And Contracts

The first implementation should keep these objects explicit, typed, and serializable so future transports can reuse them:

- `Card`: suit and rank, with helpers for effective suit under trump.
- `Seat`: seat index, team, display name, and controller type of `human` or `ai`.
- `RuleConfig`: MVP standard rules, fixed for EPIC-001.
- `MatchState`: score, dealer, current hand, completed result, and lifecycle status.
- `HandState`: hands, kitty/up-card, trump selection round, maker, lone player, tricks, and current turn.
- `LegalAction`: pass, order up, call trump, discard, go alone selection where applicable, and play card.
- `GameAction`: player or AI intent submitted to the engine.
- `ActionResult`: accepted state transition or rejected action with a stable reason.
- `AiDecisionRequest`: game-state snapshot, seat, and legal actions.
- `AiDecisionResult`: selected legal action and optional internal reason string for debugging.
- `MatchResult`: winning team, final score, and unranked completion metadata.

## Resolved Technical Decisions

| ID | Decision | Source |
| --- | --- | --- |
| TLQ-001 | EPIC-001 release acceptance uses the Lean MVP browser matrix: latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, and Chrome Android landscape. | Technical Lead decision |
| TLQ-002 | The initial dealer may be random or assigned by implementation. Automated tests may use an explicit seed or fixture to make dealer-dependent scenarios deterministic. | Technical Lead decision |
| TLQ-003 | Going alone should be handled as a separate immediate follow-up prompt after a player or AI makes trump. The make-trump action selects the trump outcome; the follow-up prompt captures whether the maker plays alone. | Technical Lead decision |
| TLQ-004 | MVP debug visibility should be player-friendly only by default: recent action/status messages, blocked-action explanations, and recoverable error messaging may be visible in the game UI. Detailed engine state, legal-action lists, AI scoring details, fixtures, and replay/debug controls should be development-only behind an explicit local toggle such as a query parameter or development build flag. | Technical Lead decision |

## Data, API, Integration, And Configuration Impacts

- No database schema or migration is needed for EPIC-001.
- No gameplay REST API is needed for EPIC-001.
- No WebSocket integration is needed for EPIC-001.
- No account, guest identity service, or authentication integration is needed for EPIC-001.
- No environment variables are required unless the implementation later adds optional local tooling.
- Rule configuration should exist as an internal typed constant for MVP standard Euchre rules, not as a user-facing setup choice.
- AI action pacing should be configurable in UI code, such as a local constant, so QA can tune readability without changing rules or AI decisions.

## Engineering Task Breakdown

| Task | Effort | Purpose | Related Story / Criteria | Code Area | Dependencies | Test Expectation | Review Expectation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Scaffold TypeScript workspace | 3 pts | Establish the accepted ADR-001 project shape and scripts. | EPIC-001 architecture readiness | root, `apps/web`, `packages/*` | ADR-001 | Install, typecheck, and default test script run locally. | Confirm package boundaries and minimal dependencies. |
| Define game domain types | 3 pts | Create shared typed model for cards, seats, teams, match, hand, tricks, and actions. | STORY-003 legal hand play | `packages/game-engine` | Scaffold | Unit tests for card identity and effective suit helpers. | Confirm serializable objects and no UI dependencies. |
| Implement MVP rule config | 3 pts | Encode fixed standard Euchre rules. | Standard rules acceptance | `packages/game-engine` | Domain types, BR/SR rules | Unit tests cover deck, trump ranking, non-trump ranking, and left bower behavior. | Confirm no user-facing house-rule choices. |
| Implement match and hand state machine | 8 pts | Support setup, deal, bidding rounds, dealer pickup/discard, trick play, scoring, dealer rotation, and match completion. | STORY-003, match to 10 | `packages/game-engine` | Rule config | Unit and scenario tests for valid phases and state transitions. | Confirm deterministic transitions and rejected illegal actions. |
| Implement legal-action engine | 5 pts | Return legal actions for each seat and phase. | Illegal actions blocked | `packages/game-engine` | State machine | Unit tests for follow suit, bidding options, discard, lone option, and completed match lockout. | Confirm UI and AI cannot invent valid moves. |
| Implement MVP AI baseline | 5 pts | Choose legal actions with basic trump/bidding and partner-aware card play. | STORY-001 AI seat fill and AI action criteria | `packages/ai` | Legal-action engine | AI tests assert only supplied legal actions are selected and baseline heuristics are covered. | Confirm AI consumes game engine contracts only. |
| Add local AI runner boundary | 3 pts | Keep AI execution behind a worker-style adapter per ADR-006 without overbuilding backend runtime. | AI architecture | `apps/web`, `packages/ai` | MVP AI | Unit tests or integration tests for request/response shape and fallback on invalid decision. | Confirm boundary is serializable and replaceable later. |
| Build local game setup UI | 3 pts | Let one human start a standard local game with three AI seats and no account. | STORY-001 | `apps/web` | Engine setup | Component tests for setup and visible AI labels. | Confirm no login, house-rule, ranking, or multiplayer path blocks MVP start. |
| Build game table UI | 5 pts | Show dealer, trump, score, active player, current trick, player hand, prompts, legal actions, and AI labels. | EPIC-001 table acceptance | `apps/web` | State machine, legal actions | Component tests for visible state and disabled/hidden illegal actions. | Confirm responsive layout follows UX brief. |
| Build AI turn orchestration | 3 pts | Advance AI turns without human input using readable UI-controlled pacing. | AI seats act automatically | `apps/web` | AI runner | Integration tests for AI auto-action progression. | Confirm pacing does not alter engine state or rules. |
| Build match-complete screen and restart | 2 pts | Show unranked final result and allow starting another local game. | Match-complete result | `apps/web` | Match completion | E2E test completes or fast-forwards a match and verifies final score/result. | Confirm no persistent history or ranking is implied. |
| Add full local flow E2E coverage | 5 pts | Prove MVP playability at browser level. | EPIC-001 acceptance | `apps/web`, Playwright | UI and engine complete | Playwright start-game-to-result flow, plus invalid-action behavior where feasible. | Confirm tests assert player-visible behavior. |

Total implementation effort: 48 story points.

## Sequencing Notes

1. Scaffold the workspace and test tooling first.
2. Build the game engine before the table UI, because legality and scoring are the highest-risk acceptance items.
3. Add the AI package after legal actions are stable so AI cannot duplicate rules.
4. Build a thin local table UI once the engine can run a hand through deterministic tests.
5. Add AI pacing, responsive polish, and match-complete flow after the core loop is playable.
6. Add E2E coverage after stable player-visible selectors and flow states exist.

## Test Automation And Verification Expectations

- Unit tests must cover card ranking, left bower effective suit, legal-action generation, follow-suit enforcement, trick winner resolution, scoring, going alone, and match completion at 10 points.
- Scenario tests should cover at least one full hand for maker scoring, euchre scoring, loner scoring, and all-pass hand advancement.
- AI tests must prove MVP AI always chooses one of the legal actions supplied by the engine.
- UI tests must verify setup, AI labels, disabled or unavailable illegal actions, current state display, and match-complete result display.
- E2E tests must cover starting a local game with one human and three AI seats and reaching a completed unranked result. If a full real-time browser match is too slow for CI, the E2E path may use a deterministic fixture or test helper while preserving player-visible flow.
- Release acceptance must include the Lean MVP browser matrix: latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, and Chrome Android landscape.
- Run at minimum `npm test`, `npm run typecheck`, and the Playwright local flow before EPIC-001 exits development into QA Testing.

## Observability And Operational Considerations

- EPIC-001 is local-first and does not need production observability infrastructure.
- Keep a local debug log or in-memory recent-action list during development to diagnose invalid states.
- Engine rejection reasons should be stable enough for tests and UI messaging, but they do not need to become public API codes yet.
- Development-only debug views must not appear in the default MVP player experience.
- Avoid storing personally identifiable information because MVP has no account or persistent player profile.
- Do not persist local game history for EPIC-001 unless a later Product Owner decision changes scope.

## Error Handling And Recovery

- Illegal human actions must be rejected by the game engine and prevented or disabled in the UI where practical.
- If AI returns an invalid action, the AI runner should reject it and use a deterministic legal fallback, while logging enough local debug context to fix the heuristic.
- If a hand reaches an impossible state, the UI should show a recoverable error with restart available rather than continuing corrupted play.
- Restart should create a new local match state and clear transient UI state.

## Rollback And Recovery Considerations

- No database rollback path is needed for EPIC-001.
- Source rollback should be package-scoped where possible: game-engine changes should be independently testable from UI polish changes.
- If AI heuristics create unstable play, keep the legal-action engine unchanged and roll back only AI selection logic.
- If responsive UI changes regress gameplay, the engine and AI packages should remain releasable and testable.

## Technical Risks

| Risk | Mitigation |
| --- | --- |
| Euchre edge cases are encoded inconsistently between UI, AI, and engine. | Keep legality and scoring only in `packages/game-engine`; UI and AI consume legal actions. |
| Left bower effective suit causes follow-suit or winner defects. | Add focused unit tests and scenario fixtures before UI work depends on it. |
| AI baseline becomes random or illegal under unusual states. | Require AI to select only from legal actions and add deterministic fallback handling. |
| MVP overbuilds future multiplayer or persistence too early. | Keep action/state serializable but local; defer API, WebSockets, database, and auth. |
| Full-match E2E tests become slow or flaky. | Use deterministic fixtures or test helpers while keeping a player-visible flow assertion. |
| UI hides critical table state on smaller screens. | Test desktop and landscape mobile sizes against the UX information hierarchy. |

## Open Questions

None currently identified.

## Readiness Assessment

EPIC-001 is technically ready for engineering task estimation. The highest priority implementation dependency is the pure game engine, followed by the AI baseline and local React game table.

## Change History

| Date | Change |
| --- | --- |
| 2026-05-26 | Updated EPIC-001 status to Stage Testing after Product Owner acceptance in Exit Amigos. |
| 2026-05-26 | Updated EPIC-001 status to Exit Amigos after QA matrix execution passed. |
| 2026-05-25 | Developer picked up EPIC-001, moved it to Development, and started the implementation scaffold. |
| 2026-05-25 | Estimated EPIC-001 engineering task breakdown at 48 story points and updated epic status to Ready for PI. |
| 2026-05-25 | Updated EPIC-001 status to Entry Amigos. |
| 2026-05-25 | Resolved TLQ-001: release acceptance uses the Lean MVP browser matrix. |
| 2026-05-25 | Resolved TLQ-004: default MVP debug visibility is player-friendly only; detailed debug tooling is development-only behind an explicit local toggle. |
| 2026-05-25 | Resolved TLQ-003: going alone is a separate immediate follow-up prompt after making trump. |
| 2026-05-25 | Aligned TLQ-002 with business rules: initial dealer may be random or assigned by implementation, with deterministic test seeding or fixtures allowed. |
| 2026-05-25 | Created initial Technical Lead implementation plan for EPIC-001. |
