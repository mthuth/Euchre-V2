# ADR-003: Authentication and Guest Model

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 is a solo/local MVP. It does not require account creation, login, persistent records, ranking, or online multiplayer. Future multiplayer and ranking work may require identity, guest handling, account recovery, table ownership, invitations, abuse controls, and record attribution. Product Owner decisions on 2026-05-25 confirm EPIC-003 ranked records require an account and define the initial account identity details.

## Decision

Do not design or implement authentication for EPIC-001.

EPIC-003 ranked records and Elo rankings require account-backed human identities, cloud persistence, and private-by-default configurable visibility. Initial EPIC-003 account identity uses email sign-up, prevents duplicate email addresses, uses a player-chosen nickname as the display name, supports account recovery through email or magic link, and uses soft deletion for account deletion. Remaining authentication and guest-model details for multiplayer can still be refined when a multiplayer epic is being designed.

EPIC-001 should continue to support no-account local play and should avoid introducing authentication dependencies into the game engine, AI package, or local game flow.

## Options Considered

| Option | Notes |
| --- | --- |
| Defer auth model until multiplayer design | Selected. Keeps EPIC-001 local-first and avoids premature identity decisions. |
| Design full account and multiplayer auth model now | Too early because multiplayer table ownership, invitations, abuse controls, and guest behavior are not yet final. |
| Add guest-only identity model now | Could help future multiplayer, but still risks inventing constraints before table, reconnect, and ranking rules are known. |
| Require accounts for MVP | Rejected by Product Owner decision; EPIC-001 requires no account or login. |

## Consequences

- EPIC-001 remains simpler and playable without sign-in.
- Game engine and AI packages stay independent of identity, session, and user-account concerns.
- Future multiplayer design must explicitly revisit identity, guest behavior, reconnect, table ownership, and non-ranked record attribution.
- Future EPIC-003 ranked play requires account-backed cloud-persisted human identities and cannot use EPIC-001 local guest identity.
- Future EPIC-003 account creation must enforce no duplicate email addresses.
- Future EPIC-003 display names are nicknames rather than required real names.
- Future EPIC-003 recovery must support email or magic-link flows.
- Future EPIC-003 account deletion must be modeled as soft deletion.
- Future EPIC-003 account design must include record and ranking visibility settings that support Private and Public values and default to Private.

## Risks

- Deferring identity can leave future multiplayer with more design work at EPIC-005 kickoff.
- If EPIC-001 stores any local display names or seat labels, they must not be mistaken for durable account identities.
- Future unranked guest/local history, if added, must remain explicitly separate from account-backed ranked records.

## Follow-Up Actions

- Finalize EPIC-003 account implementation details before development.
- Include email uniqueness, nickname display names, email or magic-link recovery, and soft deletion in the EPIC-003 account model.
- Define how EPIC-003 Private/Public privacy settings are stored, defaulted, changed, and enforced for records and rankings.
- Revisit remaining authentication and guest model details during multiplayer epic design.
- Keep EPIC-001 local player/seat identifiers scoped to local gameplay only.
- Do not couple rule execution, AI decisions, or match scoring to authenticated identity.
