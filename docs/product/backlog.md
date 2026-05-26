# Product Backlog

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-26

## Backlog

| ID | Type | Title | Priority | Effort | Status | Business Value | User / Stakeholder | Dependencies |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EPIC-001 | Epic | Solo/Local Playable Euchre MVP | P1 | 48 pts | Stage Testing | Establish the core playable local product before real online multiplayer. | Solo players, Product Owner, testers | None currently identified |
| EPIC-002 | Epic | Solo AI Player Quality | P1 | 52 pts | Exit Amigos | Makes solo/local AI play more enjoyable with a tunable rules-based AI engine, one standard difficulty level, lightweight composite simulation benchmarks, a bidding-first scenario catalog, high-detail rule-referenced explanations, and free-text player feedback. | Solo players, Product Owner, testers | Dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline; simulation benchmark harness |
| EPIC-003 | Epic | Player Records and Ranking | P1 | TBD | UX & Tech Design | Gives account-holding players a private-by-default way to return and improve using approved record stats, email-based identity, and cloud-persisted, all-time Elo-based human rankings. | Competitive players | Email account model, cloud persistence, privacy settings |
| EPIC-004 | Epic | House Rule Configuration | P1 | TBD | Backlog | Supports familiar local variants. | Casual players | PO-confirmed house-rule list |
| EPIC-005 | Epic | Multiplayer Table Experience | P1 | TBD | Backlog | Enables online play with friends or groups. | Multiplayer groups | Real-time architecture, table model |
| EPIC-006 | Epic | AI Personalities | P3 | TBD | Backlog | Add configurable AI personalities or themed play styles after core solo AI quality is established. | Solo players, casual players | EPIC-002 |
| EPIC-007 | Epic | Help and New Player Guidance | P3 | TBD | Backlog | Make rules help and gameplay guidance available when players need it without cluttering the core table. | New Euchre players, casual players | EPIC-001 core gameplay |
| SPIKE-001 | Research Spike | Confirm MVP House Rules | P3 | Done | Resolved | Product Owner confirmed no mandatory house rules for MVP. | Product Owner, players | None |
| SPIKE-002 | Research Spike | Select Ranking Formula | P3 | Done | Resolved | Product Owner selected Elo as the EPIC-003 ranking formula. | Competitive players | Product ranking goals |
| SPIKE-003 | Research Spike | AI Strategy Baseline | P3 | Done | Resolved | Product Owner confirmed MVP AI baseline. | Solo and small-group players | Core rules model |
| STORY-001 | User Story | Start Local Game With AI Seats | P1 | Included in EPIC-001 | Backlog | Lets the first MVP be played and tested locally. | Solo players, Product Owner, testers | EPIC-001 |
| STORY-002 | User Story | Configure House Rules Before Game | P2 | Future | Future / EPIC-004 | Lets players match familiar play styles after the standard-rules MVP. | Casual players | EPIC-004 |
| STORY-003 | User Story | Play Legal Euchre Hand | P1 | Included in EPIC-001 | Backlog | Provides the core game loop. | All players | Rules engine |
| STORY-004 | User Story | View Player Record | P2 | TBD | UX & Tech Design / EPIC-003 | Shows wins, losses, games played, streaks, points for/against, euchres, loners, and partner history over time after MVP. | Competitive players | Account model, cloud persistence |
| STORY-005 | User Story | View Ranking | P3 | TBD | UX & Tech Design / EPIC-003 | Supports competitive comparison after MVP. | Competitive players | Elo formula details |
| STORY-006 | User Story | Create and Join Online Table | P1 | Future | Backlog | Enables future online multiplayer sessions through invite links and lobby browsing. | Full and small groups | EPIC-005, table/session design |
| STORY-007 | User Story | Handle Player Disconnect | P2 | Future | Backlog | Protects game continuity. | Multiplayer groups | Disconnect policy |
| STORY-008 | User Story | Access Euchre Help When Needed | P3 | Future | Future / EPIC-007 | Lets newer players get rule and action guidance without slowing experienced players. | New Euchre players, casual players | EPIC-007 |
| STORY-009 | User Story | Tune Solo AI Heuristic Decisions | P1 | Included in EPIC-002 | Exit Amigos | Makes solo/local AI decisions more credible while preserving legal gameplay. | Solo players, Product Owner, testers | EPIC-002, EPIC-001 game rules engine |
| STORY-010 | User Story | Run AI Simulation Benchmark | P1 | Included in EPIC-002 | Exit Amigos | Gives Product Owner and QA repeatable evidence that AI improved. | Product Owner, QA, Technical Lead | EPIC-002, simulation benchmark harness |
| STORY-011 | User Story | Build Initial AI Scenario Catalog | P1 | Included in EPIC-002 | Exit Amigos | Covers important bidding and trump-selection decisions with targeted tests. | Product Owner, QA, Technical Lead | EPIC-002, game-state fixture support |
| STORY-012 | User Story | Explain AI Decisions | P1 | Included in EPIC-002 | Exit Amigos | Lets players and reviewers understand why AI decisions happened. | Solo players, testers | EPIC-002, AI decision result data |
| STORY-013 | User Story | Capture AI Decision Feedback | P2 | Included in EPIC-002 | Exit Amigos | Lets players flag AI decisions for later review and tuning. | Solo players, Product Owner, testers | EPIC-002, AI decision detail view |

## Initial Story Drafts

### STORY-001: Start Local Game With AI Seats

As a solo player or tester, I want to start a local Euchre game with AI-filled seats, so that the first MVP can be played and validated without real online multiplayer.

Acceptance criteria:

- Given 1 human starts a local game, then 3 AI players fill the remaining seats.
- Given the local game starts, then no online table, invite, or remote player join is required.
- Given the player starts the MVP game, then no account creation or login is required.
- Given AI seats are present, then each AI player acts without human control when it is their turn.
- AI players always choose legal moves.
- AI players use basic trump and bidding logic.
- AI players use basic partner-aware play.
- AI difficulty settings are not required for MVP.
- AI players must be visibly labeled as AI.

### STORY-002: Configure House Rules Before Game

As a table host, I want to select house rules before the game starts, so that the game matches the way my group expects to play.

MVP note: no house-rule configuration is required for EPIC-001.

Acceptance criteria:

- The host can view available house-rule options before starting the game.
- Selected house rules are visible to joined players before play begins.
- The game applies selected rules consistently during play.
- Rule changes are not allowed after the match starts unless a future requirement permits it.

### STORY-003: Play Legal Euchre Hand

As a player, I want the game to enforce legal Euchre actions, so that the game is fair and understandable.

Acceptance criteria:

- The game deals hands according to the standard MVP rule set.
- The game supports trump selection.
- The game supports right bower and left bower trump ranking.
- The game enforces following suit when required.
- The game determines trick winners correctly.
- The game scores hands correctly based on standard MVP rules.
- The game supports standard going-alone scoring.
- The game ends when the first team reaches 10 points.
- The game blocks illegal actions.

### STORY-004: View Player Record

As a player, I want to view my historical record, so that I can track how I perform over time.

MVP note: persistent records and local history are not required for EPIC-001. EPIC-001 only needs a match-complete screen showing the completed local game result.

Acceptance criteria:

- Completed games update player wins and losses.
- Future player records are account-backed, cloud-persisted, and persist beyond a single browser session for EPIC-003.
- EPIC-003 accounts use email sign-up with passwordless magic-link sign-in, no duplicate email addresses, nickname display names, magic-link account recovery, and soft deletion.
- Soft-deleted accounts are removed from leaderboards immediately.
- Soft-deleted accounts are anonymized in historical game displays.
- Soft-deleted accounts continue to contribute retained stats for opponents and partners.
- Soft-deleted accounts can be recovered during a 90-day recovery window.
- Soft-deleted accounts are hard-deleted 6 months after soft deletion.
- EPIC-003 nicknames must be unique, 6 to 20 characters, use normal keyboard characters, pass profanity filtering, and can be updated after account creation.
- A player's email must be verified before their games can count toward ranked records or Elo.
- Ranked games require all 4 seats to be authenticated human accounts before they can update ranked records or Elo.
- The record view shows wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- The game history view includes completed AI-assisted games.
- AI-assisted games in game history are clearly marked as unranked or no Elo impact.
- EPIC-003 account game history is retained forever.
- Support/admin tooling for inspecting game history for disputes or defects is deferred to a future epic.
- Incomplete, abandoned, and disconnected games are recorded as no-contest outcomes in game history and do not impact wins, losses, games played, streaks, points for/against, euchres, loners, partner history, or Elo.
- Record fields are aggregated from completed eligible ranked games.
- Streak shows the current consecutive win or loss run and excludes incomplete, abandoned, disconnected, or no-contest games.
- Points for and points against use the player's team final match score and opposing team final match score.
- Euchres count hands where the player's team euchres the opposing maker.
- Loners count successful lone hands by the player's team.
- Partner history groups completed eligible ranked games by authenticated teammate account and includes games played, wins, losses, win rate, and points for/against with that partner.
- Player records are private by default.
- Players can configure record privacy or visibility as Private or Public when EPIC-003 is implemented.
- EPIC-003 records are reachable from the player's profile page, the leaderboard page where visibility allows, and match-complete screen links.
- Public player profiles show Elo, approved record fields, and game history.
- Public player profiles do not show partner history.
- The record or history view distinguishes completed games from no-contest games.

### STORY-005: View Ranking

As a player, I want to see my ranking, so that I can compare my progress against other players.

MVP note: ranking is not required for EPIC-001.

Acceptance criteria:

- The system calculates a ranking after completed games.
- The ranking is visible to the player.
- The ranking formula is Elo and is documented.
- Elo uses the Simple Standard parameters: starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor.
- The ranking model ranks human players only; AI seats do not receive ranked identities or leaderboard positions.
- Games with AI seats do not update human Elo rankings.
- Games with AI seats still appear in game history with no Elo impact.
- Ranked records and Elo rankings require an account.
- EPIC-003 accounts use email sign-up with passwordless magic-link sign-in, no duplicate email addresses, nickname display names, magic-link account recovery, and soft deletion.
- Soft-deleted accounts are removed from leaderboards immediately, can be recovered during a 90-day recovery window, and are hard-deleted 6 months after soft deletion.
- EPIC-003 nicknames must be unique, 6 to 20 characters, use normal keyboard characters, pass profanity filtering, and can be updated after account creation.
- A player's email must be verified before their games can count toward ranked records or Elo.
- Ranked games require all 4 seats to be authenticated human accounts before they can update ranked records or Elo.
- Ranking and record visibility are private by default and configurable by the player as Private or Public.
- Players with Private visibility are hidden entirely from leaderboards.
- Leaderboards support full pagination rather than only a top-N view.
- Players tied on Elo are ordered by who has held the tied Elo score longer; the older current-Elo timestamp appears first.
- Private accounts do not receive or display a leaderboard rank, including to the account owner.
- Public player profiles show Elo, approved record fields, and game history.
- EPIC-003 records and rankings are reachable from the player's profile page, the leaderboard page, and match-complete screen links.
- EPIC-003 has no repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time.

### STORY-006: Create and Join Online Table

As a player, I want to create or join an online table, so that I can play with other people.

Acceptance criteria:

- A player can create a table.
- A player can invite others to a table with a link.
- A player can browse and join available lobby tables.
- A player can join an available or invited table.
- The table shows occupied seats and open seats.
- The table can start when the host chooses to fill open seats with AI.

### STORY-007: Handle Player Disconnect

As a player, I want the game to handle disconnects gracefully, so that an in-progress game is not lost unnecessarily.

Acceptance criteria:

- The game detects when a human player disconnects.
- The game applies the approved reconnect, pause, forfeit, or AI-substitution policy.
- The game state remains valid after disconnect handling.
- Player record impact follows the approved policy.

### STORY-008: Access Euchre Help When Needed

As a newer Euchre player, I want help available when I need it, so that I can understand rules and actions without the game table feeling cluttered.

MVP note: deeper rules help, tutorials, and contextual guidance are future EPIC-007 scope and are not required for EPIC-001.

Acceptance criteria:

- The player can access help without leaving or losing the current game state.
- Help explains core Euchre concepts in player-friendly language.
- Help can support contextual explanations for bidding, trump, following suit, scoring, and going alone.
- Help is optional and does not interrupt experienced players by default.

### STORY-009: Tune Solo AI Heuristic Decisions

As a solo player, I want AI players to make more credible Euchre decisions, so that solo/local games feel more strategic and enjoyable.

Epic: EPIC-002

Acceptance criteria:

- AI players continue to choose only legal actions supplied by the game engine.
- AI decision-making consumes game-state context and the available legal-action set before selecting an action.
- AI bidding and trump decisions improve beyond the EPIC-001 baseline using documented rules-based heuristics.
- AI card play accounts for current trick context, trump, led suit, score, and basic team or partner context.
- AI heuristics can be tuned over time without changing core game legality rules.
- AI decision results identify the AI heuristic version or configuration used.
- EPIC-002 does not require online multiplayer support.
- EPIC-002 provides one standard AI difficulty level.
- EPIC-002 does not include easy, normal, hard, or other configurable AI difficulty levels.
- EPIC-002 does not include configurable AI personalities or themed play styles.

### STORY-010: Run AI Simulation Benchmark

As a Product Owner or QA reviewer, I want repeatable AI benchmark evidence, so that I can determine whether EPIC-002 AI quality meets acceptance criteria.

Epic: EPIC-002

Acceptance criteria:

- The benchmark run identifies the AI heuristic version or configuration being evaluated.
- The benchmark compares EPIC-002 AI against EPIC-001 MVP AI.
- The benchmark runs 5,000 simulated games for the primary benchmark result.
- The benchmark reports AI-vs-baseline win rate and must meet the minimum 55% target for acceptance.
- The benchmark reports average points per hand.
- The benchmark reports targeted bidding scenario pass rate.
- The benchmark includes a fixed-seed regression guardrail.
- Benchmark evidence includes documented pass/fail thresholds.

### STORY-011: Build Initial AI Scenario Catalog

As a QA reviewer, I want targeted AI bidding and trump-selection scenarios, so that important AI decisions can be tested directly in addition to simulation benchmarks.

Epic: EPIC-002

Acceptance criteria:

- The initial scenario catalog includes a strong right-bower hand scenario.
- The initial scenario catalog includes a weak off-suit hand scenario.
- The initial scenario catalog includes a dealer pickup decision scenario.
- The initial scenario catalog includes a second-round call scenario.
- The initial scenario catalog includes a partner ordered up scenario.
- The initial scenario catalog includes a loner consideration scenario.
- Each scenario defines the setup, expected AI behavior, actual AI decision, and pass/fail result.
- The scenario catalog structure supports later discard, leading, and trick-play scenarios without changing the benchmark strategy.

### STORY-012: Explain AI Decisions

As a solo player or tester, I want to understand why an AI made a decision, so that AI behavior feels transparent and reviewable.

Epic: EPIC-002

Acceptance criteria:

- Every AI decision has a player-visible explanation or accessible decision detail view.
- AI explanations identify the main reason for the decision.
- AI explanations reference the applicable rules-engine rule or heuristic rule.
- Explanation examples may include trump strength, following suit, protecting partner, taking a trick, saving trump, or score context.
- Explanations are available through progressive disclosure.
- Explanations do not interrupt play by default.
- Explanation UI does not permanently occupy primary game-table space when inactive.

### STORY-013: Capture AI Decision Feedback

As a solo player or tester, I want to submit feedback on AI decisions, so that questionable decisions can be reviewed later.

Epic: EPIC-002

Acceptance criteria:

- The player can submit free-text feedback on an AI decision.
- Feedback controls are available from the relevant decision detail view.
- Feedback controls do not permanently occupy primary game-table space.
- Submitted feedback captures the related AI decision reference.
- Submitted feedback captures enough game-state context to review the decision later.
- Submitted feedback includes the explanation that was shown or a reference to it.
- Feedback is stored as a review signal and does not automatically retrain or retune AI.

## Open Backlog Questions

| ID | Question |
| --- | --- |
| BQ-001 | Should the first release support only private tables or also public matchmaking? |
| BQ-002 | Should AI-filled games count toward ranking the same way as all-human games? Resolved 2026-05-25: no, ranked games require all 4 seats to be authenticated human accounts; AI-assisted games do not update human Elo rankings. |
| BQ-003 | Which rules are must-have for MVP and which belong in later releases? Resolved 2026-05-25: no house rules are mandatory for MVP. |
| BQ-004 | Should guests be allowed to play unranked games? Resolved 2026-05-25: yes, no account required for MVP; EPIC-003 ranked records require an account. |
| BQ-005 | Should leaderboard display be top-N only or full pagination, and can Private players see their own rank? Resolved 2026-05-25 and updated 2026-05-26: full pagination; Private accounts do not receive or display rank; equal Elo ties are ordered by the older current-Elo timestamp first. |
| BQ-006 | What content appears on a Public player profile? Resolved 2026-05-25: Elo, approved record fields, and game history are visible; partner history is not public. |
| BQ-007 | What happens when an account is soft deleted? Resolved 2026-05-26: remove from leaderboards immediately, anonymize historical games, retain opponent/partner stats, allow recovery during a 90-day recovery window, and hard-delete 6 months after soft deletion. |
| BQ-008 | How long is EPIC-003 game history retained? Resolved 2026-05-26: retain all account game history forever. |
| BQ-009 | Should EPIC-003 include abuse or fairness limits for repeated games, resignations, or suspicious Elo farming? Resolved 2026-05-26: none at this time. |
| BQ-010 | Where should EPIC-003 records and rankings live in the app UX? Resolved 2026-05-26: profile page, leaderboard page, and match-complete screen links. |
| BQ-011 | Should EPIC-003 define legal retention, user data export, or compliance behavior? Resolved 2026-05-26: defer legal retention, user data export, and compliance behavior to a future epic. |
| BQ-012 | Should EPIC-003 define support/admin access to game history for disputes or defects? Resolved 2026-05-26: defer support/admin game-history inspection tooling and access policy to a future epic. |
| BQ-013 | What EPIC-003 persistence and audit model should be used? Resolved 2026-05-26: use a lightweight audit-first relational model with product tables and append-only event logs for game, audit, and ranking calculation evidence. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.2.59 | 2026-05-26 | Product Owner decision | Moved EPIC-003 and record/ranking stories to UX & Tech Design. |
| 0.2.58 | 2026-05-26 | Product Owner decision | Corrected EPIC-002 from invalid Complete status to lifecycle-valid Exit Amigos after QA and Technical Lead evidence acceptance. |
| 0.2.57 | 2026-05-26 | Product Owner decision | Accepted lightweight audit-first relational persistence model with event logging for EPIC-003. |
| 0.2.56 | 2026-05-26 | Product Owner decision | Deferred support/admin game-history inspection tooling and access policy to a future epic. |
| 0.2.55 | 2026-05-26 | Product Owner decision | Deferred legal retention, user data export, and compliance behavior to a future epic. |
| 0.2.54 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 hard-delete timing is 6 months after soft deletion. |
| 0.2.53 | 2026-05-26 | Product Owner decision | Accepted EPIC-001 in Exit Amigos and moved it to Stage Testing. |
| 0.2.52 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 soft-delete recovery window is 90 days. |
| 0.2.51 | 2026-05-26 | QA / Test Engineer | Marked EPIC-002 QA complete after passing test, build, benchmark, and E2E evidence. |
| 0.2.50 | 2026-05-26 | Technical Lead decision | Marked EPIC-002 and child stories complete after accepting implementation evidence, benchmark results, automated tests, and smoke verification. |
| 0.2.49 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 leaderboard tie-breaking: equal Elo ties sort by older current-Elo timestamp first. |
| 0.2.48 | 2026-05-26 | Product Owner decision | Moved EPIC-001 to Exit Amigos after the full 62-case QA matrix passed with no defects. |
| 0.2.47 | 2026-05-26 | Developer | Updated EPIC-002 child story tracking after AI quality implementation and benchmark evidence were completed locally. |
| 0.2.46 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 records and rankings are reachable from profile, leaderboard, and match-complete screen links. |
| 0.2.45 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 has no abuse or fairness limits for repeated games, resignations, or suspicious Elo farming at this time. |
| 0.2.44 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 account game history is retained forever. |
| 0.2.43 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 soft deletion behavior for leaderboards, historical games, retained stats, and recovery window. |
| 0.2.42 | 2026-05-25 | Developer | Moved EPIC-002 from Ready for PI to Development and started AI quality implementation. |
| 0.2.41 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Public profiles show Elo, record fields, and game history, but not partner history. |
| 0.2.40 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 leaderboards use full pagination and Private accounts do not get rank. |
| 0.2.39 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranked games require all 4 seats to be authenticated human accounts. |
| 0.2.38 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 nickname rules: unique, 6-20 normal keyboard characters, profanity-filtered, and updateable. |
| 0.2.37 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 email verification is required before ranked games count. |
| 0.2.36 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 sign-in method is passwordless magic link. |
| 0.2.35 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 account identity details: email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |
| 0.2.34 | 2026-05-25 | Product Owner decision | Confirmed incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo. |
| 0.2.33 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to Ready for PI after effort estimate, dependency, architecture, technical, and QA readiness cleanup. |
| 0.2.32 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games appear in game history but do not update Elo. |
| 0.2.31 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Private players are hidden entirely from leaderboards. |
| 0.2.30 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record aggregation rules for streaks, points for/against, euchres, loners, and partner history. |
| 0.2.29 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 privacy visibility options are Private and Public only, with Private as the default. |
| 0.2.28 | 2026-05-25 | Product Owner decision | Marked EPIC-002 as dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. |
| 0.2.27 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Simple Standard Elo parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.2.26 | 2026-05-25 | Technical Lead decision | Added effort tracking for EPIC-002, estimated it at 52 story points, and moved it to Entry Amigos after Tech Lead details were completed. |
| 0.2.25 | 2026-05-25 | Developer | Moved EPIC-001 from Ready for PI to Development and started implementation. |
| 0.2.24 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record and ranking privacy is configurable and private by default. |
| 0.2.23 | 2026-05-25 | Product Owner decision | Added effort tracking, estimated EPIC-001 at 48 story points, and moved EPIC-001 to Ready for PI. |
| 0.2.22 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record fields: wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.2.21 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 0.2.20 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 records are account-backed and cloud-persisted. |
| 0.2.19 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranked records require an account. |
| 0.2.18 | 2026-05-25 | Business Analyst | Added EPIC-002 user stories STORY-009 through STORY-013. |
| 0.2.17 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranking scope is all-time. |
| 0.2.16 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for EPIC-003. |
| 0.2.15 | 2026-05-25 | Product Owner decision | Selected Elo as the EPIC-003 ranking formula and marked ranking-formula spike resolved. |
| 0.2.14 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.2.13 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.2.12 | 2026-05-25 | Product Owner decision | Moved EPIC-001 to Entry Amigos. |
| 0.2.11 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.2.10 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 lightweight composite benchmark definition: win rate, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail. |
| 0.2.9 | 2026-05-25 | Product Owner decision | Moved EPIC-001 to QA & Tech Details. |
| 0.2.8 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 scenario test catalog starts with bidding scenarios and expands over time. |
| 0.2.7 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI decision heuristics use a tunable rules-based engine. |
| 0.2.6 | 2026-05-25 | Product Owner decision | Resolved future multiplayer table discovery as both invite links and lobby browsing. |
| 0.2.5 | 2026-05-25 | Product Owner decision | Added future EPIC-007 for help and new-player guidance. |
| 0.2.4 | 2026-05-25 | Product Owner decision | Deferred AI personalities to future EPIC-006. |
| 0.2.3 | 2026-05-25 | Product Owner decision | Confirmed AI decisions must be explainable and open to player feedback. |
| 0.2.2 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI quality will be judged by simulation benchmarks. |
| 0.2.1 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 has one standard AI difficulty level and no easy/normal/hard settings. |
| 0.2.0 | 2026-05-25 | Product Owner decision | Scoped EPIC-002 to solo/local AI quality only. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Moved EPIC-001 to UX & Tech Design. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP needs match-complete screen only; no local history. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Added standard Euchre rule expectations to MVP story criteria. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Confirmed MVP AI baseline and marked AI strategy baseline spike resolved. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Confirmed no account or login is required for MVP solo/local play. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Confirmed MVP games play to 10 points. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Confirmed no ranking for MVP and moved records/ranking stories to EPIC-003 future scope. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Confirmed no mandatory house rules for MVP and deferred configuration to EPIC-004. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated EPIC-001 and STORY-001 for solo/local MVP before online multiplayer. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial backlog and story drafts. |
