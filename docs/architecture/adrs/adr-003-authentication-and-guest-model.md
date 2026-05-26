# ADR-003: Authentication and Guest Model

## Status

Accepted

## Date

2026-05-25

## Epic Link

[EPIC-001: Solo/Local Playable Euchre MVP](../../product/epics.md#epic-001-sololocal-playable-euchre-mvp)

## Context

EPIC-001 is a solo/local MVP. It does not require account creation, login, persistent records, ranking, or online multiplayer. Future multiplayer and ranking work may require identity, guest handling, account recovery, table ownership, invitations, abuse controls, and record attribution. Product Owner decisions on 2026-05-25 confirm EPIC-003 ranked records require an account and define the initial account identity details. Product Owner decision on 2026-05-26 confirms no repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits apply at this time.

## Decision

Do not design or implement authentication for EPIC-001.

EPIC-003 ranked records and Elo rankings require account-backed human identities, verified email addresses, cloud persistence, and private-by-default configurable visibility. Initial EPIC-003 account identity uses email sign-up with passwordless magic-link sign-in, prevents duplicate email addresses, uses a player-chosen nickname as the display name, supports account recovery through a magic link, and uses soft deletion for account deletion. Nicknames must be unique, 6 to 20 characters long, limited to normal keyboard characters, profanity-filtered, and updateable when the new nickname passes the same rules. Remaining authentication and guest-model details for multiplayer can still be refined when a multiplayer epic is being designed.

Soft deletion removes the account from leaderboards immediately, anonymizes the account in historical game displays, retains stats already earned by opponents and partners, allows account recovery during a 90-day recovery window, and hard-deletes the account 6 months after soft deletion. Permanent erasure mechanics, legal retention, user data export, and compliance behavior are deferred to a future epic.

EPIC-003 account, privacy, and ranked eligibility persistence follows [ADR-004](adr-004-epic-003-persistence-and-audit-model.md): a lightweight audit-first relational model with account/profile/privacy product tables and append-only audit events for privacy changes, ranked-seat validation, and account lifecycle changes.

EPIC-003 ranked game eligibility requires all 4 seats to resolve to authenticated human accounts before ranked records or Elo can update. Any AI, guest, local-only, unauthenticated, or otherwise non-account human seat makes the game unranked or no Elo impact.

EPIC-003 does not add repeated-partner, repeated-opponent, resignation, suspicious Elo farming, or other abuse/fairness limits at this time. Future abuse controls require a separate Product Owner decision.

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
- Future EPIC-003 sign-in must be passwordless through magic links.
- Future EPIC-003 ranked games must count toward records or Elo only after the player's email is verified.
- Future EPIC-003 ranked eligibility requires all 4 seats to resolve to authenticated human accounts.
- Future EPIC-003 display names are nicknames rather than required real names.
- Future EPIC-003 nicknames must be unique, 6 to 20 characters long, limited to normal keyboard characters, profanity-filtered, and updateable.
- Future EPIC-003 recovery must support magic-link flows.
- Future EPIC-003 account deletion must be modeled as soft deletion.
- Future EPIC-003 soft deletion must remove accounts from leaderboards immediately, anonymize historical game displays, retain opponent/partner stats, support recovery during the 90-day recovery window, and hard-delete accounts 6 months after soft deletion.
- Future EPIC-003 account design must include record and ranking visibility settings that support Private and Public values and default to Private.
- Future EPIC-003 must not add abuse/fairness controls without a separate Product Owner decision.

## Risks

- Deferring identity can leave future multiplayer with more design work at EPIC-005 kickoff.
- If EPIC-001 stores any local display names or seat labels, they must not be mistaken for durable account identities.
- Future unranked guest/local history, if added, must remain explicitly separate from account-backed ranked records.

## Follow-Up Actions

- Finalize EPIC-003 account implementation details before development.
- Include email uniqueness, email verification state, passwordless magic-link sign-in, nickname validation/update rules, magic-link recovery, and soft deletion in the EPIC-003 account model.
- Defer permanent erasure behavior, legal retention, user data export, and compliance behavior to a future epic.
- Implement EPIC-003 Private/Public privacy settings according to ADR-004: stored per account, defaulted to Private, changed through audited updates, and enforced at service/query boundaries for records and rankings.
- Implement ranked seat-identity validation according to ADR-004 so all 4 seats must be authenticated human accounts before ranked records or Elo update.
- Revisit abuse/fairness controls only after a separate Product Owner decision adds them.
- Revisit remaining authentication and guest model details during multiplayer epic design.
- Keep EPIC-001 local player/seat identifiers scoped to local gameplay only.
- Do not couple rule execution, AI decisions, or match scoring to authenticated identity.
