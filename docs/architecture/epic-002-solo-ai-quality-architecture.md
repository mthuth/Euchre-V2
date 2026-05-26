# EPIC-002 Solo AI Player Quality Architecture

## Document Control

- Version: 0.1.5
- Status: Draft
- Owner: Solution Architect
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic

- Epic ID: EPIC-002
- Epic status: Exit Amigos
- Epic link: [Solo AI Player Quality](../product/epics.md#epic-002-solo-ai-player-quality)

## Architecture Summary

EPIC-002 improves solo/local AI quality without changing the core game engine's definition of legal Euchre actions. The solution keeps legality in `packages/game-engine`, strategy in `packages/ai`, and AI execution behind the worker/service boundary accepted in [ADR-006](adrs/adr-006-ai-strategy-and-runtime-model.md).

The architecture supports:

- A tunable rules-based AI heuristic engine.
- One standard AI difficulty profile.
- Lightweight composite simulation benchmarks.
- A bidding-first scenario catalog.
- High-detail AI decision explanations with rules-engine or heuristic references.
- Free-text player feedback captured with enough decision and game-state context for later review.

## Impacted Components

| Component | Impact |
| --- | --- |
| `packages/game-engine` | Provides legal actions, state snapshots, rule IDs, scoring context, and deterministic state transitions. It does not contain AI tuning logic. |
| `packages/ai` | Owns heuristic rules, weights/configuration, AI profile/version metadata, decision scoring, explanation references, and benchmark-facing decision outputs. |
| AI worker/service adapter | Provides the isolation boundary for AI execution. EPIC-002 can use a local worker-style adapter while preserving the future service boundary. |
| Simulation benchmark harness | Runs AI-vs-baseline simulations, targeted scenario checks, average-points reporting, and fixed-seed regression guardrails. |
| Web client | Presents AI decisions with natural pacing, progressive-disclosure explanations, and non-blocking free-text feedback controls. |
| Feedback capture adapter | Captures player feedback plus decision/game context in local-only browser storage, with 100-entry retention, JSON export, and clear/reset behavior. |
| QA test assets | Stores seeded scenario fixtures, benchmark fixtures, and fixed simulation seeds used by regression checks. |

## Proposed Solution Approach

### AI Decision Boundary

1. Game flow asks `packages/game-engine` for the current state snapshot and legal actions.
2. Game flow sends an AI decision request to the AI worker/service adapter.
3. The adapter invokes `packages/ai` with the state snapshot, legal actions, AI version/configuration, and seed context when applicable.
4. `packages/ai` scores only the supplied legal actions and returns a selected action plus explanation metadata.
5. Game flow applies the selected action through `packages/game-engine`.
6. The web client presents the AI action, pacing, explanation, and feedback affordance.

The AI never mutates game state directly and never invents actions outside the engine-provided legal action set.

### Heuristic Model

The AI model is a tunable rules-based heuristic engine:

- Named heuristic rules have stable identifiers.
- Legal actions receive weighted scores based on the current game state.
- Separate scoring phases support bidding/trump, discard, lead, follow-suit play, and end-of-trick decisions.
- AI configuration is versioned so benchmark results can be compared over time.
- Explanation metadata references the highest-impact heuristic rules and relevant game-engine rule IDs.

Confirmed constraints:

- One standard AI difficulty profile.
- No easy, normal, or hard modes in EPIC-002.
- No AI personalities in EPIC-002.
- No automated learning or retraining from feedback.
- No opaque black-box strategy engine for the MVP AI quality improvement.

### Benchmark Model

| Metric | EPIC-002 Target |
| --- | --- |
| Primary quality metric | Minimum 55% AI-vs-baseline win rate over 5,000 games. |
| Baseline | EPIC-001 MVP AI behavior. |
| Secondary metric | Average points per hand. |
| Targeted scenario metric | Bidding scenario pass rate. |
| Regression guardrail | No major quality regression on fixed simulation seeds. |

Each benchmark run should record:

- AI heuristic version/configuration.
- Baseline version.
- Seed set or seed range.
- Game count.
- Win rate.
- Average points per hand.
- Scenario pass/fail counts.
- Runtime status and incomplete-run reason, when applicable.

### Scenario Catalog

The initial targeted scenario catalog is bidding-first:

- Strong right-bower hand.
- Weak off-suit hand.
- Dealer pickup decision.
- Second-round call.
- Partner ordered up.
- Loner consideration.

The architecture should allow the catalog to expand later into discard, lead, and trick-play scenarios without changing the core AI request/result contract.

### Explanation And Feedback

AI explanations should be structured data first, then rendered by the UI:

- Selected action.
- Legal actions considered.
- Primary reason.
- Referenced game-engine rule IDs.
- Referenced heuristic rule IDs.
- Material context such as trump strength, led suit, current trick, partner status, score, and remaining cards when known.
- AI heuristic version/configuration.

Feedback capture should include:

- Free-text feedback.
- Decision ID or local correlation ID.
- Game-state snapshot reference.
- Hand, trick, and action context.
- Seat/team context.
- Selected action and legal actions considered.
- Explanation metadata shown to the player.
- AI heuristic version/configuration.
- Timestamp.

Feedback is a review signal only for EPIC-002. It does not trigger automated AI learning or runtime behavior changes.

EPIC-002 feedback persistence is local-only browser storage with an exportable JSON review path. Server, account, cloud persistence, and automatic retraining are not part of this epic.

## Data Flow Notes

```text
Game flow
  -> packages/game-engine: current state and legal actions
  -> AI worker/service adapter: AI decision request
  -> packages/ai: score legal actions and produce explanation
  -> packages/game-engine: apply selected legal action
  -> Web client: render action, explanation, and feedback entry
  -> Feedback capture adapter: store or queue feedback context
```

## Integration Notes

| Source | Target | Trigger | Data Exchanged | Error Handling | Testing |
| --- | --- | --- | --- | --- | --- |
| Game flow | AI worker/service adapter | AI-controlled seat turn | State snapshot, legal actions, AI seat, heuristic version, seed context | Surface a recoverable game error or use a documented legal baseline fallback only if Product Owner and QA accept it. | Request shape, legal-action preservation, timeout/failure handling. |
| AI worker/service adapter | `packages/ai` | Decision request | Legal actions, state context, heuristic configuration | Return one supplied legal action or an explicit failure; do not silently invent a move. | Unit and scenario tests. |
| `packages/ai` | `packages/game-engine` contract | Heuristic evaluation | Rule IDs, legal actions, state facts | Contract changes must fail tests before behavior drifts. | Contract tests and fixture checks. |
| Simulation harness | `packages/game-engine` and `packages/ai` | Benchmark run | Seeds, AI versions, game results, quality metrics | Report incomplete runs separately from failed quality thresholds. | Benchmark smoke tests and fixed-seed regression checks. |
| Web client | Feedback capture adapter | Player submits feedback | Free text, decision context, explanation metadata | Feedback failure must not block local play. | UI tests for validation and failure messaging. |

## Non-Functional Requirements

| Category | Requirement | Business Reason | Measurement / Acceptance Method | Owner / Reviewer | Open Questions |
| --- | --- | --- | --- | --- | --- |
| Performance | AI decision computation should complete within 250 ms p95 for local single-decision execution, excluding intentional UI pacing. | Solo play should feel smooth, not stalled. | AI compute-time metadata and QA checks verify the target separately from UI pacing. | Solution Architect / QA / UX / Tech Lead | None. |
| Reliability | AI must choose only engine-provided legal actions. | Prevents invalid game states and player distrust. | Contract and scenario tests verify selected actions are members of the legal action set. | Tech Lead / QA | None. |
| Maintainability | AI tuning must be isolated from game legality and state transition code. | Strategy can improve without risking core rule correctness. | AI weights/rules live in `packages/ai`; game-engine tests stay strategy-agnostic. | Solution Architect / Tech Lead | None. |
| Observability | Benchmark output must identify AI version, baseline version, seeds, and metrics. | Quality changes need evidence, not intuition. | Benchmark output emits JSON as the automation source of truth and Markdown as the Product Owner / QA review summary. | QA / Tech Lead | None. |
| Testability | Fixed-seed benchmarks and scenario fixtures must be repeatable. | Prevents accidental regressions. | Same seed/configuration produces the same aggregate result within documented expectations. | QA / Tech Lead | None. |
| Explainability | AI decisions must expose high-detail explanations tied to rules or heuristics. | Players need to understand questionable AI choices. | Explanation payload includes selected action, primary reason, and referenced rules/heuristics. | UX / Product Owner / QA | None. |
| Privacy | Free-text feedback is user-provided data once captured locally. | Feedback may contain player-entered personal information. | Feedback stays in local browser storage with explicit export and clear/reset behavior. | Product Owner / Solution Architect / Tech Lead | None. |
| Data retention | Feedback retention is local and bounded. | Prevents unmanaged local data growth and unclear support behavior. | Retain the most recent 100 local feedback entries per browser profile unless later changed by Product Owner decision. | Solution Architect / Product Owner / Tech Lead | None. |
| Accessibility | Explanation and feedback controls must not clutter play and must remain reachable by keyboard/screen reader users. | AI quality features should not reduce usability. | UI acceptance checks cover focus order, labels, and non-intrusive disclosure. | UX / QA | None. |

## Dependencies

- EPIC-001 game engine and standard Euchre rule behavior.
- EPIC-001 MVP AI baseline.
- [ADR-001: Technology Stack](adrs/adr-001-technology-stack.md).
- [ADR-006: AI Strategy and Runtime Model](adrs/adr-006-ai-strategy-and-runtime-model.md).
- QA benchmark and scenario fixtures.
- UX progressive-disclosure pattern for explanations and feedback.

## Constraints

- EPIC-002 is solo/local AI quality only.
- Multiplayer fill-in behavior is out of scope.
- House-rule strategy is out of scope.
- AI personalities are out of scope.
- Multiple AI difficulty settings are out of scope.
- Feedback does not retrain or automatically change AI behavior.
- AI tuning must not alter legal action rules.

## Decisions And Tradeoffs

| Decision | Status | Tradeoff |
| --- | --- | --- |
| Separate AI worker/service boundary | Accepted in ADR-006 | Adds a boundary early, but preserves isolation for future heavier AI execution. |
| Tunable rules-based heuristic engine | Accepted | Easier to explain, tune, and test than an opaque model; less adaptive than learned strategy. |
| One standard AI difficulty | Accepted | Keeps MVP quality focused; delays user-selectable challenge levels. |
| Lightweight composite benchmark | Accepted | Provides quality evidence without building a large analytics platform. |
| Bidding-first scenario catalog | Accepted | Targets a high-impact AI weakness area first; trick-play scenarios can follow. |
| High-detail explanations | Accepted | Improves trust and debugging; requires structured reason metadata. |
| Free-text feedback | Accepted | Captures subjective quality issues; requires careful context capture and later review workflow. |
| Local-only feedback persistence | Accepted in [EPIC-002 Technical Implementation Plan](../technical/epic-002-technical-plan.md) | Keeps EPIC-002 local-first and avoids account/cloud scope; limits review to local export artifacts. |
| JSON plus Markdown benchmark reports | Accepted in [EPIC-002 Technical Implementation Plan](../technical/epic-002-technical-plan.md) | Gives automation a source of truth and gives Product Owner / QA a readable summary; requires report generation work. |
| Deterministic equal-score tie-breaks | Accepted in [EPIC-002 Technical Implementation Plan](../technical/epic-002-technical-plan.md) | Maximizes repeatability for scenarios and benchmarks; reduces strategy variety from random equal-score choices. |
| 250 ms p95 AI compute target | Accepted in [EPIC-002 Technical Implementation Plan](../technical/epic-002-technical-plan.md) | Creates a measurable responsiveness target while keeping readable UI pacing configurable. |

## Open Technical Questions

None currently identified.

## Engineering Handoff Notes

- Keep `packages/game-engine` deterministic and free of AI strategy rules.
- Define TypeScript interfaces for AI decision requests, results, explanations, benchmark results, and feedback payloads before broad implementation.
- Prefer fixture-driven tests for the six initial bidding scenarios.
- Keep fixed-seed benchmark execution deterministic.
- Treat benchmark output as a test/report artifact rather than hidden console-only output.
- Use the worker/service boundary even if EPIC-002 starts with an in-process local adapter.

## Change Log

| Version | Date | Author | Change |
| --- | --- | --- | --- |
| 0.1.6 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.1.5 | 2026-05-26 | QA / Test Engineer | Accepted EPIC-002 QA evidence after passing test, build, benchmark, and E2E evidence. |
| 0.1.4 | 2026-05-26 | Technical Lead decision | Accepted EPIC-002 implementation evidence for Exit Amigos. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to Ready for PI after architecture conflicts and planning-readiness cleanup were resolved. |
| 0.1.2 | 2026-05-25 | Technical Lead decision | Resolved EPIC-002 technical questions for feedback persistence, benchmark report format, equal-score tie-breaks, and AI response-time target. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after architecture, BA, and UX handoff artifacts were linked. |
| 0.1.0 | 2026-05-25 | Solution Architect | Created EPIC-002 solution architecture artifact. |
