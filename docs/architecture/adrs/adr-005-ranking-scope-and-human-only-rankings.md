# ADR-005: Ranking Scope and AI Treatment

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 is unranked and does not require player records or ranking. Future EPIC-003 introduces player records and ranking. Because the product supports AI-filled seats, the ranking model must decide whether AI players receive rankings and how AI participation affects human standings.

## Decision

Rankings apply only to human players.

AI seats must not receive ranked identities, ranking positions, public standings, rating history, wins/losses as ranked players, or leaderboard entries.

Future EPIC-003 rankings use an all-time Elo formula for account-backed, email-verified, cloud-persisted human players. Games containing AI seats must not update human Elo rankings. Elo uses the Simple Standard parameters selected by the Product Owner: starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor. Any future parameter change requires Product Owner decision and migration/audit review. Regardless of those parameters, any ranking output must represent human players only.

A game is ranked-eligible only when all 4 seats are authenticated human accounts and each player satisfies verified-email requirements. Games with AI, guest, local-only, or unauthenticated seats must not update Elo or ranked record aggregation.

Completed games containing AI seats must still appear in account game history and must be clearly marked as unranked or no Elo impact.

EPIC-003 account game history must retain all history forever, including completed AI-assisted games and no-contest outcomes, subject to player-facing soft-delete anonymization and 6-month hard-delete timing. Legal retention, user data export, compliance behavior, support/admin game-history inspection tooling, and support/admin access policy are deferred to future epics.

Ranking persistence follows [ADR-004](adr-004-epic-003-persistence-and-audit-model.md): ranked-seat validation results and ranking calculations are persisted with reason codes and append-only `ranking_calculation_events` before record or Elo updates are exposed.

Incomplete, abandoned, and disconnected games are no-contest outcomes for EPIC-003 records and ranking. They may appear in account game history as no-contest, but they must not update wins, losses, games played, streaks, points for/against, euchres, loners, partner history, or Elo.

Games played before a player's email is verified must not update that player's ranked record or Elo. Retroactive ranked credit for games played before verification requires a separate Product Owner decision.

EPIC-003 does not apply repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time.

Future EPIC-003 player records must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.

Future EPIC-003 record aggregation uses completed eligible ranked games and hand outcomes. Streak is the current consecutive win or loss run. Points for and points against use final match scores. Euchres count hands where the player's team euchres the opposing maker. Loners count successful lone hands by the player's team. Partner history groups completed eligible ranked games by authenticated teammate account and includes games played, wins, losses, win rate, and points for/against with that partner.

Future EPIC-003 record and ranking visibility must default to Private and be configurable by the player as Private or Public. All leaderboard, profile, or shared record displays must enforce the player's visibility setting before exposing record fields, Elo rating details, or ranking placement. Private players are hidden entirely from leaderboards rather than shown anonymously or with rank-only placeholders.

Leaderboards must support full pagination across eligible Public ranked accounts rather than only a top-N display. Equal Elo ties are ordered by who has held the tied Elo score longer; the older current-Elo timestamp appears first. Private accounts must not receive or display a leaderboard rank, including to the account owner while the account remains Private.

When a player chooses Public visibility, the Public profile may show Elo, approved record fields, and game history. Partner history is not public profile content.

Soft-deleted accounts must be removed from leaderboards immediately. Historical game displays should anonymize the deleted account while preserving game outcomes and stats already earned by opponents and partners.

## Options Considered

| Option | Notes |
| --- | --- |
| Human-only rankings | Selected. Keeps rankings player-centered and avoids ranking AI seats as competitors. |
| Rank AI seats alongside humans | Rejected because AI behavior is product-controlled and would distort human competitive standings. |
| Separate AI leaderboard | Not needed for player rankings; AI quality should be evaluated through simulations and scenario benchmarks instead. |
| No rankings ever | Rejected as future EPIC-003 explicitly keeps records and ranking in product scope. |
| Add anti-farming or repeated-game controls now | Rejected for now by Product Owner decision; no abuse/fairness limits apply at this time. |

## Consequences

- Leaderboards and ranking views must show human players only.
- Ranked records and Elo rankings require account-backed, email-verified, cloud-persisted human identities.
- Ranking service must evaluate seat identity for all 4 seats before Elo or ranked record updates.
- AI seats can still affect a completed game's context, but they do not become ranked participants.
- AI-assisted games do not update human Elo rankings, but they are visible in account game history.
- No-contest games do not update human Elo rankings or player record stats, but they may be visible in account game history.
- Account game-history queries must support forever retention for EPIC-003 history.
- Unverified-email games do not update human Elo rankings or ranked record stats for that player.
- Account-backed record storage must support the approved EPIC-003 record fields even when Elo updates are excluded.
- Record and ranking displays must default to Private visibility unless the player explicitly configures Public visibility.
- Leaderboard queries must omit Private players entirely.
- Leaderboard queries must support full pagination over eligible Public ranked accounts.
- Leaderboard queries must order equal Elo ties by older current-Elo timestamp first.
- Ranking persistence must preserve when each player's current Elo value was achieved.
- Ranking persistence must write calculation evidence to append-only ranking calculation events.
- Private accounts must not receive owner-only leaderboard rank while their visibility is Private.
- Public profile queries must expose only the approved Public content set: Elo, record fields, and game history.
- Partner history must remain excluded from Public profiles unless a future Product Owner decision changes it.
- Soft-deleted accounts must be excluded from leaderboard and public profile queries immediately.
- Historical games must support deleted-account anonymization without removing opponents' or partners' retained stats.
- Ranking audit data should preserve whether AI seats participated so excluded Elo updates can be explained.
- Ranking and record services must not apply repeated-game, resignation, suspicious Elo farming, or other abuse/fairness controls unless a future Product Owner decision adds them.

## Risks

- All-time Elo parameters are selected, but future changes may require migration and audit handling.
- Ranking fairness depends on consistently separating all-authenticated-human ranked games from mixed AI, guest, local, or unauthenticated games.
- Deferring abuse/fairness controls may allow repeated-game or coordinated-play patterns until the Product Owner prioritizes moderation or anti-farming rules.
- Future identity design must define account-backed human identities and distinguish them from local seat labels and AI profiles.

## Follow-Up Actions

- Define the account-backed ranked identity model for EPIC-003.
- Preserve all 4 seat identity and ranked-eligibility metadata in any future ranked game audit trail.
- Persist ranked-seat validation result and ineligibility reason codes before record or Elo updates.
- Preserve AI-seat participation metadata in any future ranked game audit trail.
- Preserve no-contest outcome metadata for incomplete, abandoned, and disconnected games in future game history.
- Revisit repeated-game, resignation, suspicious Elo farming, and other abuse/fairness controls only after a future Product Owner decision.
