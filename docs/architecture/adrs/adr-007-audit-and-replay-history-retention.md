# ADR-007: Audit and Replay History Retention

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 requires only a match-complete result screen and does not require persistent local game history. Future records, rankings, multiplayer, support diagnostics, and replay features may require persisted game history. Architecture needs a minimum retention target so future persistence and audit design can be scoped.

## Decision

When audit/replay persistence is introduced, retain enough game history to audit and replay at least the most recent 100 completed games.

This is a future retention requirement, not an EPIC-001 local-history requirement. EPIC-001 remains match-complete only unless a later epic explicitly adds persisted history.

The retained history should include enough structured data to reconstruct game flow, diagnose invalid states, explain ranked-game outcomes, and support replay or support review when those future capabilities are built.

Future game history should be able to retain no-contest outcome metadata for incomplete, abandoned, and disconnected games without treating those games as stat- or Elo-impacting completed games.

## Options Considered

| Option | Notes |
| --- | --- |
| Retain at least 100 completed games | Selected. Lightweight minimum that supports future audit/replay without overcommitting storage. |
| Retain no history | Fits EPIC-001 only, but does not support future replay, support, ranking disputes, or multiplayer diagnostics. |
| Retain all games indefinitely | Strong auditability, but premature before persistence, privacy, and storage policies are designed. |
| Retain a time window only | Useful later, but less concrete than a minimum game-count target for small-scale testing. |

## Consequences

- Future persistence design must support at least 100 completed games of replay/audit history.
- Game action and state events should be structured enough to replay or diagnose completed games.
- No-contest outcome metadata should be distinguishable from completed eligible game outcomes so future record and ranking services can exclude no-contest games from stats and Elo.
- Ranking and support features can rely on a minimum recent-history baseline once persistence exists.
- EPIC-001 does not need to store local history beyond the match-complete result.

## Risks

- A count-only retention target may not satisfy future compliance, privacy, or support needs.
- Retaining replayable game history may include player identifiers once multiplayer or ranking exists, so privacy rules must be revisited later.
- The storage size per game will depend on how detailed the replay/audit event stream becomes.

## Follow-Up Actions

- Define the future replay/audit event schema before implementing persisted history.
- Revisit retention duration, deletion, privacy, and export behavior when persistence and multiplayer are designed.
- Keep EPIC-001 free of persistent local-history requirements unless the Product Owner changes MVP scope.
