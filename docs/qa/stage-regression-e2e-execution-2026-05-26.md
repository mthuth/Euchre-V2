# Stage Regression And End-To-End Execution Summary

## Document Control

- Version: 0.1.0
- Status: Stage test evidence
- Owner: QA / Test Engineer
- Created: 2026-05-26
- Last updated: 2026-05-26

## Scope

This run covers all current epics requiring stage, regression, or end-to-end validation in the local workspace:

| Epic | Current Status | Stage / Regression Scope |
| --- | --- | --- |
| EPIC-001 Solo/Local Playable Euchre MVP | Stage Testing | Stage regression and end-to-end validation for the playable local game flow. |
| EPIC-002 Solo AI Player Quality | Complete | Regression validation for AI legality, benchmark, scenario, explanation, feedback, and EPIC-001 local-play compatibility. |

## Commands Executed

| Command | Result | Evidence |
| --- | --- | --- |
| `npm test` | Passed | 8 test files passed; 32 tests passed. Covers EPIC-001 rules/matrix regression plus EPIC-002 AI, scenario, benchmark, feedback, and app coverage. |
| `npm run typecheck` | Passed | TypeScript project references compiled successfully. |
| `npm run build` | Passed | Production build completed successfully. |
| `npm run benchmark:epic-002` | Passed | Benchmark report generated at `reports/epic-002/benchmarks/epic-002-2026-05-26T00-57-40-816Z.md`. |
| `npm run test:e2e` | Passed after sandbox rerun | First attempt was blocked by sandbox port binding on `127.0.0.1:5173`; rerun with local server approval passed 4 Playwright tests across desktop Chromium and landscape mobile projects. |

## Regression Coverage

| Area | Result | Evidence |
| --- | --- | --- |
| EPIC-001 standard rules regression | Passed | `cards.test.ts`, `match.test.ts`, and `epic001-matrix.test.ts`. |
| EPIC-001 full documented matrix automation | Passed | `epic001-matrix.test.ts` remains in the passing `npm test` run. |
| EPIC-001 browser local match flow | Passed | Playwright completed local autoplay match and restart checks in desktop Chromium and landscape mobile. |
| EPIC-002 AI legality and heuristic metadata | Passed | `packages/ai/src/index.test.ts`. |
| EPIC-002 scenario catalog | Passed | `packages/ai/src/scenarios.test.ts`. |
| EPIC-002 benchmark guardrail | Passed | `packages/ai/src/benchmark.test.ts` and `npm run benchmark:epic-002`. |
| EPIC-002 feedback persistence | Passed | `apps/web/src/aiFeedback.test.ts`. |
| EPIC-002 app compatibility with local play | Passed | `apps/web/src/App.test.tsx` and Playwright E2E. |

## End-To-End Coverage

| Flow | Result | Evidence |
| --- | --- | --- |
| Start and complete unranked local autoplay match | Passed | 2 Playwright projects passed: desktop Chromium and landscape mobile. |
| Restart from match complete and preserve game-table visual signals | Passed | 2 Playwright projects passed: desktop Chromium and landscape mobile. |

## Failed Tests

None in the executed stage, regression, benchmark, build, or end-to-end suites.

## Blocked Or Not Fully Executed Tests

None. The only initial interruption was the sandbox blocking local dev-server port binding for Playwright; the same E2E suite passed after local server approval.

## Defects Created

None.

## QA Recommendation

Recommendation: Stage regression and end-to-end testing passed for the current EPIC-001 Stage Testing scope and the completed EPIC-002 regression surface.

EPIC-001 can proceed to the next workflow decision from a stage QA perspective. EPIC-002 remains complete with regression evidence refreshed against the current build.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.0 | 2026-05-26 | QA / Test Engineer | Recorded stage regression, benchmark, build, and end-to-end execution evidence for EPIC-001 and EPIC-002. |
