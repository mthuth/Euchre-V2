# ADR-004: EPIC-003 Persistence and Audit Model

- Status: Accepted
- Date: 2026-05-26
- Owner: Architecture
- Related: EPIC-003, STORY-004, STORY-005

## Context

EPIC-003 introduces account-backed player records, all-time Elo rankings, player-facing game history, privacy settings, soft deletion, and ranked-seat eligibility. These features need cloud persistence and enough audit detail to explain record and Elo outcomes without overbuilding support/admin tooling, legal retention, export, or compliance behavior that has been deferred to future epics.

## Decision

Use a lightweight audit-first relational model with an event log for EPIC-003.

The primary read/write model should be relational tables for product behavior:

- `accounts`
- `profiles`
- `privacy_settings`
- `game_history`
- `game_players`
- `ranked_results`
- `elo_events`
- `player_records`

Add lightweight append-only event tables for auditability:

- `game_events`
- `audit_events`
- `ranking_calculation_events`

Privacy settings are stored per account, default to `Private`, and are enforced in API/query/service boundaries before returning leaderboard, profile, record, ranking, or game-history data. Privacy changes should be captured in audit events.

Ranked-seat validation is evaluated at ranked game completion before record or Elo updates. The validation result is persisted with the game/ranked result, including:

- whether the game is ranked-eligible,
- all 4 seat account identifiers when present,
- whether each seat is an authenticated human account,
- whether each ranked participant has verified email,
- reason codes for ineligible games such as `ai_seat`, `guest_seat`, `local_only_seat`, `unauthenticated_seat`, `email_unverified`, `incomplete_game`, `abandoned_game`, or `disconnected_game`.

Ranking calculations should persist enough input/output detail to reproduce and explain Elo updates: pre-rating, post-rating, K-factor, team rating, teammate/opponent account identifiers, final score, game ID, and current-Elo achieved timestamp.

## Options Considered

| Option | Notes |
| --- | --- |
| Simple relational core | Fastest and easiest to query, but weaker for explaining Elo, eligibility, and privacy decisions later. |
| Audit-first relational plus event log | Selected. Keeps implementation lightweight while preserving enough evidence for ranking correctness, privacy changes, no-contest handling, and future support/admin tooling. |
| Domain-service split | Good long-term boundary, but more overhead than needed before EPIC-003 implementation begins. |

## Consequences

- EPIC-003 persistence can support player-facing records, ranking, history, privacy, and deletion behavior with straightforward relational queries.
- Audit events provide durable evidence for important state changes without requiring full event sourcing.
- Future support/admin tooling can use the event log if a later epic authorizes those workflows.
- Privacy enforcement must be centralized at service/query boundaries rather than left to individual UI screens.
- Ranking and record updates must depend on a persisted ranked-seat validation result.
- Tests must cover privacy defaults/enforcement, ranked-seat validation reason codes, event creation for privacy/ranking/game outcomes, and Elo calculation audit fields.

## Risks

- Event-log scope could grow into full event sourcing if not kept lightweight.
- Duplicating summary tables and event records can introduce consistency risk if writes are not transactional.
- Privacy enforcement must remain consistent across all query paths.

## Follow-Up Actions

- Define exact table schemas and migrations during EPIC-003 technical design.
- Define typed reason-code enums for ranked-seat validation.
- Define service/query boundaries for privacy enforcement.
- Define transaction boundaries for game completion, record aggregation, ranking updates, and audit-event writes.
