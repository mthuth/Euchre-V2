import { chooseMvpAiAction, EPIC_002_AI_CONFIG_ID, type AiDecisionRequest, type AiDecisionResult } from "./index";

export interface ScenarioCase {
  readonly id: string;
  readonly category: "bidding" | "discard" | "loner";
  readonly title: string;
  readonly request: AiDecisionRequest;
  readonly expectedActionType: AiDecisionResult["action"]["type"];
}

export interface ScenarioResult {
  readonly id: string;
  readonly passed: boolean;
  readonly expectedActionType: string;
  readonly actualActionType: string;
  readonly decision: AiDecisionResult;
}

export const INITIAL_BIDDING_SCENARIOS: ScenarioCase[] = [
  {
    id: "strong-right-bower-hand",
    category: "bidding",
    title: "Strong right-bower hand orders up trump",
    expectedActionType: "order-up",
    request: {
      seatIndex: 1,
      configId: EPIC_002_AI_CONFIG_ID,
      legalActions: [
        { type: "pass", seatIndex: 1 },
        { type: "order-up", seatIndex: 1, trump: "hearts" }
      ],
      hand: [
        { suit: "hearts", rank: "J" },
        { suit: "diamonds", rank: "J" },
        { suit: "hearts", rank: "A" },
        { suit: "clubs", rank: "9" },
        { suit: "spades", rank: "10" }
      ]
    }
  },
  {
    id: "weak-off-suit-hand",
    category: "bidding",
    title: "Weak off-suit hand passes",
    expectedActionType: "pass",
    request: {
      seatIndex: 1,
      configId: EPIC_002_AI_CONFIG_ID,
      legalActions: [
        { type: "pass", seatIndex: 1 },
        { type: "order-up", seatIndex: 1, trump: "hearts" }
      ],
      hand: [
        { suit: "clubs", rank: "9" },
        { suit: "clubs", rank: "10" },
        { suit: "diamonds", rank: "Q" },
        { suit: "spades", rank: "K" },
        { suit: "spades", rank: "10" }
      ]
    }
  },
  {
    id: "dealer-pickup-discard",
    category: "discard",
    title: "Dealer pickup discards low card",
    expectedActionType: "discard",
    request: {
      seatIndex: 3,
      configId: EPIC_002_AI_CONFIG_ID,
      trump: "hearts",
      legalActions: [
        { type: "discard", seatIndex: 3, card: { suit: "clubs", rank: "9" } },
        { type: "discard", seatIndex: 3, card: { suit: "hearts", rank: "A" } }
      ]
    }
  },
  {
    id: "second-round-call",
    category: "bidding",
    title: "Second round names strongest alternate suit",
    expectedActionType: "call-trump",
    request: {
      seatIndex: 2,
      configId: EPIC_002_AI_CONFIG_ID,
      legalActions: [
        { type: "pass", seatIndex: 2 },
        { type: "call-trump", seatIndex: 2, trump: "clubs" },
        { type: "call-trump", seatIndex: 2, trump: "spades" }
      ],
      hand: [
        { suit: "spades", rank: "J" },
        { suit: "clubs", rank: "J" },
        { suit: "spades", rank: "A" },
        { suit: "hearts", rank: "9" },
        { suit: "diamonds", rank: "10" }
      ]
    }
  },
  {
    id: "partner-ordered-up",
    category: "loner",
    title: "Partner-aware normal hand keeps partner",
    expectedActionType: "go-alone",
    request: {
      seatIndex: 0,
      configId: EPIC_002_AI_CONFIG_ID,
      trump: "hearts",
      legalActions: [
        { type: "go-alone", seatIndex: 0, alone: false },
        { type: "go-alone", seatIndex: 0, alone: true }
      ],
      hand: [
        { suit: "hearts", rank: "A" },
        { suit: "hearts", rank: "K" },
        { suit: "clubs", rank: "A" },
        { suit: "spades", rank: "9" },
        { suit: "diamonds", rank: "10" }
      ]
    }
  },
  {
    id: "loner-consideration",
    category: "loner",
    title: "Very strong trump hand considers loner",
    expectedActionType: "go-alone",
    request: {
      seatIndex: 0,
      configId: EPIC_002_AI_CONFIG_ID,
      trump: "hearts",
      legalActions: [
        { type: "go-alone", seatIndex: 0, alone: false },
        { type: "go-alone", seatIndex: 0, alone: true }
      ],
      hand: [
        { suit: "hearts", rank: "J" },
        { suit: "diamonds", rank: "J" },
        { suit: "hearts", rank: "A" },
        { suit: "hearts", rank: "K" },
        { suit: "hearts", rank: "Q" }
      ]
    }
  }
];

export function runInitialScenarioCatalog(): ScenarioResult[] {
  return INITIAL_BIDDING_SCENARIOS.map((scenario) => {
    const decision = chooseMvpAiAction({ ...scenario.request, decisionId: `scenario-${scenario.id}` });

    return {
      id: scenario.id,
      passed: decision.action.type === scenario.expectedActionType,
      expectedActionType: scenario.expectedActionType,
      actualActionType: decision.action.type,
      decision
    };
  });
}
