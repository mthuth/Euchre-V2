import {
  cardStrength,
  compareCardsForTrick,
  effectiveSuit,
  isLeftBower,
  isRightBower,
  type Card,
  type LegalAction,
  type Suit,
  type TrickPlay
} from "@euchre/game-engine";

export interface AiDecisionRequest {
  readonly seatIndex: number;
  readonly legalActions: readonly LegalAction[];
  readonly hand?: readonly Card[];
  readonly upCard?: Card;
  readonly trump?: Suit;
  readonly currentTrick?: readonly TrickPlay[];
}

export interface AiDecisionResult {
  readonly action: LegalAction;
  readonly reason: string;
}

export function chooseMvpAiAction(request: AiDecisionRequest): AiDecisionResult {
  const preferredAction =
    chooseBiddingAction(request) ??
    chooseDiscardAction(request) ??
    chooseAloneAction(request) ??
    chooseCardPlayAction(request) ??
    request.legalActions[0];

  if (!preferredAction) {
    throw new Error(`AI seat ${request.seatIndex} has no legal actions to choose from.`);
  }

  return {
    action: preferredAction,
    reason: explainDecision(preferredAction)
  };
}

function chooseBiddingAction(request: AiDecisionRequest): LegalAction | undefined {
  const passAction = request.legalActions.find((action) => action.type === "pass");
  const orderUpAction = request.legalActions.find((action) => action.type === "order-up");

  if (orderUpAction?.type === "order-up") {
    return scoreTrumpInterest(request.hand ?? [], orderUpAction.trump) >= 4 ? orderUpAction : passAction;
  }

  const callTrumpActions = request.legalActions.filter((action) => action.type === "call-trump");

  if (callTrumpActions.length > 0) {
    const bestCall = callTrumpActions.reduce((bestAction, action) =>
      scoreTrumpInterest(request.hand ?? [], action.trump) > scoreTrumpInterest(request.hand ?? [], bestAction.trump)
        ? action
        : bestAction
    );

    return scoreTrumpInterest(request.hand ?? [], bestCall.trump) >= 4 ? bestCall : passAction;
  }

  return undefined;
}

function chooseDiscardAction(request: AiDecisionRequest): LegalAction | undefined {
  const discardActions = request.legalActions.filter((action) => action.type === "discard");

  if (discardActions.length === 0) {
    return undefined;
  }

  const trump = request.trump ?? request.upCard?.suit ?? "clubs";

  return discardActions.reduce((lowestAction, action) =>
    cardStrength(action.card, trump) < cardStrength(lowestAction.card, trump) ? action : lowestAction
  );
}

function chooseAloneAction(request: AiDecisionRequest): LegalAction | undefined {
  const goAloneActions = request.legalActions.filter((action) => action.type === "go-alone");

  if (goAloneActions.length === 0) {
    return undefined;
  }

  const trump = request.trump ?? request.upCard?.suit;
  const shouldGoAlone = trump ? scoreTrumpInterest(request.hand ?? [], trump) >= 9 : false;

  return goAloneActions.find((action) => action.alone === shouldGoAlone) ?? goAloneActions[0];
}

function chooseCardPlayAction(request: AiDecisionRequest): LegalAction | undefined {
  const playActions = request.legalActions.filter((action) => action.type === "play-card");

  if (playActions.length === 0) {
    return undefined;
  }

  const trump = request.trump;

  if (!trump) {
    return playActions[0];
  }

  const isLeading = (request.currentTrick ?? []).length === 0;

  if (!isLeading && request.currentTrick) {
    const winningPlay = currentWinningPlay(request.currentTrick, trump);
    const partnerSeatIndex = (request.seatIndex + 2) % 4;

    if (winningPlay?.seatIndex === partnerSeatIndex) {
      const nonOvertakingActions = playActions.filter(
        (action) => compareCardsForTrick(action.card, winningPlay.card, effectiveSuit(request.currentTrick![0].card, trump), trump) <= 0
      );

      if (nonOvertakingActions.length > 0) {
        return lowestCardAction(nonOvertakingActions, trump);
      }
    }
  }

  return playActions.reduce((selectedAction, action) => {
    const selectedStrength = cardStrength(selectedAction.card, trump);
    const actionStrength = cardStrength(action.card, trump);

    return isLeading ? (actionStrength > selectedStrength ? action : selectedAction) : actionStrength < selectedStrength ? action : selectedAction;
  });
}

function currentWinningPlay(currentTrick: readonly TrickPlay[], trump: Suit): TrickPlay | undefined {
  if (currentTrick.length === 0) {
    return undefined;
  }

  const ledSuit = effectiveSuit(currentTrick[0].card, trump);

  return currentTrick.slice(1).reduce(
    (winner, play) => (compareCardsForTrick(play.card, winner.card, ledSuit, trump) > 0 ? play : winner),
    currentTrick[0]
  );
}

function lowestCardAction(actions: Extract<LegalAction, { type: "play-card" }>[], trump: Suit): LegalAction {
  return actions.reduce((lowestAction, action) =>
    cardStrength(action.card, trump) < cardStrength(lowestAction.card, trump) ? action : lowestAction
  );
}

function scoreTrumpInterest(hand: readonly Card[], trump: Suit): number {
  return hand.reduce((score, card) => {
    if (isRightBower(card, trump)) {
      return score + 4;
    }

    if (isLeftBower(card, trump)) {
      return score + 3;
    }

    if (card.suit === trump && card.rank === "A") {
      return score + 2.5;
    }

    if (card.suit === trump) {
      return score + 1;
    }

    if (card.rank === "A") {
      return score + 0.5;
    }

    return score;
  }, 0);
}

function explainDecision(action: LegalAction): string {
  switch (action.type) {
    case "pass":
      return "MVP AI passed because the supplied hand did not meet the basic trump-interest threshold.";
    case "order-up":
    case "call-trump":
      return "MVP AI selected trump from the game engine legal-action set using a basic bower and trump-strength threshold.";
    case "discard":
      return "MVP AI discarded the lowest-value legal card for the selected trump.";
    case "go-alone":
      return action.alone
        ? "MVP AI chose to go alone because its trump-interest score was very strong."
        : "MVP AI chose to play with partner because the hand did not meet the loner threshold.";
    case "play-card":
      return "MVP AI selected a legal card using a basic trump-strength card-play heuristic.";
  }
}
