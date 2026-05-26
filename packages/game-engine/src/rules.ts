import type { Suit } from "./cards";

export interface RuleConfig {
  readonly deckSize: 24;
  readonly seats: 4;
  readonly handSize: 5;
  readonly winningScore: 10;
  readonly stickTheDealer: false;
  readonly configurableHouseRules: false;
}

export const MVP_STANDARD_RULES: RuleConfig = {
  deckSize: 24,
  seats: 4,
  handSize: 5,
  winningScore: 10,
  stickTheDealer: false,
  configurableHouseRules: false
};

export interface MatchResult {
  readonly winningTeam: "north-south" | "east-west";
  readonly finalScore: Record<"north-south" | "east-west", number>;
  readonly ranked: false;
  readonly completedAt: string;
}

export function secondRoundTrumpOptions(upCardSuit: Suit): Suit[] {
  return (["clubs", "diamonds", "hearts", "spades"] as const).filter((suit) => suit !== upCardSuit);
}
