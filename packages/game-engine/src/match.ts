import {
  buildDeck,
  cardId,
  compareCardsForTrick,
  effectiveSuit,
  type Card,
  type Suit
} from "./cards";
import { type LegalAction } from "./actions";
import {
  createStandardSeats,
  nextSeatIndex,
  partnerSeatIndex,
  type Seat,
  type SeatIndex,
  type Team
} from "./seats";
import { MVP_STANDARD_RULES, secondRoundTrumpOptions, type MatchResult } from "./rules";

export type MatchPhase = "bidding" | "dealer-discard" | "alone-decision" | "playing" | "completed";

export interface TrickPlay {
  readonly seatIndex: SeatIndex;
  readonly card: Card;
}

export interface CompletedTrick {
  readonly plays: readonly TrickPlay[];
  readonly winningSeatIndex: SeatIndex;
}

export interface BiddingState {
  readonly round: 1 | 2;
  readonly turnSeatIndex: SeatIndex;
  readonly passes: number;
}

export interface HandState {
  readonly dealerIndex: SeatIndex;
  readonly hands: Record<SeatIndex, Card[]>;
  readonly kitty: readonly Card[];
  readonly upCard: Card;
  readonly trump?: Suit;
  readonly makerSeatIndex?: SeatIndex;
  readonly aloneSeatIndex?: SeatIndex;
  readonly bidding?: BiddingState;
  readonly currentTrick: readonly TrickPlay[];
  readonly completedTricks: readonly CompletedTrick[];
  readonly activeSeatIndex: SeatIndex;
}

export interface MatchState {
  readonly phase: MatchPhase;
  readonly seats: readonly Seat[];
  readonly score: Record<Team, number>;
  readonly hand: HandState;
  readonly result?: MatchResult;
  readonly recentMessage: string;
}

export interface CreateMatchOptions {
  readonly dealerIndex?: SeatIndex;
  readonly seed?: number;
}

export interface HandScoreInput {
  readonly makerTeam: Team;
  readonly makerTricks: number;
  readonly alone: boolean;
}

export interface HandScoreResult {
  readonly scoringTeam: Team;
  readonly points: number;
  readonly outcome: "maker-point" | "maker-sweep" | "euchre" | "lone-sweep";
}

export function createInitialMatch(options: CreateMatchOptions = {}): MatchState {
  const dealerIndex = options.dealerIndex ?? 3;

  return {
    phase: "bidding",
    seats: createStandardSeats(),
    score: { "north-south": 0, "east-west": 0 },
    hand: dealHand(dealerIndex, options.seed ?? 1),
    recentMessage: "Local standard-rules match started."
  };
}

export function getLegalActions(state: MatchState, seatIndex: SeatIndex): LegalAction[] {
  if (state.phase === "completed" || state.hand.activeSeatIndex !== seatIndex) {
    return [];
  }

  if (state.phase === "bidding" && state.hand.bidding) {
    if (state.hand.bidding.round === 1) {
      return [
        { type: "pass", seatIndex },
        { type: "order-up", seatIndex, trump: state.hand.upCard.suit }
      ];
    }

    return [
      { type: "pass", seatIndex },
      ...secondRoundTrumpOptions(state.hand.upCard.suit).map((trump) => ({
        type: "call-trump" as const,
        seatIndex,
        trump
      }))
    ];
  }

  if (state.phase === "dealer-discard" && seatIndex === state.hand.dealerIndex) {
    return state.hand.hands[seatIndex].map((card) => ({ type: "discard", seatIndex, card }));
  }

  if (state.phase === "alone-decision" && seatIndex === state.hand.makerSeatIndex) {
    return [
      { type: "go-alone", seatIndex, alone: false },
      { type: "go-alone", seatIndex, alone: true }
    ];
  }

  if (state.phase === "playing") {
    return legalCardPlays(state, seatIndex).map((card) => ({ type: "play-card", seatIndex, card }));
  }

  return [];
}

export function applyAction(state: MatchState, action: LegalAction): MatchState {
  const actionSeatIndex = toSeatIndex(action.seatIndex);

  if (actionSeatIndex === undefined) {
    return {
      ...state,
      recentMessage: `Blocked illegal ${action.type} action for seat ${action.seatIndex + 1}.`
    };
  }

  const legalActions = getLegalActions(state, actionSeatIndex);
  const matchedAction = legalActions.find((legalAction) => sameAction(legalAction, action));

  if (!matchedAction) {
    return {
      ...state,
      recentMessage: `Blocked illegal ${action.type} action for seat ${action.seatIndex + 1}.`
    };
  }

  switch (matchedAction.type) {
    case "pass":
      return applyPass(state);
    case "order-up":
      return applyOrderUp(state, matchedAction);
    case "call-trump":
      return applyCallTrump(state, matchedAction);
    case "discard":
      return applyDiscard(state, matchedAction);
    case "go-alone":
      return applyGoAlone(state, matchedAction);
    case "play-card":
      return applyPlayCard(state, matchedAction);
  }
}

export function teamForSeat(seats: readonly Seat[], seatIndex: SeatIndex): Team {
  return seats[seatIndex].team;
}

export function calculateHandScore(input: HandScoreInput): HandScoreResult {
  const defenderTeam: Team = input.makerTeam === "north-south" ? "east-west" : "north-south";

  if (input.makerTricks < 3) {
    return { scoringTeam: defenderTeam, points: 2, outcome: "euchre" };
  }

  if (input.alone && input.makerTricks === 5) {
    return { scoringTeam: input.makerTeam, points: 4, outcome: "lone-sweep" };
  }

  if (input.makerTricks === 5) {
    return { scoringTeam: input.makerTeam, points: 2, outcome: "maker-sweep" };
  }

  return { scoringTeam: input.makerTeam, points: 1, outcome: "maker-point" };
}

function dealHand(dealerIndex: SeatIndex, seed: number): HandState {
  const deck = shuffleDeck(buildDeck(), seed);
  const hands: Record<SeatIndex, Card[]> = { 0: [], 1: [], 2: [], 3: [] };
  const order = seatOrderFrom(nextSeatIndex(dealerIndex));
  const batches = [
    [3, 2, 3, 2],
    [2, 3, 2, 3]
  ];
  let deckIndex = 0;

  for (const round of batches) {
    order.forEach((seatIndex, orderIndex) => {
      const count = round[orderIndex];
      hands[seatIndex] = hands[seatIndex].concat(deck.slice(deckIndex, deckIndex + count));
      deckIndex += count;
    });
  }

  const upCard = deck[deckIndex];
  const kitty = deck.slice(deckIndex + 1);
  const firstBidder = nextSeatIndex(dealerIndex);

  return {
    dealerIndex,
    hands,
    kitty,
    upCard,
    bidding: { round: 1, turnSeatIndex: firstBidder, passes: 0 },
    currentTrick: [],
    completedTricks: [],
    activeSeatIndex: firstBidder
  };
}

function applyPass(state: MatchState): MatchState {
  const bidding = state.hand.bidding;

  if (!bidding) {
    return state;
  }

  const passes = bidding.passes + 1;

  if (bidding.round === 1 && passes === 4) {
    const nextBidder = nextSeatIndex(state.hand.dealerIndex);

    return {
      ...state,
      hand: {
        ...state.hand,
        bidding: { round: 2, turnSeatIndex: nextBidder, passes: 0 },
        activeSeatIndex: nextBidder
      },
      recentMessage: "All players passed the up-card. Second trump round started."
    };
  }

  if (bidding.round === 2 && passes === 4) {
    const nextDealer = nextSeatIndex(state.hand.dealerIndex);

    return {
      ...state,
      phase: "bidding",
      hand: dealHand(nextDealer, state.hand.dealerIndex + state.score["north-south"] + state.score["east-west"] + 2),
      recentMessage: "All players passed. Hand passed out with no score."
    };
  }

  const nextBidder = nextSeatIndex(bidding.turnSeatIndex);

  return {
    ...state,
    hand: {
      ...state.hand,
      bidding: { ...bidding, passes, turnSeatIndex: nextBidder },
      activeSeatIndex: nextBidder
    },
    recentMessage: `Seat ${bidding.turnSeatIndex + 1} passed.`
  };
}

function applyOrderUp(state: MatchState, action: Extract<LegalAction, { type: "order-up" }>): MatchState {
  const dealerIndex = state.hand.dealerIndex;

  return {
    ...state,
    phase: "dealer-discard",
    hand: {
      ...state.hand,
      trump: action.trump,
      makerSeatIndex: action.seatIndex as SeatIndex,
      bidding: undefined,
      activeSeatIndex: dealerIndex,
      hands: {
        ...state.hand.hands,
        [dealerIndex]: state.hand.hands[dealerIndex].concat(state.hand.upCard)
      }
    },
    recentMessage: `Seat ${action.seatIndex + 1} ordered up ${action.trump}. Dealer must discard.`
  };
}

function applyCallTrump(state: MatchState, action: Extract<LegalAction, { type: "call-trump" }>): MatchState {
  return {
    ...state,
    phase: "alone-decision",
    hand: {
      ...state.hand,
      trump: action.trump,
      makerSeatIndex: action.seatIndex as SeatIndex,
      bidding: undefined,
      activeSeatIndex: action.seatIndex as SeatIndex
    },
    recentMessage: `Seat ${action.seatIndex + 1} called ${action.trump}.`
  };
}

function applyDiscard(state: MatchState, action: Extract<LegalAction, { type: "discard" }>): MatchState {
  const dealerHand = state.hand.hands[state.hand.dealerIndex];
  const nextHand = removeCard(dealerHand, action.card);
  const makerSeatIndex = state.hand.makerSeatIndex ?? state.hand.dealerIndex;

  return {
    ...state,
    phase: "alone-decision",
    hand: {
      ...state.hand,
      hands: { ...state.hand.hands, [state.hand.dealerIndex]: nextHand },
      activeSeatIndex: makerSeatIndex
    },
    recentMessage: `Dealer discarded ${formatCard(action.card)}.`
  };
}

function applyGoAlone(state: MatchState, action: Extract<LegalAction, { type: "go-alone" }>): MatchState {
  const firstLeader = nextActiveSeat(state, state.hand.dealerIndex);

  return {
    ...state,
    phase: "playing",
    hand: {
      ...state.hand,
      aloneSeatIndex: action.alone ? (action.seatIndex as SeatIndex) : undefined,
      activeSeatIndex: firstLeader
    },
    recentMessage: action.alone
      ? `Seat ${action.seatIndex + 1} is going alone.`
      : `Seat ${action.seatIndex + 1} chose to play with partner.`
  };
}

function applyPlayCard(state: MatchState, action: Extract<LegalAction, { type: "play-card" }>): MatchState {
  const hand = state.hand;
  const seatIndex = action.seatIndex as SeatIndex;
  const nextHands = {
    ...hand.hands,
    [seatIndex]: removeCard(hand.hands[seatIndex], action.card)
  };
  const nextCurrentTrick = hand.currentTrick.concat({ seatIndex, card: action.card });
  const requiredPlayCount = hand.aloneSeatIndex === undefined ? 4 : 3;

  if (nextCurrentTrick.length < requiredPlayCount) {
    const nextActive = nextActiveSeat(state, seatIndex);

    return {
      ...state,
      hand: {
        ...hand,
        hands: nextHands,
        currentTrick: nextCurrentTrick,
        activeSeatIndex: nextActive
      },
      recentMessage: `Seat ${action.seatIndex + 1} played ${formatCard(action.card)}.`
    };
  }

  const completedTrick = resolveTrick(nextCurrentTrick, hand.trump);
  const completedTricks = hand.completedTricks.concat(completedTrick);

  if (completedTricks.length < MVP_STANDARD_RULES.handSize) {
    return {
      ...state,
      hand: {
        ...hand,
        hands: nextHands,
        currentTrick: [],
        completedTricks,
        activeSeatIndex: completedTrick.winningSeatIndex
      },
      recentMessage: `Seat ${completedTrick.winningSeatIndex + 1} won the trick.`
    };
  }

  return scoreCompletedHand({
    ...state,
    hand: {
      ...hand,
      hands: nextHands,
      currentTrick: [],
      completedTricks,
      activeSeatIndex: completedTrick.winningSeatIndex
    }
  });
}

function legalCardPlays(state: MatchState, seatIndex: SeatIndex): Card[] {
  const hand = state.hand.hands[seatIndex];
  const trump = state.hand.trump;

  if (!trump || state.hand.currentTrick.length === 0) {
    return hand;
  }

  const ledSuit = effectiveSuit(state.hand.currentTrick[0].card, trump);
  const followingSuit = hand.filter((card) => effectiveSuit(card, trump) === ledSuit);

  return followingSuit.length > 0 ? followingSuit : hand;
}

function resolveTrick(plays: readonly TrickPlay[], trump?: Suit): CompletedTrick {
  if (!trump || plays.length === 0) {
    throw new Error("Cannot resolve trick without trump and played cards.");
  }

  const ledSuit = effectiveSuit(plays[0].card, trump);
  const winningPlay = plays.slice(1).reduce(
    (winner, play) => (compareCardsForTrick(play.card, winner.card, ledSuit, trump) > 0 ? play : winner),
    plays[0]
  );

  return {
    plays,
    winningSeatIndex: winningPlay.seatIndex
  };
}

function scoreCompletedHand(state: MatchState): MatchState {
  const makerSeatIndex = state.hand.makerSeatIndex;
  const trump = state.hand.trump;

  if (makerSeatIndex === undefined || !trump) {
    return state;
  }

  const makerTeam = teamForSeat(state.seats, makerSeatIndex);
  const makerTricks = state.hand.completedTricks.filter(
    (trick) => teamForSeat(state.seats, trick.winningSeatIndex) === makerTeam
  ).length;
  const scoreResult = calculateHandScore({
    makerTeam,
    makerTricks,
    alone: state.hand.aloneSeatIndex !== undefined
  });
  const nextScore = {
    ...state.score,
    [scoreResult.scoringTeam]: state.score[scoreResult.scoringTeam] + scoreResult.points
  };

  if (nextScore[scoreResult.scoringTeam] >= MVP_STANDARD_RULES.winningScore) {
    return {
      ...state,
      phase: "completed",
      score: nextScore,
      result: {
        winningTeam: scoreResult.scoringTeam,
        finalScore: nextScore,
        ranked: false,
        completedAt: new Date().toISOString()
      },
      recentMessage: `${scoreResult.scoringTeam} won the local unranked match.`
    };
  }

  const nextDealer = nextSeatIndex(state.hand.dealerIndex);

  return {
    ...state,
    phase: "bidding",
    score: nextScore,
    hand: dealHand(nextDealer, state.hand.dealerIndex + nextScore["north-south"] + nextScore["east-west"] + 2),
    recentMessage: `${scoreResult.scoringTeam} scored ${scoreResult.points}. Next hand dealt.`
  };
}

function nextActiveSeat(state: MatchState, fromSeatIndex: SeatIndex): SeatIndex {
  let candidate = nextSeatIndex(fromSeatIndex);

  if (state.hand.aloneSeatIndex !== undefined && candidate === partnerSeatIndex(state.hand.aloneSeatIndex)) {
    candidate = nextSeatIndex(candidate);
  }

  return candidate;
}

function seatOrderFrom(firstSeatIndex: SeatIndex): SeatIndex[] {
  const order: SeatIndex[] = [firstSeatIndex];

  while (order.length < 4) {
    order.push(nextSeatIndex(order[order.length - 1]));
  }

  return order;
}

function shuffleDeck(deck: Card[], seed: number): Card[] {
  const shuffled = deck.slice();
  let nextSeed = seed;

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    nextSeed = (nextSeed * 1664525 + 1013904223) % 4294967296;
    const swapIndex = nextSeed % (index + 1);
    [shuffled[index], shuffled[swapIndex]] = [shuffled[swapIndex], shuffled[index]];
  }

  return shuffled;
}

function removeCard(hand: readonly Card[], card: Card): Card[] {
  const removeId = cardId(card);
  let removed = false;

  return hand.filter((candidate) => {
    if (!removed && cardId(candidate) === removeId) {
      removed = true;
      return false;
    }

    return true;
  });
}

function sameAction(a: LegalAction, b: LegalAction): boolean {
  if (a.type !== b.type || a.seatIndex !== b.seatIndex) {
    return false;
  }

  if ("trump" in a || "trump" in b) {
    return "trump" in a && "trump" in b && a.trump === b.trump;
  }

  if ("alone" in a || "alone" in b) {
    return "alone" in a && "alone" in b && a.alone === b.alone;
  }

  if ("card" in a || "card" in b) {
    return "card" in a && "card" in b && cardId(a.card) === cardId(b.card);
  }

  return true;
}

function formatCard(card: Card): string {
  return `${card.rank} of ${card.suit}`;
}

function toSeatIndex(value: number): SeatIndex | undefined {
  return value === 0 || value === 1 || value === 2 || value === 3 ? value : undefined;
}
