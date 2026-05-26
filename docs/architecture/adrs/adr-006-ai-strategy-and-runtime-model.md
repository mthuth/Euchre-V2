# ADR-006: AI Strategy and Runtime Model

## Status

Accepted

## Date

2026-05-25

## Epic Links

- [EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)
- [EPIC-002: Solo AI Player Quality](../../product/epics.md#epic-002-solo-ai-player-quality)

## Context

EPIC-001 needs AI-filled seats that always choose legal actions and use basic trump, bidding, and partner-aware play. Future EPIC-002 expands AI quality with tunable heuristics, explanations, player feedback, lightweight composite simulation benchmarks, and a scenario catalog that starts with bidding and trump-selection decisions.

The core game engine owns legal actions and state transitions. AI must choose among legal actions without changing the definition of legality.

## Decision

Run AI decision-making through a separate worker/service boundary.

The AI runtime should consume legal actions and game-state context from `packages/game-engine`, choose an action using the AI heuristic logic in `packages/ai`, and return an explicit serializable decision result.

For EPIC-001 local-first execution, the worker/service boundary may be implemented as a local worker-style adapter. Future multiplayer or server-authoritative gameplay may move the same boundary to a backend worker/service without changing the game engine action model.

AI strategy should use a transparent, tunable rules-based heuristic engine. AI quality should be evaluated primarily through a lightweight composite simulation benchmark, supported by a targeted scenario catalog that starts with bidding and trump-selection cases and expands later to discard, lead, and trick-play cases.

The benchmark definition should include:

- Primary: minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI.
- Secondary: average points per hand.
- Targeted: bidding scenario pass rate.
- Guardrail: no major regression on fixed simulation seeds.

The initial bidding scenario catalog includes strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration.

AI decision explanations should be high detail and should reference the applicable rules-engine rule or heuristic rule. Player feedback should be captured as free text with decision and game-state context.

## Options Considered

| Option | Notes |
| --- | --- |
| Separate AI worker/service boundary | Selected. Keeps AI execution isolated from UI and core game legality while preserving a future backend path. |
| Synchronous AI inside the game service/package | Simpler for MVP, but couples decision timing and AI execution to the main game flow. |
| AI logic embedded in React components | Rejected because it mixes strategy with UI state and weakens testability. |
| External hosted AI service for MVP | Too heavy for the local-first MVP and unnecessary for rules-based AI. |

## Consequences

- AI turn execution can be isolated from UI rendering and game-engine legality.
- AI decisions can remain explicit, serializable, explainable, and benchmarkable.
- The local MVP can keep gameplay local while preserving a future backend worker/service path.
- The core game engine remains deterministic and independent from AI tuning.

## Risks

- A worker/service boundary adds some orchestration overhead compared with direct function calls.
- If the boundary is overbuilt for EPIC-001, it could slow MVP implementation.
- Future server-side AI execution will still need timeout, error, and fallback behavior.

## Follow-Up Actions

- Define the AI decision request and response object shapes.
- Keep AI decision results serializable and traceable to the legal actions supplied by the game engine.
- Add lightweight composite benchmark coverage for AI heuristic versions/configurations.
- Start the scenario catalog with the confirmed bidding and trump-selection cases, then expand it over time.
- Define serializable explanation fields that can reference rules-engine rules or heuristic rules.
- Define free-text feedback capture fields with enough decision and game-state context for later review.
