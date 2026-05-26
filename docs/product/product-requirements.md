# Online Euchre Product Requirements

## Document Control

- Version: 0.1.0
- Status: Draft - Discovery
- Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-25
- Source: Initial Product Owner conversation

## 1. Product Summary

Online Euchre is a web-based card game that will ultimately let 1 to 4 players play Euchre together. When fewer than 4 human players are present, AI players fill the remaining seats so a full game can always start.

The first MVP slice will support solo/local testing before real online multiplayer. A single human player should be able to start and complete a local game with 3 AI players without creating an account or logging in. Standard MVP games play until the first team reaches 10 points.

The product should eventually support popular house-rule configurations, player records, and ranking. The first MVP uses standard Euchre rules only, provides a polished and easy-to-use game UI, and shows unranked local game results.

## 2. Business Goal

Create a compelling Euchre experience that first proves solo/local gameplay and later expands into online play for a single person, a small group, or a full group of 4 people.

The opportunity is to make Euchre accessible without requiring all 4 players to be available at the same time. The first delivery step should prove the game loop locally before adding real online multiplayer complexity.

Success should be measured by whether players can reliably start and finish a local game, enjoy AI-assisted play, and clearly understand the completed game result. Longer-term records and ranking are future product scope.

If this product is not built, the user need remains split across offline card games, generic card-game sites, and Euchre apps that may not support the desired AI-assisted solo experience, future house-rule flexibility, or long-term record tracking.

## 3. Users and Stakeholders

| Group | Need / Job To Be Done | Notes |
| --- | --- | --- |
| Solo player | Start a complete Euchre game even without other humans available. | Requires 3 AI players. |
| Small group | Play with 2 or 3 humans and AI-filled remaining seats. | Future online multiplayer scope. |
| Full group | Play a 4-human Euchre game online. | Future online multiplayer scope. |
| Competitive player | Track wins, losses, performance, and ranking over time. | Future EPIC-003 scope; not required for MVP. |
| Casual player | Play a straightforward standard Euchre game first, with house-rule flexibility later. | MVP has no mandatory house rules. |
| Product Owner | Shape scope, house rules, ranking model, and release priorities. | Open requirements expected. |

## 4. Scope

### In Scope

- Solo/local Euchre gameplay for 1 human player and 3 AI players in the first MVP.
- Future online Euchre gameplay for 1 to 4 human players.
- AI-controlled players that fill empty seats.
- Standard Euchre rules for the first MVP.
- Standard MVP match length: first team to 10 points.
- Configurable house rules in a later epic.
- Polished game UI suitable for desktop and mobile browsers.
- Completed-game result display for MVP.
- Player records over time in a later epic.
- Player ranking in a later epic.
- Local game setup for the first MVP.
- No account or login required for the first MVP.
- Online game table creation and joining in a later multiplayer epic.
- Basic player identity and record tracking in a later epic.
- Clear game-state feedback such as dealer, trump, score, turn, and current trick.

### Out of Scope For Initial Discovery

- Real-money wagering.
- Public gambling mechanics.
- Native mobile applications.
- Voice chat or video chat.
- Tournament prize systems.
- Cross-game social network features.
- Advanced moderation tooling.

### Future Consideration

- Private leagues.
- Tournaments.
- Friends lists.
- Spectator mode.
- Replays and hand history.
- Advanced AI personality profiles.
- AI personalities are deferred to future EPIC-006.
- Optional rules help and new-player guidance are deferred to future EPIC-007.
- Multiplayer AI fill-in behavior beyond solo/local tuning.
- Seasonal ladders.
- Mobile app wrappers.

## 5. Success Measures

| Measure | Initial Target / Proxy |
| --- | --- |
| Game start reliability | MVP: a local game can start with 1 human and 3 AI players. Future: a game can start with 1, 2, 3, or 4 human players online. |
| Game completion | Players can complete a full match without invalid game states. |
| Match length | MVP games end when the first team reaches 10 points. |
| AI quality | AI follows Euchre rules and makes plausible decisions for bidding, trump, leading, following suit, and discarding. |
| House-rule flexibility | MVP has no mandatory configurable house rules; future house rules can be planned under EPIC-004. |
| Player retention proxy | MVP: players can complete games and see the outcome. Future: players can view historical records and ranking after multiple games. |
| UI quality | Players can understand whose turn it is, what actions are available, and why actions are blocked. |

## 6. Functional Requirements

| ID | Requirement | Priority | Status |
| --- | --- | --- | --- |
| FR-001 | The system must support a Euchre game with exactly 4 seats. | P1 | Draft |
| FR-002 | The first MVP must allow 1 human player to participate in a local game with AI-filled seats. | P1 | Draft |
| FR-003 | The system must assign AI players to any seats not occupied by humans. | P1 | Draft |
| FR-004 | The system must enforce core Euchre rules during play. | P1 | Draft |
| FR-005 | The first MVP must use the standard Euchre rules defined in the Business Rules Catalog; configurable house rules are deferred to EPIC-004. | P1 | Confirmed |
| FR-005A | The first MVP must use a standard match length of first team to 10 points. | P1 | Confirmed |
| FR-005B | The first MVP must allow play without account creation or login. | P1 | Confirmed |
| FR-006 | The system must provide MVP AI behavior that always chooses legal moves, uses basic trump/bidding logic, uses basic partner-aware play, and does not require difficulty settings. | P1 | Confirmed |
| FR-007 | The system must display player hands, current trick, trump, score, dealer, active player, and available actions. | P1 | Draft |
| FR-008 | The system must prevent illegal player actions and explain unavailable actions when needed. | P1 | Draft |
| FR-009 | The first MVP must show a match-complete screen with the completed local game result; local history and persistent player records are deferred. | P1 | Confirmed |
| FR-010 | Player ranking is not required for MVP and is deferred to EPIC-003. | P1 | Confirmed |
| FR-011 | The system must eventually allow players to create or join an online game table using invite links and lobby browsing. | P1 | Future / EPIC-005 |
| FR-012 | The system must eventually handle human disconnects or departures without corrupting the game. | P2 | Future / EPIC-005 |
| FR-013 | The system must provide a pleasant, responsive UI for desktop and mobile browsers. | P1 | Draft |

## 7. Business Rules

Business rules are tracked in [Business Rules Catalog](../requirements/business-rules.md).

Initial confirmed rules:

- A Euchre game has 4 seats.
- The first MVP supports 1 human player and 3 AI seats for solo/local testing.
- The full product direction still supports 1 to 4 human players.
- AI must fill all unoccupied seats so a game can be played.
- MVP AI must always choose legal moves, use basic trump/bidding logic, and use basic partner-aware play.
- AI difficulty settings are not required for MVP.
- No house rules are mandatory for the first MVP.
- MVP standard rules are defined in the Business Rules Catalog and can improve over time.
- MVP games play to 10 points.
- No account is required for MVP.
- The full product direction still includes configurable house rules in a future epic.
- MVP games are unranked.
- MVP requires match-complete screen only; local history, player records, and rankings are future scope.

## 8. Non-Functional Expectations

| Category | Expectation |
| --- | --- |
| Performance | MVP local game actions should feel immediate; future online game actions should feel near-real-time. |
| Availability | The MVP should be reliable enough for local play; future releases should support casual multiplayer sessions. |
| Security | MVP local game sessions and any local results must be protected from tampering where applicable; future player identity, records, and rankings need explicit security rules. |
| Privacy | Future EPIC-003 player records and ranking visibility must be configurable and private by default. |
| Accessibility | UI should be keyboard-aware, readable, responsive, and color should not be the only way to understand game state. |
| Data integrity | MVP game outcomes must be consistent; future EPIC-003 player records and rankings must retain enough account game history to support record/ranking auditability. Support/admin inspection tooling for disputes or defects is deferred to a future epic. |
| Maintainability | House rules and AI behavior should be modular enough to evolve without rewriting the entire game engine. |

## 9. Constraints and Dependencies

- The EPIC-001 technical stack is accepted in [ADR-001](../architecture/adrs/adr-001-technology-stack.md): TypeScript, Vite + React, npm workspaces, shared game-engine and AI packages, Vitest, React Testing Library, Playwright, local-first deployment, and no gameplay API for MVP actions or results.
- No account or authentication approach is required for MVP; future EPIC-003 ranked records require an account and cloud persistence.
- Future EPIC-003 accounts must support email sign-up with passwordless magic-link sign-in, prevent duplicate email addresses, use player-chosen nicknames as display names, support magic-link account recovery, and use soft deletion for account deletion.
- Future EPIC-003 soft deletion must remove the account from leaderboards immediately, anonymize the account in historical game displays, retain stats already earned by opponents and partners, allow account recovery during a 90-day recovery window, and hard-delete the account 6 months after soft deletion.
- Future EPIC-003 persistence must use a lightweight audit-first relational model with product tables for accounts, profiles, privacy settings, game history, game players, ranked results, Elo events, and player records, plus append-only game, audit, and ranking calculation event logs.
- Future EPIC-003 privacy settings must be stored per account, default to Private, and be enforced in service/query/API boundaries before exposing leaderboard, profile, record, ranking, or game-history data.
- Future EPIC-003 ranked-seat validation must be persisted before record or Elo updates, including ranked eligibility, all 4 seat identities when present, email-verification state, and ineligibility reason codes.
- Future EPIC-003 nicknames must be unique, 6 to 20 characters long, use normal keyboard characters, pass profanity filtering, and be updateable by the player.
- Future EPIC-003 ranked games must count toward ranked records and Elo only after the player's email is verified.
- Future EPIC-003 ranked games must require all 4 seats to be authenticated human accounts before they can update ranked records or Elo.
- Future EPIC-003 account-backed cloud records must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- Future EPIC-003 game history must include completed AI-assisted games and mark them as unranked or no Elo impact.
- Future EPIC-003 account game history must retain all history forever.
- Future EPIC-003 incomplete, abandoned, and disconnected games must be marked as no-contest in game history and must not impact stats or Elo.
- Future EPIC-003 record aggregation uses completed eligible ranked games: streak is the current consecutive win/loss run; points for/against use final match scores; euchres count hands where the player's team euchres the opposing maker; loners count successful lone hands by the player's team; partner history groups games by authenticated teammate account.
- Future EPIC-003 record and ranking visibility must be configurable by the player as Private or Public and private by default.
- Future EPIC-003 players with Private visibility must be hidden entirely from leaderboards.
- Future EPIC-003 leaderboards must support full pagination rather than only top-N display.
- Future EPIC-003 leaderboard tie-breaking must order equal Elo scores by the older current-Elo timestamp first.
- Future EPIC-003 Private accounts must not receive or display a leaderboard rank, including to the account owner.
- Future EPIC-003 Public player profiles must show Elo, approved record fields, and game history.
- Future EPIC-003 Public player profiles must not show partner history.
- Future EPIC-003 records and rankings must be reachable from the player's profile page, the leaderboard page, and match-complete screen links.
- Future EPIC-003 must not apply repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time.
- Ranking formula is not needed for MVP; future EPIC-003 rankings use all-time Elo with Simple Standard parameters: starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor.
- No house rules are mandatory for the first MVP.
- MVP architecture should not block future synchronized real-time multiplayer game state.
- EPIC-002 AI quality will be judged by a lightweight composite simulation benchmark, supported by scenario tests.
- EPIC-002 benchmark signals are: primary minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI, secondary average points per hand, targeted bidding scenario pass rate, and fixed-seed regression guardrail.
- EPIC-002 scenario test coverage will start with strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration scenarios, then expand over time.
- EPIC-002 AI decisions must be explainable to the player with high-detail explanations that reference the applicable rules-engine or heuristic rule and must be open to free-text player feedback.
- EPIC-002 AI decision heuristics should use a transparent rules-based engine that can be tuned over time.

## 10. Assumptions and Open Questions

### Assumptions

| ID | Assumption | Status |
| --- | --- | --- |
| A-001 | The first version should prioritize solo/local playable Euchre before real online multiplayer. | Confirmed 2026-05-25 |
| A-002 | Rankings are not required for MVP; future rankings apply only to account-backed human players with verified email, require all 4 seats to be authenticated human accounts for ranked games, use email-based accounts with passwordless magic-link sign-in and validated unique nicknames, use cloud-persisted all-time Elo with Simple Standard parameters, exclude AI-assisted games from Elo updates, and are private by default with Private/Public configurable visibility. Future leaderboards use full pagination; equal Elo ties sort by older current-Elo timestamp first; Private accounts do not receive or display rank. Public profiles show Elo, approved record fields, and game history, but not partner history. Future records and rankings are reachable from profile, leaderboard, and match-complete screen links. Future soft deletion removes accounts from leaderboards immediately, anonymizes historical game displays, retains opponent/partner stats, supports recovery during a 90-day recovery window, and hard-deletes accounts 6 months after soft deletion. Future account game history is retained forever. Future EPIC-003 persistence uses a lightweight audit-first relational model with product tables and append-only game, audit, and ranking calculation event logs; privacy settings are stored per account and enforced at service/query boundaries; ranked-seat validation is persisted before record or Elo updates. Future records include wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. No repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits apply at this time. Legal retention, user data export, compliance behavior, support/admin game-history inspection tooling, and support/admin access policy are deferred to future epics. | Confirmed for MVP / account-required cloud-persisted human-only all-time Elo ranking, verified email requirement, all-4-seats authenticated-human ranked eligibility, email identity details, passwordless magic-link sign-in, nickname rules, Simple Standard Elo parameters, AI-assisted exclusion, full-pagination leaderboard, older-current-Elo tie-breaking, Private accounts no-rank behavior, Public profile content, UX entry points, soft deletion lifecycle with 90-day recovery window and 6-month hard-delete timing, forever game-history retention, lightweight audit-first relational persistence with event logging, future-epic legal/export/compliance deferral, future-epic support/admin history access deferral, no abuse/fairness limits at this time, record fields, and Private/Public privacy decided 2026-05-25 and 2026-05-26 |
| A-003 | MVP AI should always choose legal moves, use basic trump/bidding logic, use basic partner-aware play, and have no difficulty settings. | Confirmed 2026-05-25 |
| A-004 | No house rules are mandatory for the first MVP; future candidates may include stick the dealer, farmer's hand, going alone variations, scoring target, and dealer screw. | Confirmed 2026-05-25 |
| A-005 | The MVP standard match length is first team to 10 points. | Confirmed 2026-05-25 |
| A-006 | No account or login is required for MVP. | Confirmed 2026-05-25 |

### Open Questions

| ID | Question | Owner | Needed By |
| --- | --- | --- | --- |
| Q-001 | What house rules must be included in the first release? | Product Owner | Resolved 2026-05-25: none |
| Q-002 | Should players need accounts, or can they start as guests? | Product Owner | Resolved 2026-05-25: no account required for MVP |
| Q-003 | Should rankings be global, private-table-only, seasonal, or all-time? | Product Owner | Resolved 2026-05-25: all-time |
| Q-004 | Should AI difficulty be configurable in the first release? | Product Owner | Resolved 2026-05-25: no difficulty settings for MVP |
| Q-005 | Should players be able to invite friends with a link? | Product Owner | Resolved 2026-05-25: yes, and future multiplayer should also support lobby browsing |
| Q-006 | What match length should be default: first to 10, 11, or another score? | Product Owner | Resolved 2026-05-25: first team to 10 points |
| Q-007 | What should happen when a human disconnects mid-hand or mid-game? | Product Owner / Architecture | Before multiplayer implementation |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.53 | 2026-05-26 | Product Owner decision | Moved EPIC-003 player records and ranking to UX & Tech Design. |
| 0.1.52 | 2026-05-26 | Product Owner decision | Accepted lightweight audit-first relational persistence model with event logging for EPIC-003. |
| 0.1.51 | 2026-05-26 | Product Owner decision | Deferred support/admin game-history inspection tooling and access policy to a future epic. |
| 0.1.50 | 2026-05-26 | Product Owner decision | Deferred legal retention, user data export, and compliance behavior to a future epic. |
| 0.1.49 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 hard-delete timing is 6 months after soft deletion. |
| 0.1.48 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 soft-delete recovery window is 90 days. |
| 0.1.47 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 leaderboard tie-breaking: equal Elo ties sort by older current-Elo timestamp first. |
| 0.1.46 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 records and rankings are reachable from profile, leaderboard, and match-complete screen links. |
| 0.1.45 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 has no repeated-game, resignation, or suspicious Elo farming limits at this time. |
| 0.1.44 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 account game history is retained forever. |
| 0.1.43 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 soft deletion behavior for leaderboards, historical games, retained stats, and recovery window. |
| 0.1.42 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Public profiles show Elo, record fields, and game history, but not partner history. |
| 0.1.41 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 leaderboards use full pagination and Private accounts do not get rank. |
| 0.1.40 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranked games require all 4 seats to be authenticated human accounts. |
| 0.1.39 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 nickname rules: unique, 6-20 normal keyboard characters, profanity-filtered, and updateable. |
| 0.1.38 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 email verification is required before ranked games count. |
| 0.1.37 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 sign-in method is passwordless magic link. |
| 0.1.36 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 account identity details: email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |
| 0.1.35 | 2026-05-25 | Product Owner decision | Confirmed incomplete, abandoned, and disconnected games are no-contest and do not impact EPIC-003 stats or Elo. |
| 0.1.34 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games appear in EPIC-003 game history but do not update Elo. |
| 0.1.33 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Private players are hidden entirely from leaderboards. |
| 0.1.32 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record aggregation rules for streaks, points for/against, euchres, loners, and partner history. |
| 0.1.31 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 privacy visibility options are Private and Public only, with Private as the default. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Simple Standard Elo parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.1.29 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record and ranking privacy is configurable and private by default. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record fields: wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 0.1.26 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 records are account-backed and cloud-persisted. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranked records require an account. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranking scope is all-time. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for EPIC-003. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Selected Elo as the EPIC-003 ranking formula. |
| 0.1.21 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.1.20 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 lightweight composite benchmark definition. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 scenario test catalog starts with bidding scenarios and expands over time. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI uses a tunable rules-based heuristic engine. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Resolved future multiplayer table discovery as both invite links and lobby browsing. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Deferred optional help and new-player guidance to future EPIC-007. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Deferred AI personalities to a future epic. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI decisions must include explanations and support player feedback. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI quality will be judged by simulation benchmarks. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 uses one standard AI difficulty level. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Scoped EPIC-002 to solo/local AI quality only. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP requires match-complete screen only and no local history. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Defined standard Euchre rules for MVP and noted they can improve over time. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Confirmed MVP AI baseline and no difficulty settings. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Confirmed no account or login is required for MVP. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Confirmed MVP standard match length is first team to 10 points. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Confirmed no ranking for MVP; ranking deferred to EPIC-003. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Confirmed no mandatory house rules for MVP; EPIC-001 uses standard Euchre rules. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Set first MVP direction to solo/local testing before real online multiplayer. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial PRD from high-level requirements. |
