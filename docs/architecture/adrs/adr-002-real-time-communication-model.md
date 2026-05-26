# ADR-002: Real-Time Communication Model

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 is a solo/local Euchre MVP with 1 human player and 3 AI-filled seats. Real online multiplayer table creation, joining, and synchronization are explicitly out of scope for EPIC-001, but the game engine and action model should not block future multiplayer.

Future multiplayer will need a bidirectional communication model for table state, player actions, reconnect handling, and turn sequencing. The EPIC-001 implementation should define clean action and state boundaries now so the same messages can be carried over a realtime transport later.

## Decision

Defer realtime implementation for EPIC-001.

For EPIC-001, execute gameplay locally/directly through the deterministic game engine. Human and AI actions should use explicit action objects, and game state should be represented through serializable state snapshots or events.

Choose native WebSockets as the future multiplayer communication model. Future multiplayer should carry the same action messages and state/event boundaries used by EPIC-001 local/direct execution.

## Options Considered

| Option | Notes |
| --- | --- |
| Local/direct engine execution for EPIC-001, future native WebSockets | Selected. Keeps the MVP simple while preserving the future multiplayer boundary. |
| Implement WebSockets during EPIC-001 | More future-ready, but adds unnecessary realtime infrastructure before online multiplayer is in scope. |
| REST polling | Simple to understand, but a poor fit for responsive multiplayer table state and turn sequencing. |
| Server-Sent Events plus REST actions | Useful for one-way updates, but weaker than WebSockets for bidirectional gameplay. |
| Socket.IO | Productive multiplayer abstraction, but adds framework coupling before the realtime scope is active. |
| Managed realtime service | Could reduce future infrastructure work, but creates vendor dependency too early. |

## Consequences

- EPIC-001 can focus on deterministic local gameplay, legal actions, scoring, AI behavior, and UI flow.
- The game engine must expose clear action inputs and serializable state outputs rather than relying on UI-only mutation.
- Future multiplayer can introduce a WebSocket transport without changing the core game action model.
- Realtime connection lifecycle concerns are deferred until EPIC-005 or another multiplayer-focused epic.

## Risks

- If EPIC-001 shortcuts action/state boundaries, future WebSocket support may require avoidable refactoring.
- Native WebSockets require future decisions about connection authentication, room/table membership, reconnect behavior, message ordering, and server authority.
- Deferring realtime means EPIC-001 cannot validate multiplayer timing, disconnect, or synchronization behavior.

## Follow-Up Actions

- Define MVP game action object shapes for human and AI decisions.
- Keep game state snapshots serializable and independent of React component state.
- Revisit WebSocket protocol details during EPIC-005 multiplayer design.
- Align future reconnect and disconnect handling with BR-032 for no-contest record impact while still defining EPIC-005 reconnect and continuity behavior.
