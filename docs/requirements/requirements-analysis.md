# Requirements Analysis

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Business Analyst
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic

- Epic ID: EPIC-001
- Epic status: Stage Testing
- Epic link: [Solo/Local Playable Euchre MVP](../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Business Objective Summary

The first MVP should support solo/local Euchre play before real online multiplayer. One human player should be able to complete a full local game with 3 AI players using standard Euchre rules without creating an account or logging in. MVP games play until the first team reaches 10 points. The game should provide a polished UI and show completed unranked game results. Future epics will extend this foundation to player records, ranking, configurable house rules, and online play with 1 to 4 human players.

## User and Stakeholder Needs

| User / Stakeholder | Need |
| --- | --- |
| Solo player | Start a full game without waiting for other humans. |
| Small group | Future: play online with AI support when the group has fewer than 4 people. |
| Full group | Future: play a synchronized 4-human game online. |
| Casual player | Play standard Euchre first, with familiar house rules available in a later epic. |
| Competitive player | Future: track record and rank over time. |
| Product Owner | Add requirements incrementally without losing traceability. |

## Current-State Process

Current-state process is not yet documented. The assumed current state is that the product does not exist and the user is initiating product definition from high-level requirements.

## Future-State Process

1. A player opens the Euchre game.
2. The player starts a local game.
3. The system seats 1 human player and 3 AI players.
4. The player starts the game.
5. The AI players act automatically when it is their turn.
6. Players and AI complete hands under standard MVP rules.
7. The game shows the completed local game result when the match ends.
8. Future EPIC-003 work adds persistent records and rankings.

## Functional Requirements

| ID | Requirement | Related Epic / Story |
| --- | --- | --- |
| BA-FR-001 | The game must maintain a 4-seat table model. | EPIC-001 |
| BA-FR-002 | The first MVP must support 1 human participant at local game start. | STORY-001 |
| BA-FR-003 | The first MVP must assign 3 AI players before local play begins. | STORY-001 |
| BA-FR-004 | The game must enforce legal bidding and card-play actions for human and AI players. | STORY-003 |
| BA-FR-004A | MVP AI must always choose legal moves. | STORY-001, STORY-003 |
| BA-FR-004B | MVP AI must use basic trump and bidding logic. | STORY-001, STORY-003 |
| BA-FR-004C | MVP AI must use basic partner-aware play. | STORY-001, STORY-003 |
| BA-FR-004D | AI difficulty settings are not required for MVP. | STORY-001 |
| BA-FR-004E | MVP AI-controlled seats must be visibly labeled as AI. | STORY-001 |
| BA-FR-005 | The game must determine hand, trick, and match outcomes based on the MVP standard rules in the Business Rules Catalog. | STORY-003 |
| BA-FR-005A | The game must end the MVP match when the first team reaches 10 points. | STORY-003 |
| BA-FR-005B | The MVP must allow play without account creation or login. | STORY-001 |
| BA-FR-006 | Future house-rule scope must let the host select house rules before the match starts. | STORY-002 |
| BA-FR-007 | Future house-rule scope must make selected rules visible to players before play starts. | STORY-002 |
| BA-FR-008 | The MVP must show completed local game outcomes on a match-complete screen; local history and persistent records are deferred. | STORY-004 |
| BA-FR-009 | Ranking is not required for MVP and is deferred to EPIC-003. | STORY-005 |
| BA-FR-010 | Player-visible record and ranking views are future EPIC-003 scope; record views must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history, with visibility private by default and configurable by the player. | STORY-004, STORY-005 |
| BA-FR-010A | Future EPIC-003 account identity must support email sign-up with passwordless magic-link sign-in, no duplicate email addresses, nickname display names, magic-link recovery, and soft deletion. | STORY-004, STORY-005 |
| BA-FR-010B | Future EPIC-003 ranked games must count toward ranked records and Elo only after the player's email is verified. | STORY-004, STORY-005 |
| BA-FR-010C | Future EPIC-003 nicknames must be unique, 6 to 20 characters long, use normal keyboard characters, pass profanity filtering, and be updateable by the player. | STORY-004, STORY-005 |
| BA-FR-010D | Future EPIC-003 ranked games must require all 4 seats to be authenticated human accounts before ranked records or Elo update. | STORY-004, STORY-005 |
| BA-FR-010E | Future EPIC-003 leaderboards must support full pagination, order equal Elo scores by the older current-Elo timestamp first, and ensure Private accounts do not receive or display a leaderboard rank. | STORY-005 |
| BA-FR-010F | Future EPIC-003 Public player profiles must show Elo, approved record fields, and game history, but must not show partner history. | STORY-004, STORY-005 |
| BA-FR-010G | Future EPIC-003 soft deletion must remove accounts from leaderboards immediately, anonymize historical game displays, retain stats already earned by opponents and partners, allow account recovery during a 90-day recovery window, and hard-delete accounts 6 months after soft deletion. | STORY-004, STORY-005 |
| BA-FR-010H | Future EPIC-003 account game history must retain all history forever. | STORY-004, STORY-005 |
| BA-FR-010I | Future EPIC-003 must not apply repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time. | STORY-004, STORY-005 |
| BA-FR-010J | Future EPIC-003 records and rankings must be reachable from the player's profile page, the leaderboard page, and match-complete screen links. | STORY-004, STORY-005 |
| BA-FR-010K | Future EPIC-003 persistence must use a lightweight audit-first relational model with product tables and append-only game, audit, and ranking calculation event logs; privacy settings must be stored per account and enforced at service/query boundaries; ranked-seat validation must be persisted before record or Elo updates. | STORY-004, STORY-005 |
| BA-FR-011 | Future multiplayer scope must support online table creation and joining through both invite links and lobby browsing. | STORY-006 |
| BA-FR-012 | Future multiplayer scope must have a defined behavior for player disconnects. | STORY-007 |
| BA-FR-013 | The MVP gameplay UI must show dealer, trump, score, current trick, active player, available actions, and game outcome. | EPIC-001, STORY-003 |

## Non-Functional Requirements

| ID | Requirement | Related Epic / Story |
| --- | --- | --- |
| BA-NFR-001 | The MVP gameplay UI must support desktop and mobile browser layouts without hiding, overlapping, or making critical game-state information or available actions difficult to understand. | EPIC-001, STORY-003 |

## Data Requirements

Candidate entities:

- Player.
- Table.
- Seat.
- Game / match.
- Hand.
- Trick.
- Card.
- House-rule configuration.
- AI player profile.
- Player result.
- Future all-time Elo ranking snapshot or rating history.
- Future record and ranking privacy setting.
- Future account identity with email, nickname display name, nickname update history if needed for audit, recovery state, and soft-deletion status.

Data requirements:

- MVP match-complete screen must show participating players, AI seats, standard MVP rule set, final score, winner, loser, and completion time.
- Future EPIC-003 account identity data must enforce one active account per email address, store a player-chosen nickname display name, support passwordless magic-link sign-in and recovery, and preserve soft-deletion state.
- Future EPIC-003 account identity data must preserve enough soft-deletion state to remove deleted accounts from leaderboards immediately, anonymize historical game displays, retain opponent/partner stats, support recovery during the 90-day recovery window, and hard-delete accounts 6 months after soft deletion.
- Future EPIC-003 account identity data must store email verification state so ranked eligibility can be evaluated before record and Elo updates.
- Future EPIC-003 nickname data must enforce unique nicknames, length of 6 to 20 characters, normal keyboard characters only, profanity filtering, and update support.
- Future EPIC-003 game result data must record whether each seat was an authenticated human account so ranked eligibility can be evaluated.
- Future account-backed cloud records must distinguish completed games from no-contest games.
- Future EPIC-003 account-backed cloud records must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- Future EPIC-003 account game history must include completed AI-assisted games and mark them as unranked or no Elo impact.
- Future EPIC-003 account game history must retain all history forever.
- Future support/admin game-history inspection tooling and support/admin access policy for disputes or defects are deferred to a future epic.
- Future EPIC-003 incomplete, abandoned, and disconnected games must be recorded as no-contest outcomes and must not update wins, losses, games played, streaks, points for/against, euchres, loners, partner history, or Elo.
- Future EPIC-003 record aggregation uses completed eligible ranked games. Streak is the current consecutive win/loss run; points for/against use final match scores; euchres count hands where the player's team euchres the opposing maker; loners count successful lone hands by the player's team; partner history groups games by authenticated teammate account.
- Future EPIC-003 record and ranking visibility settings must be stored per account, support only Private and Public values, and default to Private.
- Future EPIC-003 leaderboard data access must support full pagination over eligible Public ranked accounts, order equal Elo scores by the older current-Elo timestamp first, and exclude Private accounts from rank assignment or display.
- Future EPIC-003 Elo history must preserve when the player's current Elo value was achieved so equal-Elo leaderboard ties can be ordered by older current-Elo timestamp.
- Future EPIC-003 Public profile data access must expose only Elo, approved record fields, and game history; partner history must remain excluded from Public profile payloads.
- Future EPIC-003 record and ranking navigation must support profile page, leaderboard page, and match-complete screen link entry points while enforcing privacy, account, ranked eligibility, and soft-delete rules.
- Future EPIC-003 persistence must use product tables for accounts, profiles, privacy settings, game history, game players, ranked results, Elo events, and player records.
- Future EPIC-003 audit evidence must use append-only `game_events`, `audit_events`, and `ranking_calculation_events` for important game, privacy, ranked-seat validation, no-contest, record, Elo, soft-delete, and hard-delete outcomes.
- Future EPIC-003 privacy settings must be stored per account, default to Private, and be enforced at service/query boundaries before exposing leaderboard, profile, record, ranking, or game-history data.
- Future EPIC-003 ranked-seat validation must persist ranked eligibility, all 4 seat identities when present, authenticated-human status, verified-email state, and ineligibility reason codes before record or Elo updates.
- Future EPIC-003 ranking and record aggregation must not apply repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time.
- Cloud-persisted Elo ranking data must be reproducible from documented inputs or stored with enough audit detail to diagnose disputes.
- Rule configuration or standard-rule version must be stored with each game so historical results can be interpreted correctly after future house rules are added.

## Reporting or Audit Requirements

- Future EPIC-003: account-backed players must be able to view their cloud-persisted record.
- Future EPIC-003: account-backed players must be able to view completed AI-assisted games in game history without Elo changes.
- Future EPIC-003: account-backed players must be able to view incomplete, abandoned, and disconnected games as no-contest outcomes in game history without stat or Elo changes.
- Future EPIC-003: account game history must retain all history forever.
- Future EPIC-003 record reporting must show wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- Future EPIC-003 partner history reporting must include games played, wins, losses, win rate, and points for/against grouped by authenticated teammate account.
- Future EPIC-003: account-backed players must be able to view cloud-persisted ranking.
- Future EPIC-003: public record and ranking views must respect the player's configured privacy setting, which defaults to Private.
- Future EPIC-003: leaderboards must support full pagination across eligible Public ranked accounts and order equal Elo scores by the older current-Elo timestamp first.
- Future EPIC-003: players with Private visibility must be hidden entirely from leaderboards rather than shown anonymously or with rank-only placeholders, and must not see an owner-only rank while Private.
- Future EPIC-003: Public player profiles must show Elo, approved record fields, and game history, but not partner history.
- Future EPIC-003: players must be able to reach records and rankings from profile, leaderboard, and match-complete screen link entry points.
- Future EPIC-003: soft-deleted accounts must be removed from leaderboards immediately, anonymized in historical game displays, excluded from public profile display, recoverable during a 90-day recovery window, and hard-deleted 6 months after soft deletion.
- Future EPIC-003: opponent and partner stats earned before another account's soft deletion must remain intact.
- Future EPIC-003: abuse/fairness reporting, repeated-game limits, resignation penalties, suspicious Elo farming detection, and moderation workflows are not required at this time.
- Product and support users may need access to game history for defect diagnosis in the future; EPIC-003 account game history is retained forever, but support/admin inspection tooling and access policy are deferred to a future epic.

## Exceptions and Edge Cases

| ID | Edge Case | Needed Decision |
| --- | --- | --- |
| EC-001 | A player disconnects during bidding. | Record impact resolved for EPIC-003: if the game remains incomplete, abandoned, or disconnected, it is no-contest and does not impact stats or Elo. Reconnect and continuity behavior remains future EPIC-005 scope. |
| EC-002 | A player disconnects during a trick. | Record impact resolved for EPIC-003: if the game remains incomplete, abandoned, or disconnected, it is no-contest and does not impact stats or Elo. Reconnect and legal card-play continuity remains future EPIC-005 scope. |
| EC-003 | A human tries to make an illegal play. | Block action and provide clear feedback. |
| EC-004 | AI and human timing conflicts in real-time play. | Authoritative turn ordering. |
| EC-005 | House-rule configuration changes after game start. | Initial assumption: disallow. |
| EC-006 | Ranking games with AI seats. | Resolved for future EPIC-003: AI-assisted games appear in game history but do not update human Elo rankings; MVP games remain unranked. |
| EC-007 | Guest players complete games. | Resolved: no account required for MVP unranked play; EPIC-003 ranked records require an account. |
| EC-008 | A player has not configured record or ranking visibility. | Default to Private for EPIC-003 records, Elo rating details, and ranking visibility. |
| EC-009 | A game is incomplete, abandoned, or disconnected. | Resolved for future EPIC-003: record as no-contest in game history and do not update stats or Elo. |
| EC-010 | A player attempts to create another account with an email already used by an account. | Resolved for future EPIC-003: duplicate email addresses are not allowed. |
| EC-011 | A player requests account recovery. | Resolved for future EPIC-003: account recovery uses a passwordless magic link. |
| EC-012 | A player deletes their account. | Resolved for future EPIC-003: account deletion is soft deletion. |
| EC-013 | A player completes a game before verifying email. | Resolved for future EPIC-003: the game does not count toward ranked records or Elo for that player. Retroactive credit requires a separate Product Owner decision. |
| EC-014 | A player creates or updates a nickname that is already used, too short, too long, contains unsupported characters, or contains profanity. | Resolved for future EPIC-003: reject the nickname and require a valid unique nickname. |
| EC-015 | A player updates their nickname. | Resolved for future EPIC-003: allow nickname updates when the new nickname passes uniqueness, length, character, and profanity rules. |
| EC-016 | A completed game includes a guest, local-only, unauthenticated, or AI seat. | Resolved for future EPIC-003: the game is not ranked-eligible and does not update ranked records or Elo. |
| EC-017 | A Private player opens their own ranking view or leaderboard. | Resolved for future EPIC-003: Private accounts do not receive or display leaderboard rank, including to the account owner. |
| EC-017A | Multiple Public players have the same Elo score. | Resolved for future EPIC-003: order tied Elo scores by who has held the current Elo score longer; older current-Elo timestamp appears first. |
| EC-018 | A Public profile includes partner history. | Resolved for future EPIC-003: partner history is not shown publicly; Public profiles show only Elo, approved record fields, and game history. |
| EC-019 | A soft-deleted account appears on a leaderboard or public profile. | Resolved for future EPIC-003: remove the account from leaderboards immediately and hide the public profile. |
| EC-020 | A soft-deleted account appears in historical game history. | Resolved for future EPIC-003: show an anonymized deleted-player identity while retaining the historical game outcome. |
| EC-021 | A player deletes their account after opponents or partners earned stats from completed games. | Resolved for future EPIC-003: retain stats already earned by opponents and partners. |
| EC-022 | A game-history record is old. | Resolved for future EPIC-003: retain all account game history forever rather than pruning by age or recent game count. |
| EC-023 | Players repeatedly play with the same partner or against the same opponents, resign frequently, or appear to be farming Elo. | Resolved for future EPIC-003: no repeated-game, resignation, suspicious Elo farming, or other abuse/fairness limits apply at this time. Future controls require a separate Product Owner decision. |
| EC-024 | A player tries to reach records or rankings from profile, leaderboard, or a completed match. | Resolved for future EPIC-003: all three entry points must exist, with privacy, soft-delete, account, and ranked-eligibility rules enforced. |

## Assumptions

- The first release should focus on solo/local play before online tables or matchmaking.
- The rules engine should be independent from the UI so it can be tested heavily.
- MVP AI behavior should be measurable through simulation and targeted scenario tests. Future EPIC-002 uses a lightweight composite benchmark of minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrails. Future EPIC-002 scenario catalog work starts with strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration cases, then expands to other AI decisions over time. EPIC-002 explanations should be high detail and reference applicable rules-engine or heuristic rules; feedback should be free text.
- MVP standard Euchre rules are explicitly defined in the Business Rules Catalog and can improve over time through future decisions.
- A completed MVP game shows the match-complete result only; future work decides whether to store local history, records, or ranking.
- MVP play does not require account creation or login.

## Decisions Needed

| ID | Decision | Owner |
| --- | --- | --- |
| D-001 | MVP house-rule list. Resolved 2026-05-25: none. | Product Owner |
| D-002 | Guest vs account model. Resolved 2026-05-25: no account required for MVP. | Product Owner |
| D-003 | Ranking formula is all-time Elo for future EPIC-003; Simple Standard Elo parameters are starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor; ranked records are account-backed and cloud-persisted; account identity uses email sign-up, passwordless magic-link sign-in, verified email before ranked games count, unique 6-20 character profanity-filtered updateable nicknames, no duplicate emails, magic-link recovery, and soft deletion; EPIC-003 account game history retains all history forever; EPIC-003 persistence uses a lightweight audit-first relational model with product tables and append-only game, audit, and ranking calculation event logs; privacy settings are stored per account, default to Private, and are enforced at service/query boundaries; ranked-seat validation is persisted with eligibility, seat identities when present, verified-email state, and reason codes before record or Elo updates; soft deletion removes accounts from leaderboards immediately, anonymizes historical game displays, retains opponent/partner stats, allows recovery during a 90-day recovery window, and hard-deletes accounts 6 months after soft deletion; legal retention, user data export, compliance behavior, permanent erasure mechanics, support/admin game-history inspection tooling, and support/admin access policy are deferred to future epics; all 4 seats must be authenticated human accounts for ranked games; AI-assisted games appear in game history but do not update human Elo rankings; incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo; no repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits apply at this time; records and rankings are reachable from profile, leaderboard, and match-complete screen links; record fields and aggregation rules are defined for wins, losses, games played, streaks, points for/against, euchres, loners, and partner history; record and ranking visibility is configurable as Private or Public only and defaults to Private; leaderboards use full pagination and order equal Elo ties by older current-Elo timestamp first; Private players are hidden entirely from leaderboards and do not receive or display rank; Public profiles show Elo, approved record fields, and game history, but not partner history. | Product Owner |
| D-004 | Disconnect handling policy. | Product Owner / Architecture |
| D-005 | Future multiplayer table discovery model. Resolved 2026-05-25: support both invite links and lobby browsing. | Product Owner |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.55 | 2026-05-26 | Product Owner decision | Moved EPIC-003 player records and ranking to UX & Tech Design; EPIC-001 scope remains unchanged. |
| 0.1.54 | 2026-05-26 | Product Owner decision | Accepted lightweight audit-first relational persistence model with event logging for future EPIC-003. |
| 0.1.53 | 2026-05-26 | Product Owner decision | Deferred support/admin game-history inspection tooling and access policy to a future epic. |
| 0.1.52 | 2026-05-26 | Product Owner decision | Deferred legal retention, user data export, compliance behavior, and permanent erasure mechanics to a future epic. |
| 0.1.51 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 hard-delete timing is 6 months after soft deletion. |
| 0.1.50 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 soft-delete recovery window is 90 days. |
| 0.1.49 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Stage Testing after Product Owner acceptance in Exit Amigos. |
| 0.1.48 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 leaderboard tie-breaking: equal Elo ties sort by older current-Elo timestamp first. |
| 0.1.47 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Exit Amigos after the full 62-case QA matrix passed with no defects. |
| 0.1.46 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 records and rankings are reachable from profile, leaderboard, and match-complete screen links. |
| 0.1.45 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 has no repeated-game, resignation, or suspicious Elo farming limits at this time. |
| 0.1.44 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 account game history is retained forever. |
| 0.1.43 | 2026-05-26 | Product Owner decision | Confirmed future EPIC-003 soft deletion behavior for leaderboards, historical games, retained stats, and recovery window. |
| 0.1.42 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Public profiles show Elo, record fields, and game history, but not partner history. |
| 0.1.41 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 leaderboards use full pagination and Private accounts do not get rank. |
| 0.1.40 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranked games require all 4 seats to be authenticated human accounts. |
| 0.1.39 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 nickname rules: unique, 6-20 normal keyboard characters, profanity-filtered, and updateable. |
| 0.1.38 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 email verification is required before ranked games count. |
| 0.1.37 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 sign-in method is passwordless magic link. |
| 0.1.36 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 account identity details: email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |
| 0.1.35 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo. |
| 0.1.34 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 AI-assisted games appear in game history but do not update Elo. |
| 0.1.33 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Private players are hidden entirely from leaderboards. |
| 0.1.32 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record aggregation rules for streaks, points for/against, euchres, loners, and partner history. |
| 0.1.31 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 privacy visibility options are Private and Public only, with Private as the default. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 Simple Standard Elo parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.1.29 | 2026-05-25 | Developer | Updated EPIC-001 status to Development after developer pickup. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record and ranking privacy is configurable and private by default. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 record fields: wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Ready for PI after effort estimate and Entry Amigos cleanup. |
| 0.1.26 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 records are account-backed and cloud-persisted. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranked records require an account. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-003 ranking scope is all-time. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for future EPIC-003. |
| 0.1.21 | 2026-05-25 | Product Owner decision | Selected Elo as the future EPIC-003 ranking formula. |
| 0.1.20 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Entry Amigos. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-002 lightweight composite benchmark definition. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to QA & Tech Details. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Confirmed future EPIC-002 scenario catalog starts with bidding scenarios and expands over time. |
| 0.1.13 | 2026-05-25 | Business Analyst | Added responsive and understandable gameplay UI non-functional requirement. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Resolved future multiplayer table discovery as both invite links and lobby browsing. |
| 0.1.11 | 2026-05-25 | Business Analyst | Added game-state UI visibility requirement. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Confirmed AI labeling is required for EPIC-001 acceptance. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to UX & Tech Design. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP match-complete screen only; no local history requirement. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Pointed MVP requirements to the explicit standard Euchre rule catalog. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Confirmed MVP AI baseline and no difficulty settings. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Confirmed no account or login is required for MVP. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Confirmed MVP games play until the first team reaches 10 points. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Confirmed no ranking for MVP; records and ranking remain future EPIC-003 scope. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Confirmed no mandatory house rules for MVP; future configuration remains EPIC-004. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated MVP requirements for solo/local testing before online multiplayer. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial BA requirements analysis. |
