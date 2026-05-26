export const SUITS = ["clubs", "diamonds", "hearts", "spades"] as const;
export const RANKS = ["9", "10", "J", "Q", "K", "A"] as const;

export type Suit = (typeof SUITS)[number];
export type Rank = (typeof RANKS)[number];

export interface Card {
  readonly suit: Suit;
  readonly rank: Rank;
}

export type CardId = `${Rank}-${Suit}`;

const SAME_COLOR_SUIT: Record<Suit, Suit> = {
  clubs: "spades",
  spades: "clubs",
  diamonds: "hearts",
  hearts: "diamonds"
};

const TRUMP_STRENGTH: Record<Rank, number> = {
  "9": 1,
  "10": 2,
  Q: 3,
  K: 4,
  A: 5,
  J: 6
};

const NON_TRUMP_STRENGTH: Record<Rank, number> = {
  "9": 1,
  "10": 2,
  J: 3,
  Q: 4,
  K: 5,
  A: 6
};

export function cardId(card: Card): CardId {
  return `${card.rank}-${card.suit}`;
}

export function buildDeck(): Card[] {
  return SUITS.flatMap((suit) => RANKS.map((rank) => ({ suit, rank })));
}

export function isRightBower(card: Card, trump: Suit): boolean {
  return card.rank === "J" && card.suit === trump;
}

export function isLeftBower(card: Card, trump: Suit): boolean {
  return card.rank === "J" && card.suit === SAME_COLOR_SUIT[trump];
}

export function effectiveSuit(card: Card, trump: Suit): Suit {
  return isLeftBower(card, trump) ? trump : card.suit;
}

export function cardStrength(card: Card, trump: Suit): number {
  if (isRightBower(card, trump)) {
    return 200;
  }

  if (isLeftBower(card, trump)) {
    return 199;
  }

  if (effectiveSuit(card, trump) === trump) {
    return 100 + TRUMP_STRENGTH[card.rank];
  }

  return NON_TRUMP_STRENGTH[card.rank];
}

export function compareCardsForTrick(a: Card, b: Card, ledSuit: Suit, trump: Suit): number {
  const aSuit = effectiveSuit(a, trump);
  const bSuit = effectiveSuit(b, trump);

  if (aSuit === trump || bSuit === trump) {
    if (aSuit !== bSuit) {
      return aSuit === trump ? 1 : -1;
    }

    return cardStrength(a, trump) - cardStrength(b, trump);
  }

  if (aSuit === ledSuit || bSuit === ledSuit) {
    if (aSuit !== bSuit) {
      return aSuit === ledSuit ? 1 : -1;
    }

    return cardStrength(a, trump) - cardStrength(b, trump);
  }

  return 0;
}
