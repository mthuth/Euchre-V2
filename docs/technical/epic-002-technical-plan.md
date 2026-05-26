# EPIC-002 Technical Implementation Plan

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Technical Lead
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic Link

- Epic: [EPIC-002: Solo AI Player Quality](../product/epics.md#epic-002-solo-ai-player-quality)
- Epic status: Exit Amigos
- Priority: P1
- Effort: 52 story points

## Implementation Summary

EPIC-002 improves the solo/local AI after the EPIC-001 playable baseline. The implementation should keep game legality in `packages/game-engine`, improve strategy in `packages/ai`, run AI decisions through the ADR-006 worker/service boundary, and add reviewable benchmark, explanation, and feedback artifacts.

EPIC-002 is dependent on EPIC-001 for the playable local game flow, game rules engine, and MVP AI baseline used for benchmark comparison.

The technical goal is better AI without changing the definition of legal Euchre actions. AI tuning may adjust heuristic rules, weights, tie-break behavior, explanation metadata, and benchmark configuration, but it must not alter the game engine's legal-action or scoring rules.

## Resolved Technical Decisions

| ID | Decision | Source |
| --- | --- | --- |
| E2-TL-001 | Benchmark evidence must be emitted as both a machine-readable JSON result and a human-readable Markdown summary for Product Owner and QA review. | Technical Lead decision |
| E2-TL-002 | Equal AI heuristic scores use deterministic tie-breaking, not seeded random selection, for acceptance behavior. Tie-breaking should use phase-specific action priority, then stable action identity, then stable card ordering when cards are involved. | Technical Lead decision |
| E2-TL-003 | EPIC-002 feedback persistence is local-only browser storage with a review/export path. No server, account, cloud persistence, or automatic retraining is introduced for EPIC-002. | Technical Lead decision |
| E2-TL-004 | AI decision computation should complete within 250 ms p95 for local single-decision execution on the accepted browser matrix, excluding intentional UI pacing. UI pacing remains configurable and should normally present AI actions after a readable 500-900 ms delay. | Technical Lead decision |

## Impacted Systems And Components

| Area | EPIC-002 Impact |
| --- | --- |
| `packages/ai` | Add tunable heuristic rules, scoring, deterministic tie-breaks, versioned configuration, explanation metadata, and benchmark-facing decision outputs. |
| `packages/game-engine` | Expose stable legal actions, rule IDs, state facts, and snapshots needed by AI. It must remain strategy-free. |
| AI worker/service adapter | Preserve the local worker-style boundary and pass decision requests/results as serializable contracts. |
| Simulation benchmark harness | Run 5,000-game AI-vs-baseline simulations, bidding scenario checks, fixed-seed regression checks, and report generation. |
| Scenario fixtures | Store seeded bidding/trump-selection fixtures for the six initial scenarios. |
| `apps/web` | Add non-intrusive decision-detail affordances, explanation detail surfaces, feedback form states, and local feedback review/export support. |
| Local browser storage | Store EPIC-002 feedback entries locally for review without server persistence. |

## Ownership Boundaries

- `packages/game-engine` owns legal actions, state transitions, scoring, rule IDs, and deterministic game facts.
- `packages/ai` owns heuristic scoring, versioned AI configuration, explanation references, and deterministic tie-breaking among legal actions.
- The worker/service adapter owns AI request/response orchestration, timeout handling, and fallback routing.
- The web client owns progressive-disclosure UI, player feedback submission, feedback export, and readable AI pacing.
- Benchmark tooling owns repeatable simulation runs and review artifacts.

## Contracts And Data Shapes

The first implementation should define TypeScript interfaces for these contracts before broad AI tuning work:

- `AiDecisionRequest`: decision ID, match/hand/trick context, AI seat, legal actions, relevant rule IDs, AI configuration ID, and optional seed context.
- `AiDecisionResult`: decision ID, selected legal action, score summary, tie-break metadata when used, explanation reference, AI configuration ID, and elapsed compute time.
- `AiExplanation`: primary reason, rule or heuristic references, material game facts, legal options considered, and player-safe display fields.
- `AiHeuristicConfig`: version ID, rule weights, phase-specific scoring configuration, and deterministic tie-break configuration.
- `BenchmarkRunConfig`: AI version, baseline version, seed set or seed range, game count, scenario catalog version, and thresholds.
- `BenchmarkRunResult`: pass/fail status, AI-vs-baseline win rate, average points per hand, bidding scenario pass rate, fixed-seed regression result, runtime metadata, and incomplete-run reason when applicable.
- `ScenarioCase`: scenario ID, fixture setup, expected behavior, accepted action set or assertion, and scenario category.
- `ScenarioResult`: scenario ID, actual decision, pass/fail status, explanation reference, AI version, and failure reason.
- `AiFeedbackEntry`: feedback ID, free text, decision reference, selected action, explanation shown, game context, AI version/configuration, timestamp, and local storage schema version.

## Benchmark Evidence Format

Each acceptance benchmark run should produce two artifacts:

- `reports/epic-002/benchmarks/<run-id>.json`
- `reports/epic-002/benchmarks/<run-id>.md`

The JSON file is the source of truth for automation and must include the full run config, metrics, thresholds, scenario results, seed metadata, AI version, baseline version, runtime status, and pass/fail result.

The Markdown summary is the Product Owner and QA review artifact. It should include:

- Run ID and timestamp.
- AI version/configuration and baseline version.
- Game count and seed set.
- Overall pass/fail.
- AI-vs-baseline win rate against the 55% target.
- Average points per hand.
- Bidding scenario pass rate and scenario breakdown.
- Fixed-seed regression guardrail result.
- Incomplete-run or known-risk notes.
- Link or path to the JSON result.

Console output may summarize the run, but it is not the acceptance artifact.

## Feedback Persistence

EPIC-002 stores player feedback locally in browser storage so feedback survives refresh and normal browser-session boundaries during local review. IndexedDB is preferred for structured entries; `localStorage` is acceptable only if the implementation keeps entries small and validates storage limits.

Feedback persistence rules:

- Store only local review data; do not send feedback to a server.
- Retain the most recent 100 feedback entries per browser profile unless a later Product Owner decision changes retention.
- Include an exportable JSON review path so Product Owner, QA, and engineering can inspect feedback outside the running game.
- Provide a clear local clear/reset path for development and QA.
- Treat free-text feedback as user-provided data; avoid adding sensitive fields beyond what is needed to review the AI decision.

## Equal-Score Tie-Breaking

When multiple legal actions receive the same heuristic score, EPIC-002 uses deterministic tie-breaking:

1. Apply a phase-specific action priority, such as make trump over pass only when the heuristic rules explicitly allow the score tie to favor action.
2. Use stable action identity ordering for non-card actions.
3. Use stable Euchre-aware card ordering for card actions, considering effective trump suit, rank, printed suit, and card ID.
4. Record the tie-break rule in `AiDecisionResult` and explanation metadata.

Seeded randomization may be used for local experimentation, but acceptance behavior, benchmark evidence, and scenario tests must use deterministic tie-breaking.

## Performance And Pacing Target

AI computation and UI pacing are separate concerns:

- AI decision computation target: p95 at or below 250 ms for local single-decision execution on latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, and Chrome Android landscape.
- UI pacing target: show AI actions after a configurable, readable delay that normally falls between 500 ms and 900 ms.
- Timeout handling: if an AI decision cannot return in a reasonable local timeout, surface a recoverable issue or use the approved legal baseline fallback path documented by implementation.

Benchmarks should report runtime metadata, but quality acceptance remains the lightweight composite benchmark unless QA later adds a separate performance gate.

## Engineering Task Breakdown

| Task | Effort | Purpose | Related Story / Criteria | Code Area | Dependencies | Test Expectation | Review Expectation |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Define AI contracts | 3 pts | Establish request, result, explanation, benchmark, scenario, and feedback types. | STORY-009 through STORY-013 | `packages/ai`, shared types | EPIC-001 engine contracts | Type and contract tests for serializable payloads. | Confirm no game legality logic moves into AI. |
| Version AI heuristic config | 2 pts | Make AI behavior identifiable in decisions and reports. | STORY-009, STORY-010 | `packages/ai` | AI contracts | Unit tests assert version/config appears in decisions and reports. | Confirm config is tuneable without engine changes. |
| Implement heuristic scoring phases | 8 pts | Improve bidding, trump, discard, lead, follow, and card-play choices. | STORY-009 | `packages/ai` | Legal actions | Unit and scenario tests for scoring inputs and selected actions. | Confirm AI only scores supplied legal actions. |
| Implement deterministic tie-breaker | 3 pts | Make equal-score outcomes repeatable. | E2-TL-002 | `packages/ai` | Heuristic scoring | Unit tests for equal-score action and card tie cases. | Confirm tie metadata is recorded. |
| Implement explanation metadata | 5 pts | Return high-detail explanation data tied to rules and heuristics. | STORY-012 | `packages/ai`, `apps/web` | Heuristic rules, game rule IDs | Tests verify selected action, reason, rule references, and context. | Confirm display copy derives from structured data. |
| Build six initial scenario fixtures | 5 pts | Cover bidding/trump scenarios directly. | STORY-011 | benchmark/scenario assets | Fixture support | Scenario tests for strong right-bower hand, weak off-suit hand, dealer pickup, second-round call, partner ordered up, and loner consideration. | Confirm scenarios can expand later. |
| Build benchmark runner | 8 pts | Compare EPIC-002 AI against EPIC-001 baseline over 5,000 games. | STORY-010 | benchmark tooling | Engine, baseline AI, EPIC-002 AI | Smoke benchmark plus fixed-seed regression test. | Confirm runtime reports incomplete runs separately. |
| Emit benchmark reports | 3 pts | Produce JSON and Markdown evidence artifacts. | E2-TL-001, STORY-010 | `reports/epic-002/benchmarks` | Benchmark runner | Tests or snapshots verify required fields. | Confirm Markdown is PO/QA readable and JSON is automation-friendly. |
| Add decision-detail UI | 5 pts | Expose AI explanation through progressive disclosure. | STORY-012 | `apps/web` | Explanation metadata | Component tests for affordance, detail content, focus, and no game-state mutation. | Confirm UI stays secondary to game actions. |
| Add feedback capture UI | 3 pts | Capture free-text feedback from decision detail. | STORY-013 | `apps/web` | Decision detail UI | UI tests for validation, submit, success, failure, and duplicate prevention. | Confirm feedback does not alter AI behavior. |
| Add local feedback storage/export | 5 pts | Persist feedback locally for review without server scope. | STORY-013, E2-TL-003 | `apps/web` storage adapter | Feedback UI | Tests for save, load, retention cap, clear, and export shape. | Confirm no server/account dependency. |
| Add performance instrumentation | 2 pts | Measure AI decision compute time and preserve UI pacing separation. | E2-TL-004 | `packages/ai`, adapter, benchmark | AI runner | Tests or benchmark metadata include compute duration. | Confirm p95 target is measured separately from display delay. |

Total implementation effort: 52 story points.

## Sequencing Notes

1. Start with AI decision, explanation, benchmark, and feedback contracts.
2. Implement versioned heuristic config before tuning so all evidence can identify the evaluated AI.
3. Add deterministic tie-breaking before scenario and benchmark work to avoid unstable expected results.
4. Build the six initial scenario fixtures before broad simulation tuning.
5. Implement benchmark reporting before tuning so tuning work produces reviewable evidence from the start.
6. Add explanation UI after structured explanation metadata exists.
7. Add feedback capture and local storage after decision references and explanations are stable.

## Test Automation And Verification Expectations

- AI unit tests must prove selected actions are members of the engine-provided legal-action set.
- Tie-break tests must cover equal-score bidding actions and equal-score card-play actions.
- Scenario tests must cover the six initial bidding/trump-selection cases.
- Benchmark smoke tests must prove report generation works without requiring a full 5,000-game run on every local test pass.
- Acceptance benchmark evidence must include one 5,000-game run against EPIC-001 MVP AI and meet the 55% win-rate target.
- Explanation tests must verify every accepted AI decision category has explanation metadata with rule or heuristic references.
- UI tests must verify explanations use progressive disclosure and do not mutate game state.
- Feedback tests must verify free-text validation, local persistence, 100-entry retention, export shape, and no automatic AI behavior changes.
- Performance verification must measure AI compute time separately from intentional UI pacing.

## Observability And Operational Considerations

- Benchmark reports are the primary review artifact for AI quality and must not be hidden in console output only.
- AI decisions should carry local correlation IDs so explanations, feedback, scenarios, and benchmark details can be connected.
- Local feedback storage must be visible to QA through the export path and clear/reset path.
- No production observability stack is required for EPIC-002.
- No server-side logs, accounts, or analytics collection are introduced for EPIC-002.

## Error Handling And Recovery

- If no legal actions are supplied, AI must return an explicit failure and the game should treat it as a game-state defect.
- If AI scoring fails, the adapter may use an approved legal baseline fallback only when the failure is surfaced for review and the fallback action is engine-legal.
- If explanation metadata is missing for an accepted decision category, the decision fails EPIC-002 explanation acceptance.
- If feedback save fails, local play continues and the UI presents a retryable feedback error.
- If benchmark execution is incomplete, the report must mark the run incomplete instead of treating partial results as acceptance evidence.

## Rollback And Recovery Considerations

- AI heuristic changes should be isolated by config/version so a prior working configuration can be restored without changing game-engine legality.
- Benchmark evidence should identify both current and prior AI versions to support comparisons after rollback.
- Feedback storage schema changes must tolerate old local entries or provide a safe local clear path.
- UI explanation/feedback features should be removable without affecting core local gameplay or legal-action enforcement.

## Technical Risks

| Risk | Mitigation |
| --- | --- |
| AI tuning changes game legality by accident. | Contract tests enforce that AI only chooses from engine-provided legal actions. |
| Benchmark results are hard to review or reproduce. | Emit JSON and Markdown reports with AI version, baseline version, seed metadata, thresholds, and pass/fail status. |
| Equal-score decisions make scenario results flaky. | Use deterministic tie-breaking for acceptance behavior. |
| Explanations drift from actual heuristic decisions. | Generate explanation metadata from the same rule scores used for action selection. |
| Feedback becomes accidental product analytics. | Keep EPIC-002 feedback local-only with explicit export and clear paths. |
| AI response time feels slow while tuning grows. | Measure compute time separately and keep UI pacing configurable. |

## Open Questions

None currently identified for Technical Lead handoff.

## Readiness Assessment

EPIC-002 is in Exit Amigos after Technical Lead review. Implementation evidence, benchmark output, automated tests, and smoke verification satisfy the technical plan with no open Technical Lead blockers.

## Change History

| Date | Change |
| --- | --- |
| 2026-05-26 | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 2026-05-26 | Tech Lead accepted EPIC-002 implementation evidence, benchmark results, automated tests, and smoke verification. |
| 2026-05-25 | Developer moved EPIC-002 to Development and started AI contract, explanation, and scenario work. |
| 2026-05-25 | Updated EPIC-002 technical readiness to Ready for PI after Product Owner decision. |
| 2026-05-25 | Marked EPIC-002 as dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. |
| 2026-05-25 | Estimated EPIC-002 engineering task breakdown at 52 story points and updated technical readiness for Entry Amigos. |
| 2026-05-25 | Created initial Technical Lead implementation plan for EPIC-002 and resolved technical handoff decisions. |
