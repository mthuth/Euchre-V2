# EPIC-001 Test Cases

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: QA / Test Engineer
- Created: 2026-05-25
- Last updated: 2026-05-26

## Epic

- Epic ID: EPIC-001
- Epic status: Stage Testing
- Epic link: [Solo/Local Playable Euchre MVP](../product/epics.md#epic-001-sololocal-playable-euchre-mvp)
- Requirements link: [Requirements Analysis](../requirements/requirements-analysis.md)
- Business rules link: [Business Rules Catalog](../requirements/business-rules.md)
- Traceability matrix link: [Requirements Traceability Matrix](../requirements/traceability-matrix.md)
- Test strategy link: [Initial Test Strategy](initial-test-strategy.md)

## Purpose

This test case set defines EPIC-001 QA coverage for the solo/local playable Euchre MVP. It covers product acceptance criteria, BA requirements, MVP standard Euchre rules, UI expectations, AI baseline behavior, deferred-scope safeguards, regression candidates, and end-to-end candidates.

## Test Data Conventions

| Test Data ID | Description |
| --- | --- |
| TD-LOCAL-001 | Local solo player starts a new standard-rules match with no account, no login, and no remote players. |
| TD-SEATS-001 | Four seats in clockwise order: Seat 1 Human, Seat 2 AI, Seat 3 AI, Seat 4 AI. Seat 1 and Seat 3 are partners; Seat 2 and Seat 4 are partners. |
| TD-DECK-001 | Standard 24-card Euchre deck: 9, 10, J, Q, K, A in clubs, diamonds, hearts, and spades. |
| TD-BID-STRONG-001 | AI hand with multiple high cards in the up-card suit, including at least one bower or ace, used to validate basic non-random trump interest. |
| TD-BID-WEAK-001 | AI hand with no bowers, no ace in candidate trump, and weak off-suit cards, used to validate basic pass behavior. |
| TD-TRICK-FOLLOW-001 | Human hand contains at least one card of the led suit and at least one off-suit card. |
| TD-TRICK-VOID-001 | Human hand contains no cards of the led suit and contains at least one trump card. |
| TD-BOWER-001 | Hearts trump, J hearts as right bower, J diamonds as left bower, plus comparable trump and non-trump cards. |
| TD-SCORE-001 | Known completed-hand fixtures for maker 3 tricks, maker 5 tricks, maker euchred, lone maker 5 tricks, lone maker 3 or 4 tricks, and lone maker euchred. |
| TD-MATCH-001 | Match score fixtures at 8-8, 9-8, 9-9, 10-8, and 11-9. |
| TD-AI-PARTNER-001 | AI card-play fixture where AI's partner is currently winning the trick and the AI has at least one legal low-value alternative that does not overtake partner. |
| TD-VIEWPORT-001 | Desktop viewport at 1440 x 900. |
| TD-VIEWPORT-002 | Landscape mobile viewport at 844 x 390. |

## Assumptions To Validate

| Assumption ID | Assumption | Related Tests |
| --- | --- | --- |
| QA-A-001 | "Basic trump and bidding logic" can be minimally tested by verifying that AI decisions are legal, deterministic for a seeded scenario, favor materially strong trump holdings, and pass materially weak holdings. Advanced bidding strength belongs to EPIC-002. | E1-TC-046, E1-TC-047 |
| QA-A-002 | "Basic partner-aware play" can be minimally tested by verifying that AI does not unnecessarily overtake a partner's currently winning trick when it has a legal low-value alternative. Advanced partnership strategy belongs to EPIC-002. | E1-TC-048 |
| QA-A-003 | If all players pass both trump rounds, the hand ends without scoring and the deal advances because stick-the-dealer is out of MVP scope. | E1-TC-018, E1-TC-019 |
| QA-A-004 | Implementation may assign or randomize the initial dealer, but dealer rotation after each hand must be clockwise. | E1-TC-012 |

## Test Cases

### Setup, Scope, And Local Play

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-001 | EPIC-001 | STORY-001 | E1-AC-14 | Start local game without account or login | App is loaded in a fresh unauthenticated browser session. | TD-LOCAL-001 | Open app; start a local game. | Player can start the MVP game without sign-up, login, or identity gate. | E2E | P1 | Yes | Yes | Yes | QA |
| E1-TC-002 | EPIC-001 | STORY-001 | E1-AC-01, E1-AC-17 | Create exactly four table seats | Local game start is available. | TD-SEATS-001 | Start local game; inspect table seats. | Table has exactly 4 occupied seats. | Integration | P1 | Yes | Yes | Yes | QA |
| E1-TC-003 | EPIC-001 | STORY-001 | E1-AC-01, E1-AC-06 | Seat one human and three visibly labeled AI players | Local game has just started. | TD-SEATS-001 | Start local game; inspect all seat labels. | One seat is the human player and 3 seats are visibly identified as AI-controlled. | E2E | P1 | Yes | Yes | Yes | QA |
| E1-TC-004 | EPIC-001 | STORY-001 | E1-AC-08 | Start MVP without online multiplayer dependency | App is loaded with network multiplayer unavailable or disabled. | TD-LOCAL-001 | Start local game; proceed to first player decision. | Game does not require online table creation, invite link, lobby browsing, or remote player join. | Integration | P1 | Yes | Yes | Yes | QA |
| E1-TC-005 | EPIC-001 | STORY-001 | E1-AC-07 | Do not require AI difficulty selection | App is on local setup flow. | TD-LOCAL-001 | Review setup controls; start game without choosing AI difficulty. | Game starts without requiring easy, normal, hard, or other AI difficulty selection. | UI | P2 | Yes | Yes | No | QA |
| E1-TC-006 | EPIC-001 | STORY-002 | E1-AC-16 | Do not require house-rule configuration for MVP | App is on local setup flow. | TD-LOCAL-001 | Review setup controls; start standard game. | Game starts using standard rules without a mandatory house-rule selection step. | UI | P1 | Yes | Yes | Yes | QA |
| E1-TC-007 | EPIC-001 | STORY-004, STORY-005 | E1-AC-12, E1-AC-15 | Keep persistent records and ranking out of MVP result flow | Match-complete screen is available. | TD-MATCH-001 | Complete a match; review result screen. | Result is unranked; no ranking calculation, leaderboard, persistent history, or record update is required for EPIC-001. | UI | P2 | Yes | Yes | No | QA |
| E1-TC-008 | EPIC-001 | STORY-004 | E1-AC-11 | Restart local game from match-complete result | Match-complete screen is available. | TD-MATCH-001 | Select restart or start another local game. | Player can start a new local MVP game after reviewing the completed-game result. | E2E | P2 | Yes | Yes | Yes | QA |

### Deck, Deal, Dealer, And Trump Selection

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-009 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Build standard 24-card deck | Rules engine can create a deck. | TD-DECK-001 | Create deck; inspect card ranks and suits. | Deck contains exactly 24 unique cards: 9, 10, J, Q, K, A in 4 suits. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-010 | EPIC-001 | STORY-003 | E1-AC-17 | Deal five cards to each seat and turn up kitty card | New hand starts. | TD-DECK-001, TD-SEATS-001 | Deal a hand; inspect hand sizes and up-card. | Each seat has 5 cards and one kitty card is turned up for trump selection. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-011 | EPIC-001 | STORY-003 | E1-AC-17 | Deal in Euchre-style 2 and 3 card batches | Deal sequence is instrumented or observable in engine test. | TD-DECK-001, TD-SEATS-001 | Deal a hand; inspect deal batches by seat. | Cards are dealt in Euchre-style batches of 2 and 3 cards, ending with 5 cards per player. | Unit | P2 | Yes | Yes | No | QA |
| E1-TC-012 | EPIC-001 | STORY-003 | E1-AC-17 | Rotate dealer clockwise after each hand | A hand completes or passes out. | TD-SEATS-001 | Complete or pass out a hand; start next hand. | Dealer advances one seat clockwise after the hand. Initial dealer may be assigned or random. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-013 | EPIC-001 | STORY-003 | E1-AC-17 | Start first trump round left of dealer | New hand has an up-card. | TD-SEATS-001 | Begin first trump round. | First bidding action is offered to the player left of dealer, then proceeds clockwise. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-014 | EPIC-001 | STORY-003 | E1-AC-17 | Order up turned-up suit in first trump round | First trump round is active. | TD-BID-STRONG-001 | A player orders up the turned-up suit. | Turned-up suit becomes trump, maker is recorded, and dealer must pick up the up-card. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-015 | EPIC-001 | STORY-003 | E1-AC-17 | Dealer discards after being ordered up | Dealer has picked up up-card. | TD-BID-STRONG-001 | Dealer selects one discard. | Dealer returns to 5 cards and discarded card is removed from active hand play. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-016 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-17 | Block invalid dealer discard | Dealer discard is pending. | TD-BID-STRONG-001 | Attempt to discard a card not in dealer hand or attempt to skip required discard. | Invalid discard is blocked and hand state remains valid. | Negative | P1 | Yes | Yes | No | QA |
| E1-TC-017 | EPIC-001 | STORY-003 | E1-AC-17 | Begin second trump round after all first-round passes | All players pass first trump round. | TD-BID-WEAK-001 | Pass with all players in first round. | Second trump round starts left of dealer. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-018 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-16, E1-AC-17 | Prevent second-round selection of turned-up suit | Second trump round is active. | TD-BID-WEAK-001 | Attempt to name the turned-up suit as trump. | Turned-up suit cannot be selected in second round; valid alternate suits and pass remain available. | Negative | P1 | Yes | Yes | No | QA |
| E1-TC-019 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Pass out hand after both trump rounds pass | All players pass first and second trump rounds. | TD-BID-WEAK-001 | Pass with all players in both trump rounds. | Hand ends without scoring and deal advances to next dealer; stick-the-dealer is not applied. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-020 | EPIC-001 | STORY-003 | E1-AC-17 | Support going alone when making trump | Player or AI makes trump. | TD-BID-STRONG-001 | Select go-alone option while making trump. | Maker is marked alone and maker's partner sits out the hand. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-021 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-17 | Block invalid go-alone action by non-maker | Trump has been made by another player. | TD-BID-STRONG-001 | Non-maker attempts to choose going alone. | Invalid go-alone action is blocked and hand state remains valid. | Negative | P1 | Yes | Yes | No | QA |

### Bowers, Trick Play, And Legal Actions

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-022 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Rank right bower as highest trump | Trump is set. | TD-BOWER-001 | Compare J hearts to all other hearts-trump cards. | Right bower outranks all other trump cards. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-023 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Treat left bower as trump | Trump is hearts. | TD-BOWER-001 | Evaluate J diamonds effective suit and rank. | J diamonds counts as hearts trump, not diamonds, and ranks below right bower and above ace trump. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-024 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-17 | Require left bower when trump is led | Trump is hearts and player holds J diamonds. | TD-BOWER-001 | Lead hearts; attempt to play off-suit while holding J diamonds. | Off-suit play is blocked because left bower is treated as trump for following suit. | Negative | P1 | Yes | Yes | No | QA |
| E1-TC-025 | EPIC-001 | STORY-003 | E1-AC-17 | Do not treat left bower as printed suit for follow-suit | Trump is hearts and diamonds are led. | TD-BOWER-001 | Player holds only J diamonds from printed diamonds; attempt to play a non-diamond. | Player is not forced to play J diamonds because it is trump, not diamonds. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-026 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Rank non-trump cards correctly | A non-trump suit is led and no trump is played. | TD-DECK-001 | Compare A, K, Q, J, 10, 9 in led non-trump suit. | Non-trump cards rank A, K, Q, J, 10, 9, except left bower belongs to trump. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-027 | EPIC-001 | STORY-003 | E1-AC-17 | Lead first trick from left of dealer | Trump selection and dealer discard are complete. | TD-SEATS-001 | Begin first trick. | Player left of dealer is active leader for the first trick. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-028 | EPIC-001 | STORY-003 | E1-AC-17 | Trick winner leads next trick | A trick has completed. | TD-TRICK-FOLLOW-001 | Resolve trick; start next trick. | Winner of the completed trick becomes active leader for the next trick. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-029 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-17 | Enforce follow-suit when player can follow | Led suit is present in human hand. | TD-TRICK-FOLLOW-001 | Attempt to play an off-suit card while holding led suit. | Illegal card play is blocked; legal led-suit cards remain playable. | Negative | P1 | Yes | Yes | Yes | QA |
| E1-TC-030 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-17 | Allow any card when player is void in led suit | Led suit is absent from human hand. | TD-TRICK-VOID-001 | Attempt to play trump or other off-suit card. | Off-suit card play is allowed because player cannot follow suit. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-031 | EPIC-001 | STORY-003 | E1-AC-17 | Highest trump wins trick | Trick contains at least one trump card. | TD-BOWER-001 | Play trick with led suit and trump cards; resolve trick. | Highest trump card wins regardless of led suit. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-032 | EPIC-001 | STORY-003 | E1-AC-17 | Highest led-suit card wins when no trump is played | Trick contains led-suit and off-suit non-trump cards only. | TD-DECK-001 | Play trick; resolve trick. | Highest card of the led suit wins; off-suit non-trump cards cannot win. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-033 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-10 | Show invalid action feedback without corrupting state | Game table is active and an illegal action can be attempted through test harness or UI. | TD-TRICK-FOLLOW-001 | Attempt illegal card play; inspect message and game state. | Action is blocked, clear feedback is shown, active player and hand state remain unchanged. | Negative | P1 | Yes | Yes | Yes | QA |

### Scoring And Match Completion

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-034 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score maker 3 or 4 tricks as 1 point | Hand is complete and maker team took 3 or 4 tricks. | TD-SCORE-001 | Resolve hand scoring. | Maker team receives 1 point. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-035 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score maker sweep as 2 points | Hand is complete and maker team took all 5 tricks without going alone. | TD-SCORE-001 | Resolve hand scoring. | Maker team receives 2 points. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-036 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score euchre as 2 defender points | Hand is complete and maker team took fewer than 3 tricks. | TD-SCORE-001 | Resolve hand scoring. | Defending team receives 2 points. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-037 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score lone maker sweep as 4 points | Lone maker hand is complete and maker took all 5 tricks. | TD-SCORE-001 | Resolve hand scoring. | Maker team receives 4 points. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-038 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score lone maker 3 or 4 tricks as 1 point | Lone maker hand is complete and maker took 3 or 4 tricks. | TD-SCORE-001 | Resolve hand scoring. | Maker team receives 1 point. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-039 | EPIC-001 | STORY-003 | E1-AC-16, E1-AC-17 | Score lone maker euchre as 2 defender points | Lone maker hand is complete and maker took fewer than 3 tricks. | TD-SCORE-001 | Resolve hand scoring. | Defending team receives 2 points. | Unit | P1 | Yes | Yes | No | QA |
| E1-TC-040 | EPIC-001 | STORY-003 | E1-AC-13, E1-AC-17 | Continue match below target score | Hand scoring leaves both teams below 10. | TD-MATCH-001 | Apply score resulting in 9-9 or lower. | Match remains in progress and next hand can begin. | Boundary | P1 | Yes | Yes | No | QA |
| E1-TC-041 | EPIC-001 | STORY-003, STORY-004 | E1-AC-11, E1-AC-13 | End match exactly at 10 points | Hand scoring gives one team exactly 10 points. | TD-MATCH-001 | Apply score resulting in 10 points. | Match ends and completed-game result shows final score. | Boundary | P1 | Yes | Yes | Yes | QA |
| E1-TC-042 | EPIC-001 | STORY-003, STORY-004 | E1-AC-11, E1-AC-13 | End match when team exceeds 10 points | Hand scoring gives one team more than 10 points. | TD-MATCH-001 | Apply score resulting in 11 or more points. | Match ends and completed-game result shows final score. | Boundary | P1 | Yes | Yes | Yes | QA |
| E1-TC-043 | EPIC-001 | STORY-004 | E1-AC-11, E1-AC-12, E1-AC-15 | Show unranked completed local game result details | Match has ended. | TD-MATCH-001 | Review match-complete screen. | Screen shows winner, loser, final score, participating players, AI seats, standard MVP rule set, completion time, and unranked outcome. | UI | P1 | Yes | Yes | Yes | QA |

### AI Baseline

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-044 | EPIC-001 | STORY-001, STORY-003 | E1-AC-02 | AI acts automatically when it is AI turn | Local game is in progress and active player is AI. | TD-SEATS-001 | Wait for AI turn resolution. | AI selects an action without human input and game proceeds to the next state. | Integration | P1 | Yes | Yes | Yes | QA |
| E1-TC-045 | EPIC-001 | STORY-001, STORY-003 | E1-AC-02, E1-AC-03 | AI actions are always from legal action set | AI bidding, discard, lead, and card-play turns are available. | TD-SEATS-001, TD-TRICK-FOLLOW-001 | For each AI action type, capture legal action list and selected AI action. | Selected AI action is included in the game engine's legal actions for that state. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-046 | EPIC-001 | STORY-001, STORY-003 | E1-AC-04 | AI shows basic trump interest with strong trump hand | Seeded AI bidding scenario is active. | TD-BID-STRONG-001 | Run AI bidding decision. | AI legally orders up or names trump in the strong-trump fixture. Assumption QA-A-001 defines this as MVP baseline evidence. | Scenario | P1 | Yes | Yes | No | QA |
| E1-TC-047 | EPIC-001 | STORY-001, STORY-003 | E1-AC-04 | AI passes weak trump hand | Seeded AI bidding scenario is active. | TD-BID-WEAK-001 | Run AI bidding decision. | AI legally passes in the weak-hand fixture. Assumption QA-A-001 defines this as MVP baseline evidence. | Scenario | P2 | Yes | Yes | No | QA |
| E1-TC-048 | EPIC-001 | STORY-001, STORY-003 | E1-AC-05 | AI avoids unnecessary partner overtake | Partner is currently winning trick and AI has a legal low-value alternative. | TD-AI-PARTNER-001 | Run AI card-play decision. | AI chooses a legal non-overtaking card when no immediate trick-taking need exists. Assumption QA-A-002 defines this as MVP baseline evidence. | Scenario | P2 | Yes | Yes | No | QA |
| E1-TC-049 | EPIC-001 | STORY-001, STORY-003 | E1-AC-03, E1-AC-09 | AI cannot bypass human legal-action enforcement | AI engine receives legal actions from game engine boundary. | TD-TRICK-FOLLOW-001 | Give AI a state where illegal off-suit card exists but follow-suit is required. | AI selected action is legal; AI cannot mutate state through an illegal action. | Integration | P1 | Yes | Yes | No | QA |
| E1-TC-050 | EPIC-001 | STORY-001, STORY-003 | E1-AC-02, E1-AC-10 | AI action pacing keeps play understandable | AI turn occurs during game table play. | TD-SEATS-001 | Observe AI action transition and recent result. | AI turn proceeds without human input and the resulting action is visible long enough for the player to understand what happened. | UI | P2 | Partial | Yes | Yes | QA |

### Game Table UI, Responsive Behavior, And Accessibility

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-051 | EPIC-001 | STORY-003 | E1-AC-10 | Show core game-state information | Game table is active. | TD-SEATS-001 | Inspect game table. | UI shows dealer, trump, score, current trick, active player, available actions, and game outcome area. | UI | P1 | Yes | Yes | Yes | QA |
| E1-TC-052 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-10 | Enable only currently legal human actions | Human decision is active. | TD-TRICK-FOLLOW-001 | Compare displayed actions to game engine legal actions. | Legal actions are available; illegal actions are disabled, hidden, or blocked with clear feedback. | Integration | P1 | Yes | Yes | Yes | QA |
| E1-TC-053 | EPIC-001 | STORY-003 | E1-AC-10 | Show trick winner and recent result | Trick has just resolved. | TD-TRICK-FOLLOW-001 | Complete a trick; inspect UI. | Trick winner or recent result is visible and score/trick state updates correctly. | UI | P1 | Yes | Yes | Yes | QA |
| E1-TC-054 | EPIC-001 | STORY-003 | E1-AC-18 | Preserve layout on desktop viewport | Game table is active. | TD-VIEWPORT-001 | Set desktop viewport; inspect all critical table areas. | Critical game-state information and available actions are visible, understandable, and not overlapping. | Responsive | P1 | Yes | Yes | Yes | QA |
| E1-TC-055 | EPIC-001 | STORY-003 | E1-AC-18 | Preserve layout on landscape mobile viewport | Game table is active. | TD-VIEWPORT-002 | Set landscape mobile viewport; inspect all critical table areas. | Critical game-state information and available actions remain visible, understandable, and usable. | Responsive | P1 | Yes | Yes | Yes | QA |
| E1-TC-056 | EPIC-001 | STORY-003 | E1-AC-18 | Keep mobile touch targets usable | Game table is active on landscape mobile viewport. | TD-VIEWPORT-002 | Inspect and use primary action controls and cards. | Touch targets are large enough to use reliably and do not overlap adjacent controls. | Accessibility | P2 | Partial | Yes | Yes | QA |
| E1-TC-057 | EPIC-001 | STORY-003 | E1-AC-18 | Do not rely only on suit color | Game table displays cards and trump context. | TD-BOWER-001 | Inspect card labels, suits, and trump indicators. | Cards and game state are understandable through labels/symbols/text, not color alone. | Accessibility | P2 | Partial | Yes | No | QA |
| E1-TC-058 | EPIC-001 | STORY-003 | E1-AC-18 | Provide readable prompts for current turn | Human bidding or play decision is active. | TD-SEATS-001 | Inspect active-player prompt and available action controls. | Prompt clearly identifies whose turn it is and what the player can do. | Accessibility | P1 | Yes | Yes | Yes | QA |

### End-To-End And Regression

| Test Case ID | Epic | Story | AC | Title | Preconditions | Test Data | Steps | Expected Result | Test Type | Priority | Automation Candidate | Regression Candidate | E2E Candidate | Owner |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| E1-TC-059 | EPIC-001 | STORY-001, STORY-003, STORY-004 | E1-AC-01, E1-AC-02, E1-AC-11, E1-AC-13, E1-AC-14 | Complete full local MVP match from fresh session | App is loaded in fresh unauthenticated browser session. | TD-LOCAL-001, TD-MATCH-001 | Start local game; play legal human actions; allow AI actions; continue until a team reaches 10. | Full match completes without account, with 1 human and 3 AI seats, and shows completed local game result. | E2E | P1 | Yes | Yes | Yes | QA |
| E1-TC-060 | EPIC-001 | STORY-003 | E1-AC-09, E1-AC-16, E1-AC-17 | Run standard rules regression suite | Rules engine test harness is available. | TD-DECK-001, TD-BOWER-001, TD-SCORE-001 | Run unit and scenario tests for deck, deal, trump, bowers, follow-suit, trick resolution, scoring, going alone, and match target. | All standard MVP rule tests pass. | Regression | P1 | Yes | Yes | No | QA |
| E1-TC-061 | EPIC-001 | STORY-001, STORY-003 | E1-AC-02, E1-AC-03, E1-AC-04, E1-AC-05 | Run AI legality baseline regression suite | AI and rules-engine test harness is available. | TD-BID-STRONG-001, TD-BID-WEAK-001, TD-AI-PARTNER-001 | Run AI legal-action, basic bidding, and basic partner-aware scenarios. | AI always selects legal actions and satisfies MVP baseline scenarios or any unresolved assumptions are flagged before acceptance. | Regression | P1 | Yes | Yes | No | QA |
| E1-TC-062 | EPIC-001 | STORY-003, STORY-004 | E1-AC-10, E1-AC-11, E1-AC-18 | Run game table visual regression smoke test | Playable UI is available. | TD-VIEWPORT-001, TD-VIEWPORT-002 | Capture desktop and landscape mobile game table and match-complete screenshots. | Screens show required game state and result information without overlap or hidden critical controls. | Regression | P1 | Yes | Yes | Yes | QA |

## Acceptance Criteria Coverage Matrix

| Acceptance Criterion | Related Test Cases | Coverage Status | Known Gaps |
| --- | --- | --- | --- |
| E1-AC-01 | E1-TC-002, E1-TC-003, E1-TC-059 | Covered | None. |
| E1-AC-02 | E1-TC-044, E1-TC-045, E1-TC-050, E1-TC-059, E1-TC-061 | Covered | None. |
| E1-AC-03 | E1-TC-045, E1-TC-049, E1-TC-061 | Covered | None. |
| E1-AC-04 | E1-TC-046, E1-TC-047, E1-TC-061 | Covered | Current basic bidding assumption fixtures are accepted for EPIC-001 development pickup. |
| E1-AC-05 | E1-TC-048, E1-TC-061 | Covered | Current basic partner-aware assumption fixture is accepted for EPIC-001 development pickup. |
| E1-AC-06 | E1-TC-003 | Covered | None. |
| E1-AC-07 | E1-TC-005 | Covered | None. |
| E1-AC-08 | E1-TC-004 | Covered | None. |
| E1-AC-09 | E1-TC-016, E1-TC-018, E1-TC-021, E1-TC-024, E1-TC-029, E1-TC-033, E1-TC-052, E1-TC-060 | Covered | None. |
| E1-AC-10 | E1-TC-050, E1-TC-051, E1-TC-052, E1-TC-053, E1-TC-058, E1-TC-062 | Covered | None. |
| E1-AC-11 | E1-TC-008, E1-TC-041, E1-TC-042, E1-TC-043, E1-TC-059, E1-TC-062 | Covered | None. |
| E1-AC-12 | E1-TC-007, E1-TC-043 | Covered | None. |
| E1-AC-13 | E1-TC-040, E1-TC-041, E1-TC-042, E1-TC-059 | Covered | None. |
| E1-AC-14 | E1-TC-001, E1-TC-059 | Covered | None. |
| E1-AC-15 | E1-TC-007, E1-TC-043 | Covered | None. |
| E1-AC-16 | E1-TC-006, E1-TC-009, E1-TC-018, E1-TC-019, E1-TC-022, E1-TC-023, E1-TC-026, E1-TC-034, E1-TC-035, E1-TC-036, E1-TC-037, E1-TC-038, E1-TC-039, E1-TC-060 | Covered | None. |
| E1-AC-17 | E1-TC-002, E1-TC-009, E1-TC-010, E1-TC-011, E1-TC-012, E1-TC-013, E1-TC-014, E1-TC-015, E1-TC-016, E1-TC-017, E1-TC-018, E1-TC-019, E1-TC-020, E1-TC-021, E1-TC-022, E1-TC-023, E1-TC-024, E1-TC-025, E1-TC-026, E1-TC-027, E1-TC-028, E1-TC-029, E1-TC-030, E1-TC-031, E1-TC-032, E1-TC-034, E1-TC-035, E1-TC-036, E1-TC-037, E1-TC-038, E1-TC-039, E1-TC-040, E1-TC-060 | Covered | None. |
| E1-AC-18 | E1-TC-054, E1-TC-055, E1-TC-056, E1-TC-057, E1-TC-058, E1-TC-062 | Covered | Browser matrix is resolved by TLQ-001 in the EPIC-001 technical plan: latest Chrome desktop, latest Safari desktop, Mobile Safari landscape, and Chrome Android landscape. |

## Story Coverage Matrix

| Story | Related Test Cases | Coverage Status | Known Gaps |
| --- | --- | --- | --- |
| STORY-001 Start Local Game With AI Seats | E1-TC-001 through E1-TC-008, E1-TC-044 through E1-TC-050, E1-TC-059, E1-TC-061 | Covered | Current MVP AI assumption fixtures are accepted for development pickup; richer AI tuning belongs to EPIC-002. |
| STORY-002 Configure House Rules Before Game | E1-TC-006, E1-TC-018, E1-TC-019 | Not applicable for EPIC-001 implementation, covered as deferred-scope safeguard | Full house-rule configuration testing belongs to EPIC-004. |
| STORY-003 Play Legal Euchre Hand | E1-TC-009 through E1-TC-062 except result-only scope checks | Covered | None for standard MVP rules. |
| STORY-004 View Player Record | E1-TC-007, E1-TC-008, E1-TC-043, E1-TC-059, E1-TC-062 | Split scope | EPIC-001 covers match-complete result only; persistent record testing belongs to EPIC-003. |
| STORY-005 View Ranking | E1-TC-007, E1-TC-043 | Not applicable for EPIC-001 implementation, covered as deferred-scope safeguard | Ranking tests belong to EPIC-003. |
| STORY-006 Create and Join Online Table | E1-TC-004 | Not applicable for EPIC-001 implementation, covered as deferred-scope safeguard | Online multiplayer tests belong to EPIC-005. |
| STORY-007 Handle Player Disconnect | None | Not applicable | Disconnect handling is future EPIC-005 scope and is non-blocking for EPIC-001 Ready for PI. |
| STORY-008 Access Euchre Help When Needed | None | Not applicable | Help and new-player guidance are future EPIC-007 scope. |

## Regression And End-To-End Candidates

| Candidate Type | Test Cases | Recommendation |
| --- | --- | --- |
| Core rules regression | E1-TC-009 through E1-TC-043, E1-TC-060 | Add to automated unit/integration suite before EPIC-001 exits development. |
| AI legality regression | E1-TC-044 through E1-TC-049, E1-TC-061 | Add to automated integration/scenario suite; keep AI legal-action tests as a permanent regression gate. |
| MVP E2E smoke | E1-TC-001, E1-TC-003, E1-TC-004, E1-TC-008, E1-TC-029, E1-TC-033, E1-TC-041, E1-TC-042, E1-TC-043, E1-TC-051 through E1-TC-059, E1-TC-062 | Automate with Playwright once the Vite/React app exists. |
| Visual/responsive regression | E1-TC-054, E1-TC-055, E1-TC-056, E1-TC-057, E1-TC-058, E1-TC-062 | Run at desktop and landscape mobile sizes for every EPIC-001 release candidate. |

## Resolved QA Follow-Ups

| ID | Follow-Up | Resolution | Owner |
| --- | --- | --- | --- |
| E1-QAF-001 | Confirm or accept the seeded fixture assumptions that define MVP "basic trump and bidding logic." | Current strong-hand and weak-hand fixture assumptions are accepted for EPIC-001 development pickup. Exact automated fixture data may be refined during implementation. | Product Owner / BA / QA |
| E1-QAF-002 | Confirm or accept the seeded fixture assumption that defines MVP "basic partner-aware play." | Current partner-overtake fixture assumption is accepted for EPIC-001 development pickup. Exact automated fixture data may be refined during implementation. | Product Owner / BA / QA |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.8 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Stage Testing after Product Owner acceptance in Exit Amigos. |
| 0.1.7 | 2026-05-26 | Product Owner decision | Updated EPIC-001 status to Exit Amigos after the documented test matrix passed. |
| 0.1.6 | 2026-05-25 | Developer | Moved EPIC-001 to Development and started implementation against this QA coverage set. |
| 0.1.5 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Ready for PI after effort estimate and Entry Amigos cleanup. |
| 0.1.4 | 2026-05-25 | QA / Test Engineer | Marked future disconnect QA question as non-blocking for EPIC-001 Ready for PI. |
| 0.1.3 | 2026-05-25 | Product Owner decision | Accepted current MVP AI assumption fixtures for EPIC-001 development pickup and marked AI baseline coverage as covered for planning. |
| 0.1.2 | 2026-05-25 | Technical Lead decision | Removed browser matrix from open QA follow-ups and referenced the resolved TLQ-001 Lean MVP browser matrix. |
| 0.1.1 | 2026-05-25 | Product Owner decision | Updated EPIC-001 status to Entry Amigos. |
| 0.1.0 | 2026-05-25 | QA / Test Engineer | Created EPIC-001 test cases, coverage matrix, regression candidates, and end-to-end candidates. |
