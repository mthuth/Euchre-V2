# Product Epics

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic Index

| Epic ID | Title | Priority | Status | Summary |
| --- | --- | --- | --- | --- |
| EPIC-001 | Solo/Local Playable Euchre MVP | P1 | Stage Testing | Create the first playable local Euchre experience with 1 human player, AI-filled seats, standard rules, and unranked results. |
| EPIC-002 | Solo AI Player Quality | P1 | Exit Amigos | Improve AI behavior for solo/local play after the first playable MVP baseline exists. |
| EPIC-003 | Player Records and Ranking | P1 | UX & Tech Design | Persist email-account-backed private-by-default player records with approved stats, forever-retained game history, no-contest exclusions, and configurable-visibility all-time Elo rankings. |
| EPIC-004 | House Rule Configuration | P1 | Backlog | Allow players to configure common Euchre house rules before a game starts. |
| EPIC-005 | Multiplayer Table Experience | P1 | Backlog | Allow online table creation through invite links and lobby browsing, synchronized play, and handling of player departures. |
| EPIC-006 | AI Personalities | P3 | Backlog | Add configurable AI personalities or themed play styles after core solo AI quality is established. |
| EPIC-007 | Help and New Player Guidance | P3 | Backlog | Make rules help and gameplay guidance available when players need it without cluttering the core table. |

## EPIC-001: Solo/Local Playable Euchre MVP

- Status: Stage Testing
- Product Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-26
- Priority: P1
- Effort: 48 story points

### Business Goal

Deliver a playable solo/local Euchre game that works without real online multiplayer. The first MVP should allow a single human player to complete a full game with AI-filled seats, while keeping the rules engine and UI foundation ready for future 1 to 4 human online play.

### User or Stakeholder Groups

- Solo players.
- Product Owner and testers validating local gameplay.
- Players who want to see the result of completed local games.
- Casual players who want a straightforward standard Euchre game first.

### Problem or Opportunity

Euchre requires 4 seats, but the product should prove the full game loop before real online multiplayer is added. The first MVP should reduce delivery risk by validating local gameplay, AI-filled seats, standard scoring, unranked game results, and the core UI in a controlled solo/local experience.

### In Scope

- 4-seat Euchre table.
- 1 human player for solo/local play.
- 3 AI-filled seats.
- MVP AI baseline: legal moves always, basic trump/bidding logic, basic partner-aware play, and no difficulty settings.
- Core Euchre gameplay.
- Standard Euchre rules as defined in the Business Rules Catalog, with no configurable house rules required for MVP.
- Standard match length: first team to 10 points.
- Match-complete screen showing the unranked completed-game result.
- Responsive game UI.
- Local game setup and restart flow.
- No account or login required for MVP.
- Architecture and data model that do not block future online multiplayer.

### Out of Scope

- Real-money play.
- Native mobile apps.
- Real online multiplayer table creation and joining.
- Configurable house rules.
- Ranked records and ranking.
- Local game history beyond the match-complete screen.
- Account creation and login.
- Tournaments.
- Voice/video chat.
- Full social network features.

### Acceptance Criteria

- Given 1 human player starts a local game, when the game begins, then 3 AI players are seated and the game can proceed.
- Given a local game is in progress, when AI seats must act, then the AI players select legal actions and the game proceeds without human input for those seats.
- AI players must always choose legal moves.
- AI players must use basic trump and bidding logic.
- AI players must use basic partner-aware play.
- AI players must be visibly identified as AI-controlled seats.
- AI difficulty settings are not required for EPIC-001 acceptance.
- Given the first MVP is delivered, then real online multiplayer is not required for product acceptance of EPIC-001.
- The game must prevent illegal Euchre actions.
- The UI must show dealer, trump, score, current trick, active player, available actions, and game outcome.
- The system must show the completed local game result.
- The MVP must provide only a match-complete result screen; local history is not required for EPIC-001 acceptance.
- The game must end when a team reaches 10 points, and the completed-game result must show the final score.
- The player must be able to start and complete the MVP game without creating an account or logging in.
- Ranked records and player ranking are not required for EPIC-001 acceptance.
- The MVP must use standard Euchre rules; configurable house rules are not required for EPIC-001 acceptance.
- The MVP standard rules must cover deck, seating/teams, dealer rotation, deal, trump selection, bowers, follow-suit play, trick resolution, scoring, going alone, and first team to 10 points.
- The game must remain responsive and understandable on desktop and mobile browser sizes.

### Dependencies

- None currently identified for Ready for PI or development pickup.

### Effort Estimate

| Work Area | Effort |
| --- | --- |
| Repository scaffold and workspace tooling | 3 pts |
| Game engine domain, rules, legal actions, scoring, and match state | 19 pts |
| MVP AI baseline and local AI runner boundary | 8 pts |
| Local setup, table UI, AI turn orchestration, and match-complete flow | 13 pts |
| Full local flow end-to-end coverage | 5 pts |
| Total | 48 pts |

Estimate notes:

- Effort is story-point based and intended for PI planning.
- Estimate includes implementation and the expected automated test coverage needed before QA Testing.
- Future online multiplayer, persistence, ranking, configurable house rules, and richer EPIC-002 AI tuning are excluded.

### Risks and Assumptions

- AI quality remains a product risk, but the MVP baseline is confirmed as legal moves always, basic trump/bidding logic, basic partner-aware play, and no difficulty settings.
- House-rule configuration is deferred to EPIC-004 and should not block EPIC-001.
- Future multiplayer should not force a rewrite of the MVP rules engine or data model.
- Ranking is deferred to EPIC-003 and should not block EPIC-001.

### Linked Artifacts

- PRD: [Online Euchre Product Requirements](product-requirements.md)
- Backlog: [Product Backlog](backlog.md)
- BA requirements: [Requirements Analysis](../requirements/requirements-analysis.md)
- Business rules: [Business Rules Catalog](../requirements/business-rules.md)
- Traceability matrix: [Requirements Traceability Matrix](../requirements/traceability-matrix.md)
- UX brief: [UX Experience Brief](../ux/ux-experience-brief.md)
- Architecture brief: [Initial Architecture Brief](../architecture/initial-architecture-brief.md)
- QA strategy: [Initial Test Strategy](../qa/initial-test-strategy.md)
- QA test cases: [EPIC-001 Test Cases](../qa/epic-001-test-cases.md)
- QA readiness summary: [EPIC-001 QA Readiness Summary](../qa/epic-001-qa-readiness-summary.md)
- QA execution summary: [EPIC-001 Test Execution Summary](../qa/epic-001-test-execution-2026-05-25.md)
- Stage regression and E2E summary: [Stage Regression And End-To-End Execution Summary](../qa/stage-regression-e2e-execution-2026-05-26.md)
- Technical plan: [EPIC-001 Technical Implementation Plan](../technical/epic-001-technical-plan.md)

### Change History

| Date | Change |
| --- | --- |
| 2026-05-26 | QA ran stage regression, benchmark, build, and end-to-end testing for EPIC-001 and EPIC-002 with no defects. |
| 2026-05-26 | Product Owner accepted EPIC-001 in Exit Amigos and moved it to Stage Testing. |
| 2026-05-26 | Moved EPIC-001 to Exit Amigos after the full 62-case QA matrix passed with no defects. |
| 2026-05-25 | Added EPIC-001 QA test execution summary. |
| 2026-05-25 | Developer moved EPIC-001 from Ready for PI to Development and began workspace scaffolding. |
| 2026-05-25 | Estimated EPIC-001 at 48 story points and moved it from Entry Amigos to Ready for PI. |
| 2026-05-25 | Moved EPIC-001 from QA & Tech Details to Entry Amigos. |
| 2026-05-25 | Linked EPIC-001 QA readiness summary. |
| 2026-05-25 | Linked EPIC-001 QA test case set. |
| 2026-05-25 | Added Technical Lead implementation plan for EPIC-001. |
| 2026-05-25 | Moved EPIC-001 from UX & Tech Design to QA & Tech Details. |
| 2026-05-25 | Confirmed AI labeling is EPIC-001 acceptance criteria. |
| 2026-05-25 | Moved EPIC-001 from Discovery to UX & Tech Design. |
| 2026-05-25 | Confirmed MVP requires match-complete screen only; local history is deferred. |
| 2026-05-25 | Defined MVP standard Euchre rules and deferred refinements to future iterations. |
| 2026-05-25 | Confirmed MVP AI baseline: legal moves, basic trump/bidding, basic partner-aware play, no difficulty settings. |
| 2026-05-25 | Confirmed no account or login is required for MVP. |
| 2026-05-25 | Confirmed MVP standard match length is first team to 10 points. |
| 2026-05-25 | Confirmed no ranking for MVP; EPIC-001 uses unranked local results only. |
| 2026-05-25 | Confirmed no mandatory house rules for MVP; EPIC-001 uses standard Euchre rules only. |
| 2026-05-25 | Updated EPIC-001 to use solo/local testing first; moved real online multiplayer out of MVP acceptance. |
| 2026-05-25 | Created initial MVP epic from Product Owner conversation. |

## EPIC-002: Solo AI Player Quality

- Status: Exit Amigos
- Product Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-26
- Priority: P1
- Effort: 52 story points

### Business Goal

Improve AI quality for solo/local Euchre so a single human player can have a more enjoyable and credible game against and alongside AI players.

### User or Stakeholder Groups

- Solo players.
- Product Owner and testers evaluating AI quality.
- Future players who rely on AI seats when humans are not available.

### Problem or Opportunity

EPIC-001 defines the minimum AI baseline: legal moves always, basic trump/bidding logic, basic partner-aware play, and no difficulty settings. That is enough for the first playable MVP, but a better solo experience will require stronger decision-making and measurable tuning.

EPIC-002 focuses only on solo/local AI quality. Future multiplayer AI fill-in behavior is out of scope for this epic unless explicitly reprioritized.

EPIC-002 should provide one standard AI difficulty level. Easy, normal, hard, or other configurable difficulty levels are not part of this epic.

AI behavior should be transparent to the player. AI decisions must include explanations, and the player must be able to provide feedback on AI decisions. Explanations and feedback should be non-intrusive, using progressive disclosure rather than interrupting the game table.

AI personalities are deferred to a future epic.

AI decision-making should use a transparent rules-based heuristic engine that can be tuned over time. The core game rules engine determines legal actions; the AI heuristic engine chooses among those legal actions and records the reason for each choice.

### In Scope

- Improved AI decision-making for solo/local games.
- Better trump and bidding evaluation.
- Better card-play decisions by trick, suit, trump, score, and remaining cards.
- Stronger basic partner-aware behavior.
- Lightweight composite simulation benchmarks as the primary AI quality measurement.
- AI-vs-baseline win rate as the primary benchmark signal.
- Benchmark sample size of 5,000 simulated games per benchmark run.
- EPIC-001 MVP AI as the baseline AI version for comparison.
- Minimum 55% AI-vs-baseline win-rate target.
- Average points per hand as the secondary benchmark signal.
- Bidding scenario pass rate as the targeted benchmark signal.
- Fixed-seed regression checks as the benchmark guardrail.
- Scenario tests as supporting coverage for important AI decisions.
- Initial scenario test catalog focused on AI bidding and trump-selection decisions, with discard, leading, and trick-play scenarios added over time.
- Initial bidding scenario catalog: strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration.
- Tuning based on repeatable simulated solo/local games.
- Rules-based AI heuristic engine that can be tuned over time.
- One standard AI difficulty level.
- High-detail AI decision explanations for bidding, trump, discarding, leading, and card play that reference the applicable rules-engine rule or heuristic rule.
- Free-text player feedback capture on AI decisions.
- Non-intrusive explanation and feedback UI using a quiet decision-detail affordance or recent-action detail view.

### Out of Scope

- Multiplayer fill-in behavior.
- Online multiplayer synchronization.
- Human-vs-human table behavior.
- Ranking impact from AI games.
- Configurable house-rule-specific AI strategy.
- Multiple AI difficulty levels such as easy, normal, or hard.
- AI personalities or themed play styles.
- Automated learning or model retraining from player feedback unless later prioritized.
- Opaque black-box AI decision-making that cannot be inspected, explained, or tuned.
- Real-money, tournament, or public matchmaking AI behavior.

### Acceptance Criteria

- AI players must continue to choose only legal moves.
- AI bidding/trump decisions must improve beyond the EPIC-001 baseline using a documented, rules-based heuristic engine.
- AI card play must account for current trick context, trump, led suit, score, and basic team/partner context.
- AI heuristics must be tunable over time without changing core game legality rules.
- AI simulation benchmark results must identify the AI heuristic version or configuration being evaluated.
- AI behavior must be evaluated primarily through the lightweight composite simulation benchmark.
- Simulation benchmark definitions, sample sizes, and pass/fail thresholds must be documented before the epic is accepted.
- The EPIC-002 benchmark definition must use a lightweight composite model: primary minimum 55% AI-vs-baseline win rate over 5,000 simulated games against EPIC-001 MVP AI, secondary average points per hand, targeted bidding scenario pass rate, and fixed-seed regression guardrail.
- The initial repeatable scenario test catalog must cover important AI bidding and trump-selection decision cases: strong right-bower hand, weak off-suit hand, dealer pickup decision, second-round call, partner ordered up, and loner consideration.
- The scenario test catalog must be designed so discard, leading, and trick-play scenarios can be added over time without changing the benchmark strategy.
- Every AI decision must have a player-visible explanation or an accessible decision detail view.
- AI explanations must provide high-detail reasoning, identify the main reason for the decision, and reference the applicable rules-engine rule or heuristic rule, such as trump strength, following suit, protecting partner, taking a trick, saving trump, or score context.
- AI explanations must be available through progressive disclosure and must not interrupt play by default.
- The player must be able to submit free-text feedback on AI decisions.
- Feedback controls must be available from the relevant decision detail view rather than permanently occupying primary game-table space.
- Submitted feedback must be captured with enough context to review the AI decision later.
- EPIC-002 must not require online multiplayer support.
- EPIC-002 must provide one standard AI difficulty level.
- EPIC-002 must not include easy, normal, hard, or other configurable AI difficulty levels.
- EPIC-002 must not include configurable AI personalities or themed play styles.

### Dependencies

- EPIC-001 playable baseline.
- EPIC-001 game rules engine and standard rule implementation.
- EPIC-001 MVP AI baseline for benchmark comparison.
- Simulation benchmark harness.

### Risks and Assumptions

- AI can be legal but still feel weak, so the lightweight composite benchmark is the primary quality signal.
- Simulation benchmarks may miss specific card-play mistakes, so scenario tests still support targeted behavior coverage.
- Win rate alone can hide poor decision quality, so average points per hand, bidding scenario pass rate, and fixed-seed regression guardrails are included.
- The confirmed AI-vs-baseline win-rate target is 55% over 5,000 simulated games against EPIC-001 MVP AI.
- The first scenario catalog will intentionally be bidding-focused, so early non-bidding AI behavior must still be watched through simulation results and play review.
- Solo/local AI tuning may not transfer cleanly to future multiplayer fill-in behavior.
- AI improvements should stay explainable and testable rather than becoming opaque random behavior.
- AI tuning should change heuristic weights/rules, not the definition of legal game actions.
- Player feedback is a review signal, not an automatic AI-training mechanism unless later prioritized.
- A single standard AI difficulty may not satisfy all players, but configurable difficulty is deferred.
- AI personality design is deferred to a future epic and should not shape EPIC-002 acceptance.
- House-rule strategy is deferred until house-rule configuration exists.

### Linked Artifacts

- PRD: [Online Euchre Product Requirements](product-requirements.md)
- Backlog: [Product Backlog](backlog.md)
- BA requirements: [EPIC-002 Requirements Analysis](../requirements/requirements-analysis-epic-002.md)
- Business rules: [Business Rules Catalog](../requirements/business-rules.md)
- Traceability matrix: [EPIC-002 Requirements Traceability Matrix](../requirements/traceability-matrix-epic-002.md)
- UX brief: [EPIC-002 AI Quality UX Brief](../ux/epic-002-ai-quality-ux-brief.md)
- Architecture brief: [Initial Architecture Brief](../architecture/initial-architecture-brief.md)
- Solution architecture: [EPIC-002 Solo AI Player Quality Architecture](../architecture/epic-002-solo-ai-quality-architecture.md)
- QA strategy: [Initial Test Strategy](../qa/initial-test-strategy.md)
- EPIC-002 QA strategy: [EPIC-002 QA Strategy](../qa/epic-002-qa-strategy.md)
- QA test cases: [EPIC-002 Test Cases](../qa/epic-002-test-cases.md)
- QA readiness summary: [EPIC-002 QA Readiness Summary](../qa/epic-002-qa-readiness-summary.md)
- QA completion summary: [EPIC-002 QA Completion Summary](../qa/epic-002-qa-completion-summary.md)
- Stage regression and E2E summary: [Stage Regression And End-To-End Execution Summary](../qa/stage-regression-e2e-execution-2026-05-26.md)
- Technical plan: [EPIC-002 Technical Implementation Plan](../technical/epic-002-technical-plan.md)

### Change History

| Date | Change |
| --- | --- |
| 2026-05-26 | Corrected EPIC-002 from invalid Complete status to Exit Amigos after QA and Technical Lead evidence acceptance. |
| 2026-05-26 | QA refreshed EPIC-002 regression, benchmark, build, and end-to-end evidence during EPIC-001 stage testing. |
| 2026-05-26 | QA accepted EPIC-002 test, build, benchmark, and E2E evidence. |
| 2026-05-26 | Tech Lead accepted EPIC-002 implementation evidence, benchmark results, automated tests, and smoke verification. |
| 2026-05-25 | Developer moved EPIC-002 from Ready for PI to Development and started AI quality implementation. |
| 2026-05-25 | Moved EPIC-002 from Entry Amigos to Ready for PI after effort estimate, dependency, architecture, technical, and QA readiness cleanup. |
| 2026-05-25 | Marked EPIC-002 as dependent on EPIC-001 playable baseline, game rules engine, and MVP AI baseline. |
| 2026-05-25 | Estimated EPIC-002 at 52 story points and moved it from QA & Tech Details to Entry Amigos. |
| 2026-05-25 | Added EPIC-002 Technical Lead implementation plan and resolved technical handoff questions. |
| 2026-05-25 | Added EPIC-002 QA strategy, test cases, and QA readiness summary. |
| 2026-05-25 | Moved EPIC-002 from UX & Tech Design to QA & Tech Details after BA, UX, and architecture handoff artifacts were linked. |
| 2026-05-25 | Added EPIC-002 solution architecture artifact. |
| 2026-05-25 | Added EPIC-002 BA requirements, story breakdown, and traceability matrix. |
| 2026-05-25 | Linked EPIC-002 AI Quality UX Brief. |
| 2026-05-25 | Moved EPIC-002 from Backlog to UX & Tech Design. |
| 2026-05-25 | Confirmed EPIC-002 AI-vs-baseline win-rate target: 55% against EPIC-001 MVP AI over 5,000 simulated games. |
| 2026-05-25 | Confirmed EPIC-002 benchmark sample size, baseline AI version, initial bidding scenario catalog, free-text feedback, and high-detail rule-referenced explanations. |
| 2026-05-25 | Confirmed EPIC-002 uses a lightweight composite benchmark: win rate, average points per hand, bidding scenario pass rate, and fixed-seed regression guardrail. |
| 2026-05-25 | Confirmed the initial EPIC-002 scenario test catalog starts with bidding and expands over time. |
| 2026-05-25 | Confirmed AI decision heuristics should use a tunable rules-based engine. |
| 2026-05-25 | Confirmed AI explanation and feedback UI should use non-intrusive progressive disclosure. |
| 2026-05-25 | Deferred configurable AI personalities to a future epic. |
| 2026-05-25 | Confirmed AI must explain decisions and accept player feedback. |
| 2026-05-25 | Confirmed EPIC-002 AI quality will be judged by simulation benchmarks. |
| 2026-05-25 | Confirmed EPIC-002 has one standard AI difficulty level; no easy/normal/hard settings. |
| 2026-05-25 | Created EPIC-002 and scoped it to solo/local AI quality only. |

## EPIC-003: Player Records and Ranking

- Status: UX & Tech Design
- Product Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-26
- Priority: P1
- Effort: TBD

### Business Goal

Give competitive players a durable way to track their Euchre performance over time through account-backed records, private-by-default visibility, and all-time Elo rankings for verified all-human games.

### User or Stakeholder Groups

- Competitive players.
- Returning players who want to see historical performance.
- Players who want opt-in public rankings.
- Product Owner and testers validating ranked record integrity.

### Problem or Opportunity

The MVP proves local unranked play, but long-term retention depends on players being able to return, see progress, and compare themselves fairly. EPIC-003 adds the account, privacy, record, history, and ranking foundation needed for that competitive layer while keeping AI-assisted games visible but unranked.

### In Scope

- Account-backed, cloud-persisted records and ranking.
- Email sign-up and passwordless magic-link sign-in.
- Verified email before ranked games count.
- Unique 6 to 20 character nickname display names using normal keyboard characters, profanity filtering, and nickname updates.
- No duplicate emails.
- Magic-link account recovery.
- Soft deletion with immediate leaderboard removal, historical game anonymization, retained opponent and partner stats, 90-day recovery window, and hard-delete 6 months after soft deletion.
- Private/Public privacy settings, defaulting to Private.
- Record fields: wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history.
- Account game history retained forever.
- Completed AI-assisted games shown in game history as unranked or no Elo impact.
- No-contest handling for incomplete, abandoned, and disconnected games with no stats or Elo impact.
- All-time Elo using Simple Standard parameters: 1200 starting rating, K-factor 32, team rating as average of both teammates, no provisional state, and no rating floor.
- Ranked eligibility requiring all 4 seats to be authenticated human accounts.
- Full paginated leaderboards.
- Equal-Elo tie-breaking by older current-Elo timestamp first.
- Public profiles showing Elo, approved record fields, and game history.
- Records and rankings reachable from profile, leaderboard, and match-complete screen links.
- Lightweight audit-first relational persistence with append-only game, audit, and ranking calculation event logs.

### Out of Scope

- MVP local-only ranking or local persistent history.
- Elo updates for AI-assisted games.
- Leaderboard rank assignment or display for Private accounts.
- Public partner-history display.
- Repeated-game limits, resignation penalties, suspicious Elo farming detection, or other abuse/fairness controls.
- Legal retention, user data export, compliance behavior, and permanent erasure policy design.
- Support/admin game-history inspection tooling and access policy.
- Multiplayer table creation, reconnect behavior, and real-time play.

### Acceptance Criteria

- Given a player creates an account, when they provide an email address, then the system prevents duplicate active email accounts.
- Given a player signs in or recovers an account, when they request access, then the system uses a passwordless magic link.
- Given a player chooses or updates a nickname, when the nickname is saved, then it must be unique, 6 to 20 characters, use normal keyboard characters, and pass profanity filtering.
- Given a player's email is unverified, when a game completes, then that player's ranked records and Elo are not updated.
- Given a completed game has any AI, guest, local-only, or unauthenticated seat, when ranking eligibility is evaluated, then ranked records and Elo are not updated.
- Given a completed game has 4 authenticated human accounts with verified emails, when the game completes, then eligible ranked records and Elo are updated.
- Given Elo is updated, when the calculation runs, then it uses starting rating 1200, K-factor 32, average teammate team rating, no provisional state, and no rating floor.
- Given a completed AI-assisted game exists, when the player views game history, then the game appears as unranked or no Elo impact.
- Given a game is incomplete, abandoned, or disconnected, when it is recorded, then it is marked no-contest and does not change wins, losses, games played, streaks, points, euchres, loners, partner history, or Elo.
- Given a player opens their record, when record data is visible to them, then wins, losses, games played, streaks, points for, points against, euchres, loners, and partner history are available.
- Given a player has not changed privacy, when records or rankings are evaluated for public display, then the player is Private by default.
- Given a player is Private, when leaderboards are queried, then the player is hidden entirely and does not receive or display a leaderboard rank.
- Given a player is Public, when their profile is viewed, then Elo, approved record fields, and game history are visible, and partner history is not visible.
- Given the leaderboard has more results than fit on one page, when a player pages through it, then the full eligible Public ranked list is reachable.
- Given two Public players have the same Elo, when the leaderboard orders them, then the player with the older current-Elo timestamp appears first.
- Given a player soft-deletes their account, when public visibility is evaluated, then the account is removed from leaderboards immediately and hidden from public profile display.
- Given a soft-deleted account appears in historical games, when game history is displayed, then the deleted account is anonymized while opponent and partner stats remain intact.
- Given a soft-deleted account is within the recovery window, when recovery is requested, then the account can be recovered for 90 days.
- Given a soft-deleted account reaches the hard-delete threshold, when hard deletion runs, then hard delete occurs 6 months after soft deletion.
- Given a record, ranking, privacy, no-contest, soft-delete, hard-delete, or ranked-seat validation event occurs, when persistence is written, then relational product records and append-only audit/event evidence are stored.

### Dependencies

- EPIC-001 and EPIC-002 gameplay outcomes provide reliable completed-game and AI-assisted game result data.
- Account identity and cloud persistence architecture.
- Privacy enforcement at service, query, and API boundaries.
- Ranked-seat validation and audit event schema.

### Risks and Assumptions

- Ranking fairness is intentionally lightweight for this epic; abuse and farming controls are deferred.
- Privacy leakage is a high product risk because Private is the default and Private players must be omitted entirely from leaderboards.
- Elo and record updates must be reproducible from persisted evidence or stored with enough calculation detail to debug disputes.
- Forever game-history retention may need future legal/export/compliance refinement.
- Support/admin inspection tooling is not part of this epic even though audit evidence is captured.
- Account and ranking design should not force a rewrite when multiplayer EPIC-005 is designed.

### Linked Artifacts

- PRD: [Online Euchre Product Requirements](product-requirements.md)
- Backlog: [Product Backlog](backlog.md)
- BA requirements: [Requirements Analysis](../requirements/requirements-analysis.md)
- Business rules: [Business Rules Catalog](../requirements/business-rules.md)
- Traceability matrix: [Requirements Traceability Matrix](../requirements/traceability-matrix.md)
- UX brief: [UX Experience Brief](../ux/ux-experience-brief.md)
- Architecture brief: [Initial Architecture Brief](../architecture/initial-architecture-brief.md)
- Persistence ADR: [ADR-004 EPIC-003 Persistence And Audit Model](../architecture/adrs/adr-004-epic-003-persistence-and-audit-model.md)
- QA strategy: [Initial Test Strategy](../qa/initial-test-strategy.md)

### Change History

| Date | Change |
| --- | --- |
| 2026-05-26 | Moved EPIC-003 from Backlog to UX & Tech Design after Product Owner decisions were resolved. |
| 2026-05-26 | Accepted lightweight audit-first relational persistence with append-only event logs. |
| 2026-05-26 | Confirmed leaderboard tie-breaking, records/ranking entry points, soft-delete recovery window, hard-delete timing, and future-epic legal/support deferrals. |
| 2026-05-25 | Confirmed account, privacy, record, game-history, no-contest, AI-assisted history, and Elo ranking rules. |
| 2026-05-25 | Created future player records and ranking epic from Product Owner conversation. |

## EPIC-007: Help and New Player Guidance

- Status: Backlog
- Product Owner: Product Owner
- Created: 2026-05-25
- Last updated: 2026-05-25
- Priority: P3

### Business Goal

Make Euchre help available when players need it, while keeping the core game table focused for players who already know the game.

### User or Stakeholder Groups

- New Euchre players.
- Casual players who need occasional rule reminders.
- Experienced players who do not want forced tutorials or clutter.

### Problem or Opportunity

The MVP should stay focused on playable solo/local Euchre. Newer players may still need help understanding bidding, trump, following suit, scoring, and going alone, but that guidance should be optional and future-scoped rather than blocking EPIC-001.

### In Scope

- Optional help access from the game experience.
- Player-friendly explanations of core Euchre concepts.
- Contextual guidance for common confusing moments.
- Non-intrusive help patterns that do not interrupt experienced players by default.

### Out of Scope

- Required tutorial completion before play.
- Blocking EPIC-001 MVP acceptance on full help content.
- AI decision explanation and feedback, which belong to EPIC-002.

### Acceptance Criteria

- Help is available when needed without leaving or losing the current game state.
- Help explains core Euchre rules and common actions in plain language.
- Help is optional and does not interrupt experienced players by default.
- Help design avoids cluttering the primary game table.

### Dependencies

- EPIC-001 core game flow and UI foundation.

### Change History

| Date | Change |
| --- | --- |
| 2026-05-25 | Created future help epic from UXQ-003 Product Owner decision. |
