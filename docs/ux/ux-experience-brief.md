# UX Experience Brief

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: UX / UI Designer
- Created: 2026-05-25
- Last updated: 2026-05-26

## Experience Goal

The game should feel clean, responsive, and easy to understand. Players should always know the table state, whose turn it is, what action is available, and what changed after each play.

## MVP Primary User Flows

### Create Game

1. Player opens the app.
2. Player starts a local game.
3. Player starts the standard-rules game with 3 AI seats.

### Play Hand

1. Player reviews hand and current dealer/up-card/trump context.
2. Player takes bidding/trump action when prompted.
3. Player plays cards when it is their turn.
4. Player sees trick winner and updated score.
5. Player continues until match completion.

### Review Local Game Result

1. Player completes a local game.
2. Player reviews winner, loser, final score, and basic game outcome.
3. Player can start another local game.

## Future Multiplayer Flow

### Join Game

Future EPIC-005 should support both invite links and lobby browsing.

1. Player opens a table link or lobby entry.
2. Player selects an available seat or is assigned a seat.
3. Player reviews table state and waits for host start or table readiness.

## Core Screens / States

| Screen / State | Purpose |
| --- | --- |
| Home / Start | Start or resume a local MVP game; future multiplayer adds join options. |
| Table Setup | Seat the local player and start a standard-rules game with AI. |
| Game Table | Main play surface with cards, trick, score, and prompts. |
| Match Complete | Show winner, final score, and unranked MVP game outcome. |
| Player Profile / Record | EPIC-003 UX & Tech Design: show historical performance, approved record fields, game history, privacy controls, and ranking context where allowed. |
| Leaderboard | EPIC-003 UX & Tech Design: show paginated Public player rankings and provide entry into visible Public player profiles. |
| Loading / Reconnect | Communicate connection and recovery state. |
| Error / Invalid Action | Explain blocked actions or recoverable issues. |

## Game Table Information Hierarchy

The game table should make these items immediately visible:

- Player seat positions and partner relationship.
- Human vs AI seats.
- Dealer.
- Trump suit.
- Current score.
- Current trick.
- Active player.
- Player hand.
- Available actions.
- Recent result or trick winner.

## Interaction Expectations

- Only legal actions should be enabled.
- Disabled actions should be visually distinct and explainable.
- AI turns should use a natural, readable pause so humans can follow what happened; the timing should be tunable over time.
- Future EPIC-002 should provide non-intrusive AI decision explanations through progressive disclosure, such as a quiet "why?" affordance or recent-action detail view.
- Future EPIC-002 feedback controls should live inside the decision detail view so feedback is available without crowding or interrupting the game table.
- Detailed EPIC-002 UX handoff is tracked in [EPIC-002 AI Quality UX Brief](epic-002-ai-quality-ux-brief.md).
- EPIC-003 records and rankings should have all approved entry points: player profile/record page, leaderboard page, and contextual match-complete screen links.
- EPIC-003 match-complete links should respect account, ranked eligibility, privacy, and soft-delete rules before linking to records, rankings, profiles, or game history.
- Important changes should be visible through motion, highlighting, or concise status messages.
- The MVP layout should prioritize desktop and landscape mobile play without hiding essential context.
- New-player help should be available when needed in a future help epic, without crowding the core MVP game table.

## Accessibility Expectations

- Do not rely only on card color or suit color to communicate meaning.
- Support readable card labels.
- Preserve sufficient color contrast.
- Keep touch targets usable on mobile.
- Ensure turn prompts are clear and screen-reader-friendly where feasible.
- Avoid UI states where the player must infer what happened only from animation.

## Visual Direction

- Polished, modern card-table feel.
- Avoid clutter while preserving all game-critical information.
- Use familiar card and table conventions.
- Future records/rank views should feel like compact game stats, not a marketing page.

## Resolved UX Decisions

| ID | Decision | Source |
| --- | --- | --- |
| UXQ-001 | MVP layout priority is desktop and landscape mobile. | Product Owner decision |
| UXQ-002 | Future multiplayer table creation should support both invite links and lobby browsing. | Product Owner decision |
| UXQ-003 | Help should be available when needed, but deeper new-player guidance belongs in a future help epic rather than EPIC-001 MVP scope. | Product Owner decision |
| UXQ-004 | AI decisions should use a natural pause so players can follow what happened, with timing that can be tuned over time. | Product Owner decision |
| UXQ-005 | AI explanations and feedback should use non-intrusive progressive disclosure: show a quiet decision-detail affordance near the relevant AI action or recent-action area, and place feedback controls inside that detail view. | Product Owner decision |
| UXQ-006 | Join Game is not part of the EPIC-001 MVP primary UX path; it belongs to future EPIC-005 multiplayer scope. | Product Owner decision |
| UXQ-007 | Future EPIC-003 records and rankings should be reachable from the profile page, leaderboard page, and match-complete screen links. | Product Owner decision |

## Open UX Questions

None currently identified.

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.18 | 2026-05-26 | Product Owner decision | Moved EPIC-003 records and rankings to UX & Tech Design. |
| 0.1.17 | 2026-05-26 | Product Owner decision | Confirmed EPIC-003 records and rankings UX entry points: profile, leaderboard, and match-complete screen links. |
| 0.1.16 | 2026-05-25 | Codex UX work | Linked detailed EPIC-002 AI quality UX brief. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Resolved AI explanation and feedback controls as non-intrusive progressive disclosure. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Moved Join Game out of the MVP primary UX path and into future multiplayer scope. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Resolved future multiplayer table discovery as both invite links and lobby browsing. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Resolved AI decision pacing as a natural pause that can be tuned over time. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Resolved new-player guidance as available help in a future help epic. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Resolved MVP viewport priority as desktop and landscape mobile. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Added future AI explanation and feedback UX expectations for EPIC-002. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP UX needs match-complete screen only, not local history. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Removed ranking from MVP UX and kept only unranked completed-game results. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Removed mandatory house-rule selection from MVP UX flow. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated MVP flow for solo/local play before real online multiplayer. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial UX brief. |
