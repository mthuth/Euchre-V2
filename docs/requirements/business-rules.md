# Business Rules Catalog

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Business Analyst
- Created: 2026-05-25
- Last updated: 2026-05-25

## Rules

| Rule ID | Rule Name | Rule Statement | Trigger / Condition | Expected Outcome | Exceptions | Source / Decision Owner | Related Epic / Story | Acceptance Criteria Impacted |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| BR-001 | Four-seat table | Each Euchre game must have exactly 4 seats. | Game/table creation | Table has 4 player positions. | None currently identified. | Product Owner conversation | EPIC-001 | EPIC-001 AC for valid game setup |
| BR-002 | MVP human player count | The first MVP supports 1 human player in a local game. | Local game start | The table starts with 1 human seat and 3 AI seats. | Future online multiplayer may support 1 to 4 human players. | Product Owner decision | STORY-001 | AI seat fill criteria |
| BR-003 | AI seat fill | Empty seats must be filled by AI players when a game starts with fewer than 4 humans. | Host starts game | The game starts with 4 occupied seats. | Future disconnect rules may differ. | Product Owner conversation | STORY-001 | Start game with AI seats |
| BR-004 | No mandatory MVP house rules | The first MVP uses standard Euchre rules and does not require configurable house rules. | MVP game setup | The game starts without a house-rule selection step. | Future EPIC-004 may add configurable house rules. | Product Owner decision | EPIC-001 | EPIC-001 standard-rules acceptance |
| BR-005 | Future configurable house rules | The full product direction includes configurable popular house rules after the MVP. | Future table setup | Selected rules affect gameplay. | Not required for EPIC-001. | Product Owner conversation | STORY-002 | House-rule configuration |
| BR-006 | No mid-game rule changes | House rules may not change after match start once future rule configuration exists. | Match in progress | Rule configuration remains stable. | Future behavior, needs confirmation during EPIC-004. | BA inference | STORY-002 | Rule change behavior |
| BR-007 | Legal action enforcement | Players and AI may only take legal Euchre actions for the current game state. | Bidding, discarding, or card play | Illegal actions are blocked. | None currently identified. | BA inference | STORY-003 | Legal play criteria |
| BR-008 | MVP match-complete result | Completed MVP games must show an unranked result on a match-complete screen. | Match completion | Winner, loser, final score, and basic game outcome are visible. | Local history and persistent records are future scope. | Product Owner decision | EPIC-001 | MVP result criteria |
| BR-009 | Ranking deferred | MVP games do not update ranking. | Match completion | No ranking is calculated or displayed for EPIC-001. | Future EPIC-003 may add ranking. | Product Owner decision | STORY-005 | Ranking criteria |
| BR-010 | MVP match target score | MVP games end when the first team reaches 10 points. | After hand scoring | If either team has 10 or more points, the match ends and the final score is shown. | Future house rules may add configurable target scores. | Product Owner decision | STORY-003 | Match completion criteria |
| BR-011 | No MVP account required | MVP play must not require account creation or login. | MVP game start | The player can start a solo/local game as a guest/local player. | Future EPIC-003 or EPIC-005 may introduce accounts. | Product Owner decision | STORY-001 | MVP start criteria |
| BR-012 | AI legal moves | MVP AI players must always choose legal moves. | AI turn | The selected AI action is valid for the current game state. | None currently identified. | Product Owner decision | STORY-001, STORY-003 | AI action criteria |
| BR-013 | AI trump and bidding baseline | MVP AI players must use basic trump and bidding logic. | AI bidding or trump decision | AI decisions follow a basic strategy rather than random choice. | Advanced strategy remains future EPIC-002 scope. | Product Owner decision | STORY-001, STORY-003 | AI strategy criteria |
| BR-014 | AI partner-aware baseline | MVP AI players must use basic partner-aware play. | AI card-play decision | AI considers partner/team context at a basic level. | Advanced partnership strategy remains future EPIC-002 scope. | Product Owner decision | STORY-001, STORY-003 | AI strategy criteria |
| BR-015 | No MVP AI difficulty settings | MVP does not require configurable AI difficulty settings. | MVP setup | No difficulty selector is required. | Future AI difficulty changes require Product Owner decision. | Product Owner decision | STORY-001 | MVP setup criteria |
| BR-017 | One standard solo AI difficulty | EPIC-002 must use one standard AI difficulty level. | Solo/local AI tuning | AI improvements apply to a single standard AI behavior profile. | Easy, normal, hard, or other configurable levels are future scope. | Product Owner decision | EPIC-002 | AI quality criteria |
| BR-018 | AI simulation benchmark quality | EPIC-002 AI quality must be judged by a lightweight composite simulation benchmark. | AI quality evaluation | Benchmark results determine whether AI quality acceptance is met using primary minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI, secondary average points per hand, targeted bidding scenario pass rate, and fixed-seed regression guardrail. | Scenario tests support targeted behavior coverage. | Product Owner decision | EPIC-002 | AI quality criteria |
| BR-019 | AI decision explanations | EPIC-002 AI decisions must be explainable to the player through non-intrusive progressive disclosure with high-detail reasoning that references applicable rules-engine or heuristic rules. | AI bidding, trump, discard, lead, or card-play decision | The player can view the main reason for the AI decision, plus the relevant rule or heuristic reference, from a quiet decision-detail affordance or recent-action detail view. | Explanation detail should be useful for feedback review without exposing unrelated implementation internals. | Product Owner decision | EPIC-002 | AI explanation criteria |
| BR-020 | AI decision feedback | EPIC-002 must allow the player to provide free-text feedback on AI decisions from the relevant decision detail view. | Player reviews an AI decision or explanation | Free-text feedback is captured with enough game and decision context to review later without permanently occupying primary game-table space. | Feedback does not automatically retrain AI unless future work adds that capability. | Product Owner decision | EPIC-002 | AI feedback criteria |
| BR-021 | AI personalities deferred | Configurable AI personalities are not part of EPIC-002. | AI configuration or AI behavior design | EPIC-002 uses one standard AI behavior profile. | Future EPIC-006 may add AI personalities or themed play styles. | Product Owner decision | EPIC-002, EPIC-006 | AI personality criteria |
| BR-022 | Tunable AI heuristic engine | EPIC-002 AI decisions must be made by a transparent rules-based heuristic engine that can be tuned over time. | AI bidding, trump, discard, lead, or card-play decision | AI chooses among legal actions using documented heuristics, rules, or weights. | Core game legality rules must remain separate from AI tuning. | Product Owner decision | EPIC-002 | AI decision criteria |
| BR-023 | Bidding-first AI scenario catalog | EPIC-002 scenario tests must start with AI bidding and trump-selection cases, with other AI decision scenarios added over time. | EPIC-002 scenario test design | Initial targeted AI scenario coverage focuses on strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration scenarios. | Discard, leading, and trick-play scenario catalogs are expected to expand later. | Product Owner decision | EPIC-002 | AI quality criteria |
| BR-024 | Elo ranking formula | Future EPIC-003 human player rankings must use an Elo rating formula with Simple Standard parameters: starting rating 1200, K-factor 32, team rating as the average of both teammates, no provisional state, and no rating floor. | Ranked game completion in future EPIC-003 scope | Human player ratings update using documented Elo rules and the approved Simple Standard parameters. | Future changes to Elo parameters require a Product Owner decision and migration/audit review. | Product Owner decision | EPIC-003, STORY-005 | Ranking criteria |
| BR-025 | AI-assisted games excluded from Elo | Games that include one or more AI seats must not update human Elo rankings. | Completed game contains at least one AI-controlled seat | The completed game is shown in account game history and clearly marked as unranked or no Elo impact; no human Elo rating changes are applied. | AI-assisted game history is separate from ranked Elo aggregation and leaderboards. | Product Owner decision | EPIC-003, STORY-004, STORY-005 | Ranking and game-history criteria |
| BR-026 | All-time ranking scope | Future EPIC-003 Elo rankings must use an all-time scope. | Ranked leaderboard or player rating display | Rankings reflect cumulative eligible ranked game history rather than seasonal or private-table-only standings. | Future views may still filter or segment records if separately approved, but the core ranking scope is all-time. | Product Owner decision | EPIC-003, STORY-005 | Ranking criteria |
| BR-027 | Account required for ranked records | EPIC-003 ranked records and Elo rankings require an account-backed human player identity. | Player attempts to create, view, or update ranked records or Elo ranking | Ranked records and Elo updates are associated only with authenticated player accounts. | MVP solo/local unranked play remains no-account. Future unranked guest history, if any, is separate from ranked records. | Product Owner decision | EPIC-003, STORY-004, STORY-005 | Record and ranking criteria |
| BR-028 | Cloud-persisted ranked records | EPIC-003 ranked records and Elo history must be account-backed and cloud-persisted. | Ranked record or Elo update is created, viewed, or updated | Ranked record and Elo data persist across browser sessions and devices for the authenticated account. | MVP local play remains match-complete only; any future local-only unranked history is separate from ranked records. | Product Owner decision | EPIC-003, STORY-004, STORY-005 | Record persistence criteria |
| BR-029 | Ranked record fields | EPIC-003 account-backed cloud records must include wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history. | Completed eligible game, record aggregation, game-history view, or record view | Player records store and display the approved record fields for the authenticated account. Completed AI-assisted games appear in game history but do not update Elo. | MVP local play remains match-complete only. AI-assisted games are history-visible but excluded from ranked Elo aggregation. | Product Owner decision | EPIC-003, STORY-004 | Record field and game-history criteria |
| BR-030 | Private-by-default record and ranking visibility | EPIC-003 player records, Elo rating details, and ranking visibility must be private by default and configurable by the player as Private or Public. | Account creation, record view, ranking view, profile visibility settings, or leaderboard display | The system does not expose a player's record, ranking, approved record fields, Elo details, leaderboard position, or rank placeholder publicly unless the player has configured Public visibility. Private players are hidden entirely from leaderboards. | Aggregate or anonymized product analytics may be allowed later if separately approved and privacy-safe. Visibility options beyond Private and Public require a future Product Owner decision. | Product Owner decision | EPIC-003, STORY-004, STORY-005 | Privacy and visibility criteria |
| BR-031 | Ranked record aggregation rules | EPIC-003 ranked record fields must be aggregated from completed eligible ranked games. Streak is the current consecutive win or loss run; points for and points against use final match scores; euchres count hands where the player's team euchres the opposing maker; loners count successful lone hands by the player's team; partner history groups games by authenticated teammate account and includes games played, wins, losses, win rate, and points for/against with that partner. | Ranked game completion, hand outcome, match outcome, record aggregation, or record view | Player record metrics are calculated consistently from completed eligible ranked game and hand outcomes. | Incomplete, abandoned, disconnected, and no-contest games are excluded from stats and Elo. AI-assisted games appear in game history but do not update Elo or ranked aggregation. Future forfeit conversion requires a separate Product Owner decision. | Product Owner decision | EPIC-003, STORY-004 | Record aggregation criteria |
| BR-032 | No-contest game outcomes | Incomplete, abandoned, and disconnected games count as no-contest outcomes and do not impact player stats or Elo. | A game ends or is closed without a completed eligible outcome because it is incomplete, abandoned, or disconnected. | The game may appear in history as no-contest, but no wins, losses, games played, streaks, points for/against, euchres, loners, partner history, or Elo changes are applied. | Future forfeit conversion or penalty policy requires a separate Product Owner decision. | Product Owner decision | EPIC-003, STORY-004, STORY-005, STORY-007 | Record, ranking, game-history, and disconnect criteria |
| BR-033 | Account identity model | EPIC-003 account-backed ranked records and Elo rankings must use email-based human accounts with player-chosen nickname display names. | Account creation, sign-in, recovery, record attribution, ranking attribution, or account deletion | Players can sign up with email; duplicate email addresses are not allowed; display name is a nickname; account recovery is available through email or magic link; account deletion is soft deletion. | MVP solo/local play remains no-account. Future social, multiplayer, or stronger identity requirements require a separate Product Owner decision. | Product Owner decision | EPIC-003, STORY-004, STORY-005 | Account identity, record attribution, ranking attribution, and account lifecycle criteria |
| BR-016 | AI labeling | AI players must be visibly identified as AI-controlled seats. | Seat display, gameplay | Humans can distinguish AI seats from human seats. | None currently identified. | Product Owner decision | STORY-001 | AI seat criteria |

## MVP Standard Euchre Rules

These rules define "standard Euchre" for EPIC-001. They are intentionally fixed for MVP and can be expanded or changed later through EPIC-004 house-rule configuration.

| Rule ID | Rule | MVP Decision |
| --- | --- | --- |
| SR-001 | Deck | Use a 24-card deck: 9, 10, J, Q, K, A in clubs, diamonds, hearts, and spades. |
| SR-002 | Seats and teams | Use 4 seats with 2 teams. Partners sit opposite each other. MVP has 1 human player and 3 AI players. |
| SR-003 | Dealer rotation | Dealer rotates one seat clockwise after each hand. Initial dealer may be random or assigned by implementation. |
| SR-004 | Deal | Deal 5 cards to each seat in Euchre-style batches of 2 and 3 cards, then turn up the top kitty card. |
| SR-005 | First trump round | Starting left of dealer, each player may pass or order up the turned-up suit as trump. If ordered up, the dealer picks up the turned-up card and discards one card. |
| SR-006 | Second trump round | If all players pass in the first round, starting left of dealer each player may name any suit other than the turned-up suit as trump or pass. |
| SR-007 | No stick the dealer | If all players pass in both trump rounds, the hand ends without scoring and the deal advances to the next dealer. Stick the dealer is not part of MVP. |
| SR-008 | Trump ranking | Trump ranks high to low: right bower, left bower, A, K, Q, 10, 9. |
| SR-009 | Left bower suit | The jack of the same color as trump counts as trump, not as its printed suit, for following suit and trick resolution. |
| SR-010 | Non-trump ranking | Non-trump suits rank high to low: A, K, Q, J, 10, 9, except the left bower is treated as trump. |
| SR-011 | Trick play | The player left of dealer leads the first trick. Each trick winner leads the next trick. |
| SR-012 | Follow suit | Players must follow the led suit when able. If unable, they may play any card. |
| SR-013 | Trick winner | The highest trump played wins the trick. If no trump is played, the highest card of the led suit wins. |
| SR-014 | Maker scoring | If the maker team wins 3 or 4 tricks, the maker team scores 1 point. If the maker team wins all 5 tricks, the maker team scores 2 points. |
| SR-015 | Euchre scoring | If the maker team wins fewer than 3 tricks, the defending team scores 2 points. |
| SR-016 | Going alone | The maker may choose to go alone when making trump. The maker's partner sits out that hand. |
| SR-017 | Loner scoring | If a lone maker wins all 5 tricks, the maker team scores 4 points. If the lone maker wins 3 or 4 tricks, the maker team scores 1 point. If the lone maker wins fewer than 3 tricks, the defending team scores 2 points. |
| SR-018 | Match target | The match ends when the first team reaches 10 or more points. |

## Candidate House Rules Needing Confirmation

These are candidates only for future scope. None are mandatory for EPIC-001.

| Candidate Rule | Description | MVP Status |
| --- | --- | --- |
| Stick the dealer / dealer screw | Dealer must choose trump if all other players pass. | Needs PO decision |
| Farmer's hand / no ace no face | A weak hand can be redealt or exchanged depending on local convention. | Needs PO decision |
| Going-alone variations | Variations to base going-alone behavior, such as restrictions, table permissions, or alternate scoring. Base going alone is included in MVP standard rules. | Future candidate |
| Defender alone | A defender may play alone against the maker. | Needs PO decision |
| Target score | Match ends at configurable score such as 10 or 11. MVP is fixed at 10. | Future candidate |
| Misdeal handling | Defines what happens when a deal is invalid or a player is dealt the wrong card count. | Needs PO decision |
| Scoring variations | Custom scoring for euchres, marches, and loners. | Future candidate |

## Rule Conflicts To Resolve

| Conflict ID | Conflict |
| --- | --- |
| RC-001 | Resolved 2026-05-25: rankings apply only to human players and AI-assisted games do not update human Elo rankings. |
| RC-002 | House rules can create incompatible combinations unless the configuration UI prevents them. |
| RC-003 | Resolved 2026-05-25: EPIC-003 ranked records require an account; MVP no-account local play remains unranked and separate. |
| RC-004 | Resolved 2026-05-25: EPIC-003 record and ranking visibility is configurable as Private or Public only, with Private as the default. |
| RC-006 | Resolved 2026-05-25: EPIC-003 Private players are hidden entirely from leaderboards. |
| RC-005 | Resolved 2026-05-25: EPIC-003 record aggregation uses completed eligible ranked games and the approved definitions in BR-031. |
| RC-007 | Resolved 2026-05-25: AI-assisted games appear in game history but do not update Elo or ranked aggregation. |
| RC-008 | Resolved 2026-05-25: incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo. |
| RC-009 | Resolved 2026-05-25: EPIC-003 account identity uses email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.32 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 account identity model: email sign-up, nickname display names, no duplicate emails, email or magic-link recovery, and soft deletion. |
| 0.1.31 | 2026-05-25 | Product Owner decision | Confirmed incomplete, abandoned, and disconnected games are no-contest and do not impact stats or Elo. |
| 0.1.30 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games appear in EPIC-003 game history but do not update Elo. |
| 0.1.29 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Private players are hidden entirely from leaderboards. |
| 0.1.28 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record aggregation rules for streaks, points for/against, euchres, loners, and partner history. |
| 0.1.27 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 privacy visibility options are Private and Public only, with Private as the default. |
| 0.1.26 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 Simple Standard Elo parameters: 1200 start, K=32, average teammate rating, no provisional state, and no floor. |
| 0.1.25 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record and ranking privacy is configurable and private by default. |
| 0.1.24 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 record fields: wins, losses, games played, streaks, points for/against, euchres, loners, and partner history. |
| 0.1.23 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 records are account-backed and cloud-persisted. |
| 0.1.22 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranked records require an account. |
| 0.1.21 | 2026-05-25 | Product Owner decision | Confirmed EPIC-003 ranking scope is all-time. |
| 0.1.20 | 2026-05-25 | Product Owner decision | Confirmed AI-assisted games do not update human Elo rankings for EPIC-003. |
| 0.1.19 | 2026-05-25 | Product Owner decision | Selected Elo as the EPIC-003 ranking formula. |
| 0.1.18 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 0.1.17 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 0.1.16 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 lightweight composite benchmark definition. |
| 0.1.15 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 scenario test catalog starts with bidding scenarios and expands over time. |
| 0.1.14 | 2026-05-25 | Product Owner decision | Clarified AI explanations and feedback should use non-intrusive progressive disclosure. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Confirmed AI labeling is required for EPIC-001 acceptance. |
| 0.1.13 | 2026-05-25 | Product Owner decision | Added tunable rules-based AI heuristic engine rule for EPIC-002. |
| 0.1.12 | 2026-05-25 | Product Owner decision | Deferred configurable AI personalities to future EPIC-006. |
| 0.1.11 | 2026-05-25 | Product Owner decision | Added AI decision explanation and player feedback rules for EPIC-002. |
| 0.1.10 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 AI quality is judged by simulation benchmarks. |
| 0.1.9 | 2026-05-25 | Product Owner decision | Confirmed EPIC-002 has one standard AI difficulty level. |
| 0.1.8 | 2026-05-25 | Product Owner decision | Confirmed MVP result display is match-complete screen only; local history is future scope. |
| 0.1.7 | 2026-05-25 | Product Owner decision | Defined MVP standard Euchre rules and deferred refinements to future iterations. |
| 0.1.6 | 2026-05-25 | Product Owner decision | Added MVP AI baseline rules for legal moves, basic trump/bidding, partner awareness, and no difficulty settings. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Confirmed MVP play does not require account creation or login. |
| 0.1.4 | 2026-05-25 | Product Owner decision | Confirmed MVP games end when the first team reaches 10 points. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Confirmed MVP games are unranked and ranking is deferred. |
| 0.1.2 | 2026-05-25 | Product Owner decision | Confirmed no mandatory house rules for MVP; future rules remain candidate scope. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Clarified MVP human-player rule as 1 local human with 3 AI seats. |
| 0.1.0 | 2026-05-25 | Product Owner conversation | Created initial business rules catalog. |
