# ADR-001: Technology Stack

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 needs a solo/local Euchre MVP with a responsive React client, AI-filled seats, deterministic standard-rule enforcement, and a rules engine that can be tested outside the UI. The stack should support future online multiplayer, records, ranking, and configurable house rules without forcing a rewrite of the core game model.

## Decision

Use TypeScript for both the React frontend and Node backend/runtime code.

Use Vite + React for the frontend application framework and build tooling.

Use a single repository with shared packages/modules. The initial shape should stay intentionally small:

- `apps/web` for the Vite + React client.
- `apps/api` for the Node API/runtime if an API is needed for EPIC-001.
- `packages/game-engine` for deterministic Euchre rules and state transitions.
- `packages/ai` for AI decision logic that depends on the game engine legal-action interface.

Use React local state and `useReducer` for MVP table flow state. Avoid heavier global state management until multiplayer, persistence, or cross-screen coordination creates a concrete need.

Use Vitest for game engine and unit tests, React Testing Library for UI component tests, and Playwright for end-to-end local game flow coverage.

Use npm for package management and npm workspaces if the selected package layout requires workspace coordination.

Target local-first deployment for EPIC-001. External hosting should be decided later when online multiplayer, persistence, or shared environments require it.

Use Express as the Node server framework if EPIC-001 needs an API/runtime.

Define `packages/game-engine` as the pure rules and state transition package. It owns deterministic Euchre rules, legal-action calculation, bidding state, trick resolution, scoring, match state, and rule configuration. It must not depend on React, Express, browser storage, network transport, or UI state.

Define `packages/ai` as a consumer of `packages/game-engine`. AI logic chooses from legal actions exposed by the game engine and may add strategy, heuristics, explanations, and future simulation support. UI and API/runtime code should reach AI decisions through the selected worker/service boundary, and they should not own core game legality.

Use no API for EPIC-001 gameplay actions and results. The MVP should use local/direct engine calls from the web client into shared packages. Action and state objects should still be explicit and serializable so they can later cross REST or WebSocket boundaries without changing the core game model.

## Options Considered

| Option | Notes |
| --- | --- |
| TypeScript for frontend and backend | Selected. Gives shared types, stronger rule-engine modeling, and better safety across client, server, AI, and tests. |
| JavaScript for frontend and backend | Lower setup friction, but weaker compile-time protection for game-state transitions and cross-package contracts. |
| Mixed TypeScript and JavaScript | Possible, but creates avoidable inconsistency for shared domain models and test fixtures. |
| Vite + React | Selected. Provides a lightweight React application setup for a local-first MVP without adding server-rendering requirements. |
| Next.js | Strong option when server rendering, file-based routing, or integrated backend features are needed, but heavier than EPIC-001 currently requires. |
| Custom React build setup | Maximum control, but unnecessary setup cost for the MVP. |
| Single repository with shared packages/modules | Selected. Keeps the MVP easy to work in while giving game engine and AI logic clear boundaries. |
| Multiple repositories | Unnecessary coordination overhead for the expected project size. |
| Single app folder with no package boundaries | Simple initially, but risks mixing UI, rules, and AI logic in ways that make testing and future multiplayer harder. |
| React local state and useReducer | Selected for MVP table flow. Keeps UI state explicit without adding app-wide state infrastructure too early. |
| Redux, Zustand, or another global store | Useful if multiplayer/persistence creates broader coordination needs, but premature for EPIC-001. |
| Vitest + React Testing Library + Playwright | Selected. Covers deterministic rule logic, UI behavior, and full local game flow without introducing separate test runners for every layer. |
| Jest + React Testing Library + Playwright | Familiar option, but Vitest aligns more naturally with the Vite frontend stack. |
| Manual-only browser testing | Insufficient for rule correctness and regression confidence in Euchre scoring, legal actions, and AI behavior. |
| npm and npm workspaces | Selected. Keeps tooling familiar and avoids extra package-manager requirements for a small project. |
| pnpm workspaces | Strong monorepo option with efficient installs, but additional tooling choice is unnecessary for this MVP. |
| Yarn workspaces | Viable, but not needed unless the team already standardizes on Yarn. |
| Local-first MVP deployment | Selected. Fits EPIC-001 solo/local scope and avoids premature hosting choices. |
| Hosted environment for EPIC-001 | Useful for broader testing, but not required to prove the local game loop. |
| Production cloud deployment | Future need for multiplayer, persistence, ranking, or shared QA environments; premature for the current MVP decision. |
| Express | Selected. Familiar Node framework with low setup friction and broad ecosystem support for a small API/runtime. |
| Fastify | Strong performance and schema-oriented framework, but the MVP's main risk is rules correctness rather than HTTP throughput. |
| No Node server for EPIC-001 | Possible if the local MVP can run entirely in the web client and shared packages, but keeping Express selected gives a clear path if an API/runtime is needed. |
| Pure `packages/game-engine` consumed by `packages/ai` | Selected. Keeps rules/state transitions deterministic and reusable while letting AI evolve independently. |
| Put AI logic inside `packages/game-engine` | Simpler imports, but mixes legality and strategy responsibilities. |
| Put game logic directly in `apps/web` | Fast initially, but couples rules to UI state and weakens future API/multiplayer reuse. |
| Split rules into many small domain packages immediately | Clean in theory, but too much package structure for the current project size. |
| No API for EPIC-001 gameplay actions/results | Selected. Fits the local-first MVP while preserving explicit serializable action/state boundaries for future transports. |
| Minimal REST API for EPIC-001 | Useful if server-authoritative execution is needed early, but unnecessary for the solo/local MVP. |
| In-memory server sessions for EPIC-001 | Closer to future multiplayer, but adds runtime complexity without validating real multiplayer behavior. |
| WebSocket API for EPIC-001 | Rejected by ADR-002 for the MVP; future multiplayer uses native WebSockets later. |

## Consequences

- Game engine, AI behavior, and UI contracts can share typed domain models.
- The frontend can be scaffolded with a fast, conventional React development server and build pipeline.
- The project can stay small while still separating UI, API/runtime, game rules, and AI responsibilities.
- MVP UI state can stay close to the table components while game legality remains owned by the game engine.
- The rules engine, UI, and local game flow each have a clear automated test layer.
- Dependency and workspace management can use default Node ecosystem tooling.
- EPIC-001 can focus on local playability before hosting and operations decisions.
- Any EPIC-001 API/runtime work can use a familiar Express structure without adding framework-specific complexity.
- Core game legality stays reusable across UI, AI, tests, and future server-authoritative multiplayer.
- AI can improve independently without changing the rule engine's responsibility.
- EPIC-001 avoids unnecessary API/server coordination while preserving future transport-ready action and state contracts.
- Refactors across future multiplayer, persistence, and ranking work should be safer.
- Build and test tooling must support TypeScript from the start.
- Developers must maintain type definitions as part of implementation work.

## Risks

- Type modeling can slow early prototyping if the domain model is over-specified too soon.
- Shared types can create coupling if package boundaries are not kept clean.
- Vite does not provide a full application/server framework by itself, so API and deployment structure still need separate decisions.
- Package boundaries can become noisy if the MVP over-abstracts too early; only create the listed packages when they have real code ownership.
- Local component state may need to be revisited when online multiplayer, persisted sessions, or cross-screen state arrive.
- End-to-end Playwright tests can become brittle if they assert implementation details instead of player-visible game behavior.
- npm workspaces are sufficient for this small project, but may need tighter workspace scripts if the package graph grows.
- Local-first deployment may need to be revisited before stakeholder demos, shared QA, or online multiplayer work.
- Express does not enforce request schemas by default, so API boundary validation must be added intentionally if an API is implemented.
- The game engine package must stay disciplined about avoiding UI, API, storage, network, and timing dependencies.
- Local/direct engine calls can hide future transport assumptions if action and state shapes are not kept explicit and serializable.
- Runtime validation is still required at API and persistence boundaries; TypeScript alone does not validate external input.

## Follow-Up Actions

- Keep EPIC-001 action and state object shapes explicit and serializable.
- Revisit API style when persistence, shared environments, or server-authoritative multiplayer enters scope.
