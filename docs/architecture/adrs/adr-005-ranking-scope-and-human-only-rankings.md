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

Future EPIC-003 rankings use an all-time Elo formula for account-backed, cloud-persisted human players. Games containing AI seats must not update human Elo rankings. Elo uses the Simple Standard parameters selected by the Product Owner: starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor. Any future parameter change requires Product Owner decision and migration/audit review. Regardless of those parameters, any ranking output must represent human players only.

Completed games containing AI seats must still appear in account game history and must be clearly marked as unranked or no Elo impact.

Incomplete, abandoned, and disconnected games are no-contest outcomes for EPIC-003 records and ranking. They may appear in account game history as no-contest, but they must not update wins, losses, games played, streaks, points for/against, euchres, loners, partner history, or Elo.

Future EPIC-003 player records must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.

Future EPIC-003 record aggregation uses completed eligible ranked games and hand outcomes. Streak is the current consecutive win or loss run. Points for and points against use final match scores. Euchres count hands where the player's team euchres the opposing maker. Loners count successful lone hands by the player's team. Partner history groups completed eligible ranked games by authenticated teammate account and includes games played, wins, losses, win rate, and points for/against with that partner.

Future EPIC-003 record and ranking visibility must default to Private and be configurable by the player as Private or Public. All leaderboard, profile, or shared record displays must enforce the player's visibility setting before exposing record fields, Elo rating details, or ranking placement. Private players are hidden entirely from leaderboards rather than shown anonymously or with rank-only placeholders.

## Options Considered

| Option | Notes |
| --- | --- |
| Human-only rankings | Selected. Keeps rankings player-centered and avoids ranking AI seats as competitors. |
| Rank AI seats alongside humans | Rejected because AI behavior is product-controlled and would distort human competitive standings. |
| Separate AI leaderboard | Not needed for player rankings; AI quality should be evaluated through simulations and scenario benchmarks instead. |
| No rankings ever | Rejected as future EPIC-003 explicitly keeps records and ranking in product scope. |

## Consequences

- Leaderboards and ranking views must show human players only.
- Ranked records and Elo rankings require account-backed, cloud-persisted human identities.
- AI seats can still affect a completed game's context, but they do not become ranked participants.
- AI-assisted games do not update human Elo rankings, but they are visible in account game history.
- No-contest games do not update human Elo rankings or player record stats, but they may be visible in account game history.
- Account-backed record storage must support the approved EPIC-003 record fields even when Elo updates are excluded.
- Record and ranking displays must default to Private visibility unless the player explicitly configures Public visibility.
- Leaderboard queries must omit Private players entirely.
- Ranking audit data should preserve whether AI seats participated so excluded Elo updates can be explained.

## Risks

- All-time Elo parameters are selected, but future changes may require migration and audit handling.
- Ranking fairness may still require separate treatment for all-human games, mixed human/AI games, and solo/local games.
- Future identity design must define account-backed human identities and distinguish them from local seat labels and AI profiles.

## Follow-Up Actions

- Define the account-backed ranked identity model for EPIC-003.
- Preserve AI-seat participation metadata in any future ranked game audit trail.
- Preserve no-contest outcome metadata for incomplete, abandoned, and disconnected games in future game history.
