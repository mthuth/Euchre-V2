# Requirements Traceability Matrix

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
- Requirements link: [Requirements Analysis](requirements-analysis.md)
- Business rules link: [Business Rules Catalog](business-rules.md)
- Backlog link: [Product Backlog](../product/backlog.md)

## Purpose

This matrix traces EPIC-001 acceptance criteria to Business Analyst requirements, business rules, and user stories. It also flags orphaned or weakly traced items that need Product Owner, BA, UX, architecture, QA, or delivery follow-up.

## Epic Acceptance Criteria IDs

The epic currently documents acceptance criteria as bullets. The IDs below are traceability labels for this matrix.

| Acceptance Criterion ID | Epic Acceptance Criterion Summary |
| --- | --- |
| E1-AC-01 | A local game starts with 1 human player and 3 AI players. |
| E1-AC-02 | AI seats act without human input and the game proceeds. |
| E1-AC-03 | AI players always choose legal moves. |
| E1-AC-04 | AI players use basic trump and bidding logic. |
| E1-AC-05 | AI players use basic partner-aware play. |
| E1-AC-06 | AI players are visibly identified as AI-controlled seats. |
| E1-AC-07 | AI difficulty settings are not required for EPIC-001 acceptance. |
| E1-AC-08 | Real online multiplayer is not required for EPIC-001 acceptance. |
| E1-AC-09 | The game prevents illegal Euchre actions. |
| E1-AC-10 | The UI shows dealer, trump, score, current trick, active player, available actions, and game outcome. |
| E1-AC-11 | The system shows the completed local game result. |
| E1-AC-12 | The MVP provides only a match-complete result screen; local history is not required. |
| E1-AC-13 | The game ends when a team reaches 10 points and shows the final score. |
| E1-AC-14 | The player can start and complete the MVP game without account creation or login. |
| E1-AC-15 | Ranked records and player ranking are not required for EPIC-001 acceptance. |
| E1-AC-16 | Standard Euchre rules are used; configurable house rules are not required for EPIC-001 acceptance. |
| E1-AC-17 | MVP standard rules cover deck, teams, dealer rotation, deal, trump selection, bowers, follow-suit play, trick resolution, scoring, going alone, and first team to 10 points. |
| E1-AC-18 | The game remains responsive and understandable on desktop and mobile browser sizes. |

## Requirement Traceability Matrix

| Requirement ID | Requirement Summary | Story / Epic Link | Business Rule Links | Epic Acceptance Criteria | Trace Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| BA-FR-001 | Maintain a 4-seat table model. | EPIC-001, STORY-001, STORY-003 | BR-001, SR-002 | E1-AC-01, E1-AC-17 | Traced | Core table structure supports both setup and standard rule play. |
| BA-FR-002 | Support 1 human participant at local game start. | STORY-001 | BR-002 | E1-AC-01 | Traced | Confirmed MVP is solo/local first. |
| BA-FR-003 | Assign 3 AI players before local play begins. | STORY-001 | BR-003 | E1-AC-01, E1-AC-02 | Traced | AI fill is required before local game play begins. |
| BA-FR-004 | Enforce legal bidding and card-play actions for human and AI players. | STORY-003 | BR-007, BR-012, SR-005, SR-006, SR-008, SR-009, SR-010, SR-011, SR-012, SR-013, SR-016 | E1-AC-02, E1-AC-03, E1-AC-09, E1-AC-17 | Traced | QA should create rule-specific legal and illegal action tests. |
| BA-FR-004A | MVP AI must always choose legal moves. | STORY-001, STORY-003 | BR-012 | E1-AC-02, E1-AC-03 | Traced | Duplicates the most important AI baseline for test visibility. |
| BA-FR-004B | MVP AI must use basic trump and bidding logic. | STORY-001, STORY-003 | BR-013, SR-005, SR-006, SR-016 | E1-AC-04, E1-AC-16 | Traced | Current strong-hand and weak-hand fixture assumptions are accepted for EPIC-001 development pickup; richer AI tuning belongs to EPIC-002. |
| BA-FR-004C | MVP AI must use basic partner-aware play. | STORY-001, STORY-003 | BR-014, SR-002, SR-011, SR-012, SR-013 | E1-AC-05 | Traced | Current partner-overtake fixture assumption is accepted for EPIC-001 development pickup; richer AI tuning belongs to EPIC-002. |
| BA-FR-004D | AI difficulty settings are not required for MVP. | STORY-001 | BR-015 | E1-AC-07 | Traced | Prevents scope creep into configurable AI difficulty. |
| BA-FR-004E | MVP AI-controlled seats must be visibly labeled as AI. | STORY-001 | BR-016 | E1-AC-06 | Traced | Product Owner confirmed AI labeling is EPIC-001 acceptance criteria. |
| BA-FR-005 | Determine hand, trick, and match outcomes using MVP standard rules. | STORY-003 | BR-004, BR-007, SR-001 through SR-018 | E1-AC-09, E1-AC-16, E1-AC-17 | Traced | Standard rules are fixed for EPIC-001. |
| BA-FR-005A | End the MVP match when the first team reaches 10 points. | STORY-003 | BR-010, SR-018 | E1-AC-13, E1-AC-17 | Traced | Match completion and final-score display are acceptance-critical. |
| BA-FR-005B | Allow MVP play without account creation or login. | STORY-001 | BR-011 | E1-AC-14 | Traced | Supports local/guest play. |
| BA-FR-006 | Future house-rule scope lets the host select rules before match start. | STORY-002, EPIC-004 | BR-005, BR-006 | E1-AC-16 | Deferred | Explicitly future scope; EPIC-001 only needs standard rules. |
| BA-FR-007 | Future house-rule scope makes selected rules visible before play starts. | STORY-002, EPIC-004 | BR-005 | E1-AC-16 | Deferred | No EPIC-001 implementation expected beyond not blocking future rule configuration. |
| BA-FR-008 | Show completed local game outcomes on a match-complete screen; defer local history and persistent records. | EPIC-001, STORY-004 | BR-008 | E1-AC-11, E1-AC-12 | Traced | STORY-004 is future records scope, but the EPIC-001 result screen is in scope. |
| BA-FR-009 | Ranking is not required for MVP and is deferred to EPIC-003. | STORY-005, EPIC-003 | BR-009 | E1-AC-15 | Traced | Confirms no MVP ranking implementation. |
| BA-FR-010 | Player-visible record and ranking views are future EPIC-003 scope with approved record fields and Private/Public visibility that defaults to Private. | STORY-004, STORY-005, EPIC-003 | BR-008, BR-009, BR-027, BR-028, BR-029, BR-030 | E1-AC-12, E1-AC-15 | Deferred | Future records and ranking remain intentionally out of EPIC-001. |
| BA-FR-010A | Future EPIC-003 account identity supports email sign-up, passwordless magic-link sign-in, no duplicate email addresses, nickname display names, magic-link recovery, and soft deletion. | STORY-004, STORY-005, EPIC-003 | BR-027, BR-033 | E1-AC-15 | Deferred | Future account identity remains out of EPIC-001 but is required for EPIC-003 ranked records and Elo attribution. |
| BA-FR-010B | Future EPIC-003 ranked games count toward ranked records and Elo only after the player's email is verified. | STORY-004, STORY-005, EPIC-003 | BR-027, BR-034 | E1-AC-15 | Deferred | Future ranked eligibility remains out of EPIC-001 but is required for EPIC-003 record and Elo updates. |
| BA-FR-010C | Future EPIC-003 nicknames are unique, 6 to 20 characters, normal keyboard characters only, profanity-filtered, and updateable. | STORY-004, STORY-005, EPIC-003 | BR-033, BR-035 | E1-AC-15 | Deferred | Future nickname validation remains out of EPIC-001 but is required for EPIC-003 identity, records, and ranking display. |
| BA-FR-010D | Future EPIC-003 ranked games require all 4 seats to be authenticated human accounts before ranked records or Elo update. | STORY-004, STORY-005, EPIC-003 | BR-027, BR-036 | E1-AC-15 | Deferred | Future ranked eligibility remains out of EPIC-001 but is required for EPIC-003 record and Elo updates. |
| BA-FR-010E | Future EPIC-003 leaderboards support full pagination, order equal Elo ties by older current-Elo timestamp first, and ensure Private accounts do not receive or display a leaderboard rank. | STORY-005, EPIC-003 | BR-030, BR-037 | E1-AC-15 | Deferred | Future leaderboard display remains out of EPIC-001 but is required for EPIC-003 ranking UX, tie-breaking, and privacy behavior. |
| BA-FR-010F | Future EPIC-003 Public profiles show Elo, approved record fields, and game history, but not partner history. | STORY-004, STORY-005, EPIC-003 | BR-030, BR-038 | E1-AC-15 | Deferred | Future Public profile display remains out of EPIC-001 but is required for EPIC-003 profile privacy behavior. |
| BA-FR-010G | Future EPIC-003 soft deletion removes accounts from leaderboards immediately, anonymizes historical game displays, retains opponent/partner stats, supports recovery during a 90-day recovery window, and hard-deletes accounts 6 months after soft deletion. | STORY-004, STORY-005, EPIC-003 | BR-033, BR-039 | E1-AC-15 | Deferred | Future account deletion behavior remains out of EPIC-001 but is required for EPIC-003 identity, records, ranking, and privacy behavior. |
| BA-FR-010H | Future EPIC-003 account game history retains all history forever; legal retention, user data export, compliance behavior, support/admin inspection tooling, and support/admin access policy are deferred to future epics. | STORY-004, STORY-005, EPIC-003 | BR-040 | E1-AC-15 | Deferred | Future game-history retention remains out of EPIC-001 but is required for EPIC-003 player-facing history, audit metadata, profile, and record interpretation behavior; legal/export/compliance and support/admin access behavior are outside EPIC-003 scope. |
| BA-FR-010I | Future EPIC-003 applies no repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time. | STORY-004, STORY-005, EPIC-003 | BR-041 | E1-AC-15 | Deferred | Future abuse/fairness controls remain out of scope until a separate Product Owner decision adds them. |
| BA-FR-010J | Future EPIC-003 records and rankings are reachable from profile, leaderboard, and match-complete screen links. | STORY-004, STORY-005, EPIC-003 | BR-042 | E1-AC-12, E1-AC-15 | Deferred | Future records/rankings UX entry points remain out of EPIC-001 but are required for EPIC-003 navigation. |
| BA-FR-010K | Future EPIC-003 persistence uses a lightweight audit-first relational model with product tables and append-only event logs; privacy settings are stored per account and enforced at service/query boundaries; ranked-seat validation is persisted before record or Elo updates. | STORY-004, STORY-005, EPIC-003 | BR-043 | E1-AC-15 | Deferred | Future implementation architecture remains out of EPIC-001 but is required for EPIC-003 persistence, auditability, privacy, and ranked eligibility behavior. |
| BA-FR-011 | Future multiplayer scope supports online table creation and joining. | STORY-006, EPIC-005 | None currently identified | E1-AC-08 | Deferred with rule gap | Future scope has story coverage but no dedicated business rule yet. |
| BA-FR-012 | Future multiplayer scope has defined disconnect behavior. | STORY-007, EPIC-005 | None currently identified | E1-AC-08 | Deferred with rule gap | Future scope has story coverage but no dedicated business rule yet. |
| BA-FR-013 | Show dealer, trump, score, current trick, active player, available actions, and game outcome in the MVP gameplay UI. | EPIC-001, STORY-003 | None currently identified | E1-AC-10 | Traced | Added to close the game-state UI visibility traceability gap. |
| BA-NFR-001 | Support desktop and mobile browser layouts without hiding, overlapping, or making critical game-state information or available actions difficult to understand. | EPIC-001, STORY-003 | None currently identified | E1-AC-18 | Traced | Added to close the responsive and understandable gameplay UI traceability gap. |

## Story Coverage Matrix

| Story ID | Story Summary | Requirement Links | Business Rule Links | Epic Acceptance Criteria | Coverage Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| STORY-001 | Start Local Game With AI Seats | BA-FR-002, BA-FR-003, BA-FR-004A, BA-FR-004B, BA-FR-004C, BA-FR-004D, BA-FR-004E, BA-FR-005B | BR-002, BR-003, BR-011, BR-012, BR-013, BR-014, BR-015, BR-016 | E1-AC-01, E1-AC-02, E1-AC-03, E1-AC-04, E1-AC-05, E1-AC-06, E1-AC-07, E1-AC-14 | Traced | AI labeling is now EPIC-001 acceptance criteria. |
| STORY-002 | Configure House Rules Before Game | BA-FR-006, BA-FR-007 | BR-005, BR-006 | E1-AC-16 | Deferred | Future EPIC-004 scope; not required for EPIC-001. |
| STORY-003 | Play Legal Euchre Hand | BA-FR-004, BA-FR-004A, BA-FR-004B, BA-FR-004C, BA-FR-005, BA-FR-005A, BA-FR-013, BA-NFR-001 | BR-007, BR-010, BR-012, BR-013, BR-014, SR-001 through SR-018 | E1-AC-03, E1-AC-04, E1-AC-05, E1-AC-09, E1-AC-10, E1-AC-13, E1-AC-16, E1-AC-17, E1-AC-18 | Traced | This is the core gameplay story for implementation and QA. |
| STORY-004 | View Player Record | BA-FR-008, BA-FR-010, BA-FR-010A, BA-FR-010B, BA-FR-010C, BA-FR-010D, BA-FR-010F, BA-FR-010G, BA-FR-010H, BA-FR-010I, BA-FR-010J, BA-FR-010K | BR-008, BR-025, BR-027, BR-028, BR-029, BR-030, BR-031, BR-032, BR-033, BR-034, BR-035, BR-036, BR-038, BR-039, BR-040, BR-041, BR-042, BR-043 | E1-AC-11, E1-AC-12 | Split scope | Match-complete result is EPIC-001; persistent record view with approved record fields, account identity, nickname validation, verified-email ranked eligibility, all-4-seats authenticated-human ranked eligibility, AI-assisted game history, forever game-history retention, audit-first relational persistence with event logs, profile/leaderboard/match-complete entry points, Public profile content, soft deletion lifecycle with 90-day recovery window and 6-month hard-delete timing, no-contest handling, no abuse/fairness limits at this time, aggregation rules, and Private/Public visibility that defaults to Private is future EPIC-003. |
| STORY-005 | View Ranking | BA-FR-009, BA-FR-010, BA-FR-010A, BA-FR-010B, BA-FR-010C, BA-FR-010D, BA-FR-010E, BA-FR-010F, BA-FR-010G, BA-FR-010H, BA-FR-010I, BA-FR-010J, BA-FR-010K | BR-009, BR-024, BR-025, BR-026, BR-027, BR-028, BR-030, BR-032, BR-033, BR-034, BR-035, BR-036, BR-037, BR-038, BR-039, BR-040, BR-041, BR-042, BR-043 | E1-AC-15 | Deferred | Future EPIC-003 scope with email-backed verified human account identity, all-4-seats authenticated-human ranked eligibility, validated nicknames, AI-assisted games excluded from Elo, persisted ranked-seat validation, no-contest games excluded from Elo and stats, history-visible AI-assisted games, forever game-history retention, audit-first relational persistence with event logs, Public profile content, soft deletion lifecycle with 90-day recovery window and 6-month hard-delete timing, full paginated leaderboards with older-current-Elo tie-breaking, profile/leaderboard/match-complete entry points, Private no-rank behavior, no abuse/fairness limits at this time, and Private/Public visibility that defaults to Private. |
| STORY-006 | Create and Join Online Table | BA-FR-011 | None currently identified | E1-AC-08 | Deferred with rule gap | Future EPIC-005 scope; add business rules during multiplayer analysis. |
| STORY-007 | Handle Player Disconnect | BA-FR-012 | BR-032 | E1-AC-08 | Deferred with partial rule coverage | Future EPIC-005 scope; record impact is decided as no-contest with no stat or Elo impact when the game remains incomplete, abandoned, or disconnected. Reconnect and continuity behavior remain future decisions. |

## Business Rule Coverage Matrix

| Rule ID | Rule Summary | Requirement Links | Story / Epic Link | Epic Acceptance Criteria | Coverage Status | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| BR-001 | Four-seat table | BA-FR-001 | EPIC-001 | E1-AC-01, E1-AC-17 | Traced | Foundational table rule. |
| BR-002 | MVP human player count | BA-FR-002 | STORY-001 | E1-AC-01 | Traced | Confirms one local human for MVP. |
| BR-003 | AI seat fill | BA-FR-003 | STORY-001 | E1-AC-01, E1-AC-02 | Traced | Empty seats become AI seats. |
| BR-004 | No mandatory MVP house rules | BA-FR-005, BA-FR-006, BA-FR-007 | EPIC-001, STORY-002 | E1-AC-16 | Traced | Keeps EPIC-004 out of MVP scope. |
| BR-005 | Future configurable house rules | BA-FR-006, BA-FR-007 | STORY-002, EPIC-004 | E1-AC-16 | Deferred | Future scope only. |
| BR-006 | No mid-game rule changes | BA-FR-006 | STORY-002, EPIC-004 | E1-AC-16 | Deferred with confirmation needed | Future EPIC-004 behavior still needs confirmation. |
| BR-007 | Legal action enforcement | BA-FR-004, BA-FR-005 | STORY-003 | E1-AC-09, E1-AC-17 | Traced | Key gameplay integrity rule. |
| BR-008 | MVP match-complete result | BA-FR-008, BA-FR-010 | EPIC-001, STORY-004 | E1-AC-11, E1-AC-12 | Traced | Match-complete screen is in scope; persistent history is not. |
| BR-009 | Ranking deferred | BA-FR-009, BA-FR-010 | STORY-005, EPIC-003 | E1-AC-15 | Traced | Confirms ranking is out of MVP scope. Future EPIC-003 uses Elo. |
| BR-010 | MVP match target score | BA-FR-005A | STORY-003 | E1-AC-13, E1-AC-17 | Traced | Team reaches 10 or more points. |
| BR-011 | No MVP account required | BA-FR-005B | STORY-001 | E1-AC-14 | Traced | Guest/local play is required for MVP. |
| BR-012 | AI legal moves | BA-FR-004, BA-FR-004A | STORY-001, STORY-003 | E1-AC-02, E1-AC-03 | Traced | Highest-risk AI acceptance rule. |
| BR-013 | AI trump and bidding baseline | BA-FR-004B | STORY-001, STORY-003 | E1-AC-04 | Traced | Current strong-hand and weak-hand fixture assumptions are accepted for EPIC-001 development pickup. |
| BR-014 | AI partner-aware baseline | BA-FR-004C | STORY-001, STORY-003 | E1-AC-05 | Traced | Current partner-overtake fixture assumption is accepted for EPIC-001 development pickup. |
| BR-015 | No MVP AI difficulty settings | BA-FR-004D | STORY-001 | E1-AC-07 | Traced | Keeps configurable difficulty out of EPIC-001. |
| BR-016 | AI labeling | BA-FR-004E | STORY-001 | E1-AC-06 | Traced | Product Owner confirmed AI labeling is EPIC-001 acceptance criteria. |
| BR-017 | One standard solo AI difficulty | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule; outside this EPIC-001 matrix except for context. |
| BR-018 | AI simulation benchmark quality | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule; lightweight composite benchmark uses minimum 55% AI-vs-baseline win rate over 5,000 games against EPIC-001 MVP AI, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail. |
| BR-019 | AI decision explanations | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule; explanations are high-detail and reference applicable rules-engine or heuristic rules. |
| BR-020 | AI decision feedback | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule; feedback is captured as free text with decision context. |
| BR-021 | AI personalities deferred | None for EPIC-001 | EPIC-002, EPIC-006 | None for EPIC-001 | Future scope | EPIC-002 and EPIC-006 rule. |
| BR-022 | Tunable AI heuristic engine | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule. |
| BR-023 | Bidding-first AI scenario catalog | None for EPIC-001 | EPIC-002 | None for EPIC-001 | Future scope | EPIC-002 rule; initial scenarios include strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration. |
| BR-024 | Elo ranking formula | None for EPIC-001 | EPIC-003, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; all-time Elo uses Simple Standard parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| BR-025 | AI-assisted games excluded from Elo | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; games with AI seats appear in game history but do not update human Elo rankings. |
| BR-026 | All-time ranking scope | None for EPIC-001 | EPIC-003, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; Elo rankings are all-time rather than seasonal or private-table-only by default. |
| BR-027 | Account required for ranked records | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; ranked records and Elo rankings require account-backed human identities. |
| BR-028 | Cloud-persisted ranked records | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; ranked records and Elo history are cloud-persisted for authenticated accounts. |
| BR-029 | Ranked record fields | None for EPIC-001 | EPIC-003, STORY-004 | None for EPIC-001 | Future scope | EPIC-003 rule; record fields include wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| BR-030 | Private-by-default record and ranking visibility | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 rule; record and ranking visibility is configurable by the player as Private or Public, defaults to Private, and hides Private players entirely from leaderboards. |
| BR-031 | Ranked record aggregation rules | None for EPIC-001 | EPIC-003, STORY-004 | None for EPIC-001 | Future scope | EPIC-003 rule; streaks, points for/against, euchres, loners, and partner history are aggregated from completed eligible ranked game and hand outcomes; AI-assisted games remain history-visible without ranked aggregation impact. |
| BR-032 | No-contest game outcomes | None for EPIC-001 | EPIC-003, STORY-004, STORY-005, STORY-007 | None for EPIC-001 | Future scope | Incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo. |
| BR-033 | Account identity model | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 account identity uses email sign-up, passwordless magic-link sign-in, nickname display names, no duplicate emails, magic-link recovery, and soft deletion. |
| BR-034 | Verified email required for ranked eligibility | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 games count toward ranked records and Elo only for players with verified email addresses. |
| BR-035 | Nickname validation and updates | None for EPIC-001 | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 nicknames are unique, 6-20 normal keyboard characters, profanity-filtered, and updateable. |
| BR-036 | Four authenticated humans required for ranked games | BA-FR-010D | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 ranked games require all 4 seats to be authenticated human accounts before ranked records or Elo update. |
| BR-037 | Full paginated leaderboard, Elo tie-break, and Private no-rank behavior | BA-FR-010E | EPIC-003, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 leaderboards support full pagination, equal Elo ties sort by older current-Elo timestamp first, and Private accounts do not receive or display rank. |
| BR-038 | Public profile content | BA-FR-010F | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 Public profiles show Elo, approved record fields, and game history, but not partner history. |
| BR-039 | Soft deletion lifecycle | BA-FR-010G | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 soft deletion removes accounts from leaderboards immediately, anonymizes historical games, retains opponent/partner stats, supports recovery during a 90-day recovery window, and hard-deletes accounts 6 months after soft deletion. |
| BR-040 | Account game history retained forever | BA-FR-010H | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 account game history retains all history forever. |
| BR-041 | No abuse/fairness limits at this time | BA-FR-010I | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 applies no repeated-game, resignation, suspicious Elo farming, or other abuse/fairness limits at this time. |
| BR-042 | Records and rankings UX entry points | BA-FR-010J | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 records and rankings are reachable from profile, leaderboard, and match-complete screen links. |
| BR-043 | Lightweight audit-first persistence | BA-FR-010K | EPIC-003, STORY-004, STORY-005 | None for EPIC-001 | Future scope | EPIC-003 persistence uses relational product tables plus append-only game, audit, and ranking calculation event logs. |
| SR-001 through SR-018 | MVP standard Euchre rules | BA-FR-004, BA-FR-005, BA-FR-005A | STORY-003 | E1-AC-13, E1-AC-16, E1-AC-17 | Traced | Standard-rule details should drive QA scenarios and rules-engine tests. |

## Traceability Findings

| Finding ID | Finding | Impact | Recommended Action |
| --- | --- | --- | --- |
| TF-004 | STORY-006 and STORY-007 have BA requirements but no dedicated business rules yet. | Future multiplayer and disconnect behavior are not ready for implementation planning. | Add rules when EPIC-005 enters UX & Tech Design. |
| TF-005 | Resolved 2026-05-25: current MVP AI assumption fixtures are accepted for EPIC-001 development pickup. | EPIC-001 can proceed to Ready for PI without exact card-level fixture expansion. | Refine exact automated fixture data during development as needed; use EPIC-002 for richer AI tuning and expanded scenario coverage. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.46 | 2026-05-26 | Product Owner decision | Noted EPIC-003 moved to UX & Tech Design while EPIC-001 traceability remains deferred for records and ranking. |
| 0.1.45 | 2026-05-26 | Product Owner decision | Added EPIC-003 lightweight audit-first relational persistence and event logging to traceability. |
| 0.1.44 | 2026-05-26 | Product Owner decision | Added future-epic deferral for support/admin game-history inspection tooling and access policy to traceability. |
| 0.1.43 | 2026-05-26 | Product Owner decision | Added future-epic deferral for legal retention, user data export, and compliance behavior to traceability. |
| 0.1.42 | 2026-05-26 | Product Owner decision | Added EPIC-003 6-month hard-delete timing to traceability. |
| 0.1.41 | 2026-05-26 | Product Owner decision | Added EPIC-003 90-day soft-delete recovery window to traceability. |
| 0.1.40 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Stage Testing after Product Owner acceptance in Exit Amigos. |
| 0.1.39 | 2026-05-26 | Product Owner decision | Added EPIC-003 leaderboard tie-breaking to traceability: equal Elo ties sort by older current-Elo timestamp first. |
| 0.1.38 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Exit Amigos after the full 62-case QA matrix passed with no defects. |
| 0.1.37 | 2026-05-26 | Product Owner decision | Added EPIC-003 records/rankings UX entry points to traceability. |
| 0.1.36 | 2026-05-26 | Product Owner decision | Added EPIC-003 no-abuse/fairness-limits-at-this-time decision to traceability. |
| 0.1.35 | 2026-05-26 | Product Owner decision | Added EPIC-003 all-history-forever game-history retention to traceability. |
| 0.1.34 | 2026-05-26 | Product Owner decision | Added EPIC-003 soft deletion lifecycle behavior to traceability. |
| 0.1.33 | 2026-05-25 | Product Owner decision | Added EPIC-003 Public profile content visibility to traceability. |
| 0.1.32 | 2026-05-25 | Product Owner decision | Added EPIC-003 full paginated leaderboard and Private no-rank behavior to traceability. |
| 0.1.31 | 2026-05-25 | Product Owner decision | Added EPIC-003 all-4-seats authenticated-human ranked eligibility to traceability. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Added EPIC-003 nickname validation and update rules to traceability. |
| 0.1.29 | 2026-05-25 | Product Owner decision | Added EPIC-003 verified-email ranked eligibility to traceability. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Added EPIC-003 passwordless magic-link sign-in to traceability. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Added EPIC-003 account identity model to traceability. |
| 0.1.26 | 2026-05-25 | Product Owner decision | Added EPIC-003 no-contest game outcome rule to traceability. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Added EPIC-003 AI-assisted game history visibility to traceability. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Added EPIC-003 leaderboard exclusion for Private players to traceability. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Added EPIC-003 record aggregation rules to traceability. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Added EPIC-003 Private/Public visibility options to traceability. |
| 0.1.21 | 2026-05-25 | Product Owner decision | Added EPIC-003 Simple Standard Elo parameters to traceability. |
| 0.1.20 | 2026-05-25 | Developer | Updated EPIC-001 status to Development after developer pickup. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Added EPIC-003 private-by-default configurable record and ranking visibility to traceability. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Ready for PI after effort estimate and Entry Amigos cleanup. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Added EPIC-003 ranked record field requirements to traceability. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Added EPIC-003 rule requiring cloud-persisted account-backed ranked records. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Accepted current MVP AI assumption fixtures for EPIC-001 development pickup and resolved AI baseline traceability clarification. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Added EPIC-003 rule requiring accounts for ranked records and Elo rankings. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Added all-time ranking scope for future EPIC-003 Elo rankings. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Added EPIC-003 rule excluding AI-assisted games from human Elo updates. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Added Elo as the future EPIC-003 ranking formula to traceability. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Moved EPIC-002 to UX & Tech Design. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Added EPIC-002 AI-vs-baseline win-rate target to traceability: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Entry Amigos. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Added EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations to traceability. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Added EPIC-002 lightweight composite benchmark definition to traceability. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Added EPIC-002 bidding-first scenario catalog context to traceability. |
| 0.1.3 | 2026-05-25 | Business Analyst | Added BA-NFR-001 responsive and understandable gameplay UI traceability. |
| 0.1.2 | 2026-05-25 | Business Analyst | Added BA-FR-013 game-state UI visibility traceability. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Added AI labeling to EPIC-001 acceptance traceability. |
| 0.1.0 | 2026-05-25 | Business Analyst | Created initial EPIC-001 traceability matrix. |
