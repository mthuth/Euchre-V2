# EPIC-002 AI Quality UX Brief

## Document Control

- Version: 0.1.0
- Status: Draft
- Owner: UX / UI Designer
- Created: 2026-05-25
- Last updated: 2026-05-25
- Epic: [EPIC-002 Solo AI Player Quality](../product/epics.md#epic-002-solo-ai-player-quality)

## Purpose

This brief defines the EPIC-002 user experience for improved solo/local AI quality, AI decision explanations, and player feedback. It extends the EPIC-001 local game table without changing the core MVP flow, adding transparent AI behavior in a way that does not clutter or interrupt play.

## UX Goals

- Help players understand what AI players did and why.
- Keep the primary game table focused on play, not analysis.
- Make AI feedback easy to submit when a player notices a questionable decision.
- Support Product Owner and tester review of AI behavior without exposing unrelated implementation internals.
- Preserve the EPIC-001 solo/local game flow and standard game-state visibility.

## Users

| User | Need |
| --- | --- |
| Solo player | Play against and alongside AI without the table feeling noisy. |
| Curious player | Inspect why an AI bid, passed, discarded, led, followed suit, or played a card. |
| Product Owner / tester | Review AI decisions, explanations, and feedback context during tuning. |
| Experienced player | Ignore explanations and keep playing without interruption. |

## Primary Workflow

### Inspect AI Decision

1. An AI player completes a bidding, trump, discard, lead, or card-play decision.
2. The game table shows the action normally and preserves the natural AI pause.
3. A quiet decision-detail affordance appears near the relevant recent action or AI action entry.
4. The player opens the detail only if they want more context.
5. The detail view shows the AI action, main reason, applicable rules-engine or heuristic reference, and key game context.
6. The player closes the detail and returns to the unchanged game table.

### Submit AI Feedback

1. The player opens an AI decision detail view.
2. The player chooses the feedback control inside that detail view.
3. The player enters free-text feedback.
4. The system records feedback with decision, hand, trick, score, seat, phase, AI version/configuration, and explanation context.
5. The player sees a brief success confirmation and returns to the decision detail or game table.

## Secondary Workflows

### Review Recent AI Decisions

1. The player opens the recent action area.
2. The player scans recent AI actions with compact labels.
3. The player opens a specific AI action detail when needed.
4. Older actions remain available only if the current game history supports them; EPIC-002 does not require a full replay viewer.

### Ignore AI Details

1. The player sees normal game actions and the natural AI pacing.
2. The player takes their turn without opening explanations.
3. No AI explanation or feedback UI blocks the table, steals focus, or requires dismissal by default.

## Key Screens And Surfaces

| Surface | Purpose | EPIC-002 Changes |
| --- | --- | --- |
| Game Table | Primary play surface. | Keeps existing EPIC-001 information hierarchy. Adds quiet decision-detail affordances for AI actions. |
| Recent Action Area | Shows what just happened. | Primary location for AI explanation entry points, especially on compact layouts. |
| AI Decision Detail | Explains one AI decision. | Shows action, reason, referenced rule/heuristic, and context. Includes feedback entry point. |
| Feedback Form | Captures player feedback. | Free-text input scoped to one AI decision. |
| Feedback Success State | Confirms feedback capture. | Brief confirmation without navigating away from play. |

## Decision Detail Content

Each AI decision detail should include:

- AI player name or seat.
- Game phase: bidding, trump, discard, lead, follow, card play, or scoring-adjacent decision.
- Selected action.
- Other legal options considered, when available and useful.
- Main reason for the selected action.
- Rules-engine rule or heuristic rule reference.
- Key context such as trump, led suit, score, maker/defender status, partner status, trick position, and relevant card strength.
- AI heuristic version or configuration identifier.
- Timestamp or hand/trick/action identifier for traceability.

Explanations should be high detail for review, but structured so the first sentence is scannable. The detail view may reveal deeper fields below the main reason.

## Feedback Content

The feedback form should include:

- Free-text feedback field.
- Optional sentiment or category is allowed later, but not required for EPIC-002.
- Submit and cancel controls.
- Clear confirmation after successful submission.
- Clear error message if feedback cannot be stored.

Feedback must be attached to the decision context automatically. Players should not have to re-enter hand, score, seat, or action metadata.

## Interaction Rules

- AI explanations use progressive disclosure; they are not shown as blocking modals by default.
- Decision-detail affordances should be visible enough to discover, but visually secondary to legal player actions.
- Feedback controls live inside the decision detail view.
- Opening a detail view must not advance, rewind, or mutate game state.
- Closing a detail view returns focus to the relevant control or recent action.
- Submitting feedback must not alter AI behavior during the current game.
- If multiple AI actions happen in sequence, the recent action area should avoid stacking large explanation blocks.
- Natural AI pacing remains tunable separately from explanation content.

## State Definitions

| State | Expected UX |
| --- | --- |
| Default | AI actions appear normally with quiet explanation affordances. |
| Detail open | One decision detail is visible without obscuring critical game state more than necessary. |
| No explanation available | Show concise unavailable copy and keep the game playable. This should be treated as a defect for EPIC-002 acceptance if it happens for an accepted AI decision type. |
| Feedback empty | Submit is disabled or validation explains that feedback text is required. |
| Feedback submitting | Submit control shows progress and prevents duplicate submission. |
| Feedback success | Brief confirmation appears; player can close or continue reviewing. |
| Feedback error | Error explains that feedback was not saved and offers retry. |
| AI decision error | If AI cannot return a valid decision, the game should use the approved AI fallback/error handling path; UX should show clear recoverable feedback without corrupting state. |
| Compact viewport | Decision details favor the recent action area or a lightweight overlay/sheet that keeps orientation clear. |

## Validation And Messages

| Situation | UX Message Intent |
| --- | --- |
| Feedback text is empty | Ask the player to enter feedback before submitting. |
| Feedback submit succeeds | Confirm feedback was saved for review. |
| Feedback submit fails | Explain that feedback was not saved and provide retry. |
| Explanation is unavailable | Explain that no decision detail is available for this action. |
| Decision context is stale | Explain that the game continued, but the decision detail is still read-only. |

Exact copy can be finalized during implementation, but messages must be concise and tied to the action the player just took.

## Responsive Behavior

- Desktop: AI detail can appear as an inline popover, side panel, or anchored detail region near the recent action area.
- Landscape mobile: prefer a compact anchored panel or bottom sheet that preserves the player hand, current trick, active player, score, and available actions.
- The explanation affordance must not shift card positions or resize core table regions during normal play.
- Long explanation text should scroll inside the detail area rather than pushing critical controls off screen.
- Feedback input must remain usable in landscape mobile without covering the submit/cancel controls.

## Accessibility Notes

- Decision-detail affordances need accessible names that identify the AI action being explained.
- Opening a detail view should move focus to the detail heading or first meaningful control.
- Closing a detail view should restore focus to the triggering affordance.
- Feedback inputs need visible labels and programmatic labels.
- Validation and submit errors should be announced to assistive technology.
- Explanation status cannot rely on color alone; use text labels or icons with accessible names.
- Natural AI timing should not be the only cue that something happened; recent action text must also describe the action.
- Motion used to highlight AI actions should be subtle and respect reduced-motion preferences when implemented.

## UI Pattern Guidance

- Use a small icon or short `why?` affordance for decision details.
- Use the recent action area as the primary explanation entry point.
- Use an icon button with an accessible tooltip where an icon is used.
- Keep feedback as a secondary action inside details, not on the main table surface.
- Avoid persistent analytics panels, large always-open explanation cards, or blocking dialogs.
- Keep card-table visuals consistent with EPIC-001. EPIC-002 should feel like added transparency, not a new mode.

## Design System And Component Notes

No separate design system exists yet. EPIC-002 should extend the EPIC-001 card-table conventions with these minimal patterns:

- Decision detail affordance: compact icon button or short `why?` text control, visually secondary to playable action controls.
- Decision detail surface: anchored popover, side panel, inline detail region, or compact bottom sheet depending on viewport.
- Feedback form: labeled free-text field with submit and cancel controls.
- Feedback confirmation: compact status message near the feedback form or decision detail.
- Typography: use compact body text for explanation details; do not use hero-scale type inside game-table panels.
- Spacing: preserve stable card, trick, hand, and action-region dimensions when explanation controls appear.
- Color: follow EPIC-001 game-table colors; do not rely on color alone to indicate explanation availability, feedback success, or feedback error.
- Navigation: decision details are transient overlays or inline details, not a separate route for EPIC-002.

## Traceability To EPIC-002 Acceptance Criteria

| EPIC-002 Acceptance Area | UX Coverage |
| --- | --- |
| AI decisions are explainable | AI decision detail view, decision-detail content, and non-intrusive affordance. |
| Explanations reference rules or heuristics | Decision detail includes rules-engine or heuristic references. |
| Feedback can be submitted | Feedback workflow and feedback form states. |
| Feedback captures enough context | Feedback context is attached automatically from the AI decision. |
| Explanations do not interrupt play | Progressive disclosure, quiet affordance, and no blocking default modal. |
| One standard AI difficulty | No difficulty selector is introduced. |
| Tunable AI behavior | AI version/configuration appears in detail for review, while tuning remains outside the table UI. |
| Scenario and benchmark review | Detail fields support tester review of decision reason, context, and heuristic version. |

## Assumptions

- EPIC-001 has already established the local game table, player hand, score, current trick, active player, and recent action area.
- EPIC-002 does not add a full replay viewer.
- EPIC-002 does not add configurable AI personalities or difficulty settings.
- Feedback is captured for review and does not automatically retrain or alter AI behavior.
- Final visual styling will follow the EPIC-001 game table conventions once implemented.

## Open UX Questions

None currently identified.

## UX Done Checklist

| Criterion | Status |
| --- | --- |
| User flows defined | Done |
| Key screens and surfaces defined | Done |
| Required states documented | Done |
| Interaction notes documented | Done |
| Accessibility expectations visible | Done |
| Responsive behavior documented | Done |
| Open questions captured | Done |
| Design output linked to epic | Done |

## Change Log

| Version | Date | Source | Summary |
| --- | --- | --- | --- |
| 0.1.1 | 2026-05-25 | Codex UX work | Added design system and component notes. |
| 0.1.0 | 2026-05-25 | Codex UX work | Created EPIC-002 AI quality UX brief. |
