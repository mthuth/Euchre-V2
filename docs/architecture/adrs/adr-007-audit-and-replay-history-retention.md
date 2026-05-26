# ADR-007: Audit and Replay History Retention

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 requires only a match-complete result screen and does not require persistent local game history. Future records, rankings, multiplayer, support diagnostics, and replay features may require persisted game history. Product Owner decision on 2026-05-26 confirms EPIC-003 account game history retains all history forever.

## Decision

When EPIC-003 account game history persistence is introduced, retain all account game history forever, including completed ranked games, completed unranked AI-assisted games, and no-contest outcomes.

This is a future retention requirement, not an EPIC-001 local-history requirement. EPIC-001 remains match-complete only unless a later epic explicitly adds persisted history.

The retained history should use the lightweight audit-first relational persistence model accepted in [ADR-004](adr-004-epic-003-persistence-and-audit-model.md). Product tables provide player-facing game history, records, and rankings; append-only game, audit, and ranking calculation events provide evidence for no-contest handling, ranked eligibility, and Elo outcomes.

The retained history should include enough structured data to reconstruct game flow, diagnose invalid states, and explain ranked-game outcomes. Support/admin game-history inspection tooling and access policy for disputes or defects are deferred to a future epic.

Future game history should be able to retain no-contest outcome metadata for incomplete, abandoned, and disconnected games without treating those games as stat- or Elo-impacting completed games.

Future game history should support soft-deleted account anonymization in player-facing history while preserving enough underlying structure to retain opponent and partner stats, audit ranked outcomes, support recovery during the 90-day soft-delete recovery window, and enforce hard-delete timing 6 months after soft deletion.

## Options Considered

| Option | Notes |
| --- | --- |
| Retain all games indefinitely | Selected. Product Owner confirmed EPIC-003 account game history should retain all history forever. |
| Retain at least 100 completed games | Superseded. Lightweight minimum that was accepted before the Product Owner selected all-history-forever retention for EPIC-003. |
| Retain no history | Fits EPIC-001 only, but does not support future replay, support, ranking disputes, or multiplayer diagnostics. |
| Retain a time window only | Useful later, but less concrete than a minimum game-count target for small-scale testing. |

## Consequences

- Future EPIC-003 persistence design must support retaining all account game history forever.
- Future EPIC-003 persistence design must use product tables plus append-only event logs as described in ADR-004.
- Game action and state events should be structured enough to replay or diagnose completed games.
- No-contest outcome metadata should be distinguishable from completed eligible game outcomes so future record and ranking services can exclude no-contest games from stats and Elo.
- Soft-deleted account references need a player-facing anonymized display path that does not erase historical game outcomes or opponents' and partners' retained stats.
- Future ranking features can rely on complete account game history once EPIC-003 persistence exists; support/admin inspection features are deferred to a future epic.
- EPIC-001 does not need to store local history beyond the match-complete result.

## Risks

- Forever retention may increase storage, privacy, and 6-month hard-delete complexity.
- Retaining replayable game history may include player identifiers once multiplayer or ranking exists, so privacy, anonymization, 90-day recovery-window, and 6-month hard-delete rules must be enforced carefully.
- Legal retention, user data export, compliance behavior, permanent-erasure mechanics, support/admin inspection tooling, and support/admin access policy are intentionally deferred to future epics.
- The storage size per game will depend on how detailed the replay/audit event stream becomes.

## Follow-Up Actions

- Define the exact replay/audit event schema from the ADR-004 event-log baseline before implementing persisted history.
- Design deletion, anonymization, privacy, 90-day recovery-window enforcement, and 6-month hard-delete enforcement when EPIC-003 persistence is implemented.
- Defer permanent erasure, legal retention, user data export, compliance behavior, support/admin inspection tooling, and support/admin access policy to future epics.
- Keep EPIC-001 free of persistent local-history requirements unless the Product Owner changes MVP scope.
