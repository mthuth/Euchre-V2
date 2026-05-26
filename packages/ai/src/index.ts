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

export const EPIC_002_AI_CONFIG_ID = "epic-002-standard-v0";

export interface AiDecisionRequest {
  readonly seatIndex: number;
  readonly legalActions: readonly LegalAction[];
  readonly decisionId?: string;
  readonly configId?: string;
  readonly hand?: readonly Card[];
  readonly upCard?: Card;
  readonly trump?: Suit;
  readonly currentTrick?: readonly TrickPlay[];
}

export interface AiScoreSummary {
  readonly actionKey: string;
  readonly actionType: LegalAction["type"];
  readonly score: number;
  readonly reasons: readonly string[];
}

export interface AiExplanation {
  readonly primaryReason: string;
  readonly ruleReferences: readonly string[];
  readonly heuristicReferences: readonly string[];
  readonly materialFacts: readonly string[];
  readonly displayText: string;
}

export interface AiDecisionResult {
  readonly decisionId: string;
  readonly configId: string;
  readonly action: LegalAction;
  readonly reason: string;
  readonly explanation: AiExplanation;
  readonly scoreSummary: readonly AiScoreSummary[];
  readonly tieBreak: string;
  readonly elapsedMs: number;
}

export function chooseMvpAiAction(request: AiDecisionRequest): AiDecisionResult {
  const startedAt = Date.now();
  const configId = request.configId ?? EPIC_002_AI_CONFIG_ID;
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
    decisionId: request.decisionId ?? createDecisionId(request.seatIndex),
    configId,
    action: preferredAction,
    reason: explainDecision(preferredAction).primaryReason,
    explanation: explainDecision(preferredAction),
    scoreSummary: scoreLegalActions(request),
    tieBreak: "deterministic-action-priority-then-card-strength",
    elapsedMs: Date.now() - startedAt
  };
}

export function scoreLegalActions(request: AiDecisionRequest): AiScoreSummary[] {
  const trump = request.trump ?? request.upCard?.suit ?? "clubs";

  return request.legalActions.map((action) => {
    if (action.type === "pass") {
      return {
        actionKey: actionIdentity(action),
        actionType: action.type,
        score: 0,
        reasons: ["BR-012: pass is legal when supplied by the game engine"]
      };
    }

    if (action.type === "order-up" || action.type === "call-trump") {
      const score = scoreTrumpInterest(request.hand ?? [], action.trump);

      return {
        actionKey: actionIdentity(action),
        actionType: action.type,
        score,
        reasons: [`HEUR-BID-001: trump-interest score ${score} for ${action.trump}`]
      };
    }

    if (action.type === "discard" || action.type === "play-card") {
      return {
        actionKey: actionIdentity(action),
        actionType: action.type,
        score: cardStrength(action.card, trump),
        reasons: [`HEUR-CARD-001: card strength ${cardStrength(action.card, trump)} under ${trump} trump`]
      };
    }

    return {
      actionKey: actionIdentity(action),
      actionType: action.type,
      score: action.alone ? 1 : 0,
      reasons: [action.alone ? "HEUR-LONER-001: lone option considered" : "HEUR-LONER-002: partner option considered"]
    };
  });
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

function explainDecision(action: LegalAction): AiExplanation {
  switch (action.type) {
    case "pass":
      return {
        primaryReason: "The hand did not meet the trump-interest threshold.",
        ruleReferences: ["BR-012", "BR-013"],
        heuristicReferences: ["HEUR-BID-001"],
        materialFacts: ["AI can only pass when pass is supplied as a legal action."],
        displayText: "Passed because the hand did not have enough trump strength for this bidding round."
      };
    case "order-up":
    case "call-trump":
      return {
        primaryReason: "The hand met the trump-interest threshold.",
        ruleReferences: ["BR-012", "BR-013", "SR-005", "SR-006"],
        heuristicReferences: ["HEUR-BID-001"],
        materialFacts: [`Selected ${action.trump} from the legal trump actions supplied by the game engine.`],
        displayText: `Selected ${action.trump} because bowers, trump cards, and aces made it the strongest legal option.`
      };
    case "discard":
      return {
        primaryReason: "The selected card had the lowest value under the chosen trump.",
        ruleReferences: ["BR-012", "SR-005"],
        heuristicReferences: ["HEUR-DISCARD-001", "HEUR-CARD-001"],
        materialFacts: ["Dealer discard actions are supplied by the game engine after order-up."],
        displayText: "Discarded the lowest-value legal card after picking up the up-card."
      };
    case "go-alone":
      return {
        primaryReason: action.alone ? "The hand met the loner threshold." : "The hand did not meet the loner threshold.",
        ruleReferences: ["BR-012", "SR-016", "SR-017"],
        heuristicReferences: ["HEUR-LONER-001"],
        materialFacts: ["Going alone is only considered after trump is made."],
        displayText: action.alone
          ? "Chose to go alone because the trump-strength score was very high."
          : "Chose to keep partner because the hand was not strong enough for a loner attempt."
      };
    case "play-card":
      return {
        primaryReason: "The card best fit the current legal play heuristic.",
        ruleReferences: ["BR-012", "BR-014", "SR-012", "SR-013"],
        heuristicReferences: ["HEUR-CARD-001", "HEUR-PARTNER-001"],
        materialFacts: ["Card choices are constrained to legal plays supplied by the game engine."],
        displayText: "Played a legal card using trick context, trump strength, and partner-aware protection."
      };
  }
}

function actionIdentity(action: LegalAction): string {
  if ("card" in action) {
    return `${action.type}:${action.seatIndex}:${action.card.rank}-${action.card.suit}`;
  }

  if ("trump" in action) {
    return `${action.type}:${action.seatIndex}:${action.trump}`;
  }

  if ("alone" in action) {
    return `${action.type}:${action.seatIndex}:${action.alone}`;
  }

  return `${action.type}:${action.seatIndex}`;
}

function createDecisionId(seatIndex: number): string {
  return `ai-${seatIndex}-${Date.now().toString(36)}`;
}
