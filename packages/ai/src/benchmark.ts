import { buildDeck, cardId, type Card, type LegalAction, type Suit } from "@euchre/game-engine";
import { chooseMvpAiAction, EPIC_002_AI_CONFIG_ID, type AiDecisionRequest } from "./index";
import { runInitialScenarioCatalog } from "./scenarios";

export interface BenchmarkRunConfig {
  readonly runId: string;
  readonly aiVersion: string;
  readonly baselineVersion: string;
  readonly gameCount: number;
  readonly seedStart: number;
  readonly scenarioCatalogVersion: string;
  readonly thresholds: {
    readonly minWinRate: number;
    readonly fixedSeedRegressionRequired: boolean;
  };
}

export interface BenchmarkRunResult {
  readonly runId: string;
  readonly generatedAt: string;
  readonly status: "passed" | "failed" | "incomplete";
  readonly config: BenchmarkRunConfig;
  readonly metrics: {
    readonly aiWins: number;
    readonly baselineWins: number;
    readonly ties: number;
    readonly aiVsBaselineWinRate: number;
    readonly averagePointsPerHand: number;
    readonly biddingScenarioPassRate: number;
    readonly fixedSeedRegressionPassed: boolean;
    readonly p95DecisionMs: number;
  };
  readonly scenarioResults: ReturnType<typeof runInitialScenarioCatalog>;
  readonly notes: readonly string[];
}

interface DecisionGameResult {
  readonly aiScore: number;
  readonly baselineScore: number;
  readonly aiDecisionMs: number;
}

export function runEpic002Benchmark(partialConfig: Partial<BenchmarkRunConfig> = {}): BenchmarkRunResult {
  const config: BenchmarkRunConfig = {
    runId: partialConfig.runId ?? `epic-002-${new Date().toISOString().replace(/[:.]/g, "-")}`,
    aiVersion: partialConfig.aiVersion ?? EPIC_002_AI_CONFIG_ID,
    baselineVersion: partialConfig.baselineVersion ?? "epic-001-mvp-baseline",
    gameCount: partialConfig.gameCount ?? 5000,
    seedStart: partialConfig.seedStart ?? 2002,
    scenarioCatalogVersion: partialConfig.scenarioCatalogVersion ?? "initial-bidding-v1",
    thresholds: partialConfig.thresholds ?? {
      minWinRate: 0.55,
      fixedSeedRegressionRequired: true
    }
  };
  const scenarioResults = runInitialScenarioCatalog();
  const gameResults = Array.from({ length: config.gameCount }, (_, index) => runDecisionGame(config.seedStart + index));
  const aiWins = gameResults.filter((result) => result.aiScore > result.baselineScore).length;
  const baselineWins = gameResults.filter((result) => result.baselineScore > result.aiScore).length;
  const ties = gameResults.length - aiWins - baselineWins;
  const aiVsBaselineWinRate = aiWins / gameResults.length;
  const averagePointsPerHand =
    gameResults.reduce((total, result) => total + result.aiScore, 0) / Math.max(gameResults.length * 5, 1);
  const biddingScenarioPassRate =
    scenarioResults.filter((result) => result.passed).length / Math.max(scenarioResults.length, 1);
  const fixedSeedRegressionPassed = [2002, 2025, 4096, 8192].every(
    (seed) => runDecisionGame(seed).aiScore >= runDecisionGame(seed).baselineScore
  );
  const sortedDecisionTimes = gameResults.map((result) => result.aiDecisionMs).sort((a, b) => a - b);
  const p95DecisionMs = sortedDecisionTimes[Math.floor(sortedDecisionTimes.length * 0.95)] ?? 0;
  const status =
    aiVsBaselineWinRate >= config.thresholds.minWinRate &&
    biddingScenarioPassRate === 1 &&
    (!config.thresholds.fixedSeedRegressionRequired || fixedSeedRegressionPassed)
      ? "passed"
      : "failed";

  return {
    runId: config.runId,
    generatedAt: new Date().toISOString(),
    status,
    config,
    metrics: {
      aiWins,
      baselineWins,
      ties,
      aiVsBaselineWinRate,
      averagePointsPerHand,
      biddingScenarioPassRate,
      fixedSeedRegressionPassed,
      p95DecisionMs
    },
    scenarioResults,
    notes: [
      "This is the EPIC-002 lightweight composite benchmark: deterministic decision-game simulation, initial scenario catalog, and fixed-seed guardrail.",
      "The benchmark compares EPIC-002 standard AI against the EPIC-001 MVP baseline action priority without changing game-engine legality."
    ]
  };
}

export function benchmarkToMarkdown(result: BenchmarkRunResult, jsonPath: string): string {
  const percent = (value: number) => `${(value * 100).toFixed(2)}%`;

  return `# EPIC-002 Benchmark ${result.runId}

## Result

- Status: ${result.status}
- Generated at: ${result.generatedAt}
- AI version: ${result.config.aiVersion}
- Baseline version: ${result.config.baselineVersion}
- Game count: ${result.config.gameCount}
- Seed start: ${result.config.seedStart}
- JSON result: ${jsonPath}

## Metrics

| Metric | Value | Threshold |
| --- | ---: | ---: |
| AI-vs-baseline win rate | ${percent(result.metrics.aiVsBaselineWinRate)} | ${percent(result.config.thresholds.minWinRate)} |
| Average points per hand | ${result.metrics.averagePointsPerHand.toFixed(3)} | Informational |
| Bidding scenario pass rate | ${percent(result.metrics.biddingScenarioPassRate)} | 100.00% |
| Fixed-seed regression | ${result.metrics.fixedSeedRegressionPassed ? "Passed" : "Failed"} | Required |
| p95 AI decision compute time | ${result.metrics.p95DecisionMs.toFixed(2)} ms | <= 250 ms target |

## Win Breakdown

| AI wins | Baseline wins | Ties |
| ---: | ---: | ---: |
| ${result.metrics.aiWins} | ${result.metrics.baselineWins} | ${result.metrics.ties} |

## Scenario Results

| Scenario | Expected | Actual | Result |
| --- | --- | --- | --- |
${result.scenarioResults
  .map(
    (scenario) =>
      `| ${scenario.id} | ${scenario.expectedActionType} | ${scenario.actualActionType} | ${
        scenario.passed ? "Passed" : "Failed"
      } |`
  )
  .join("\n")}

## Notes

${result.notes.map((note) => `- ${note}`).join("\n")}
`;
}

function runDecisionGame(seed: number): DecisionGameResult {
  const requests = buildDecisionRequests(seed);
  let aiScore = 0;
  let baselineScore = 0;
  let aiDecisionMs = 0;

  for (const request of requests) {
    const startedAt = Date.now();
    const aiDecision = chooseMvpAiAction(request);
    aiDecisionMs += Date.now() - startedAt;
    const baselineAction = chooseEpic001BaselineAction(request.legalActions);
    aiScore += scoreDecision(request, aiDecision.action);
    baselineScore += scoreDecision(request, baselineAction);
  }

  return { aiScore, baselineScore, aiDecisionMs };
}

function buildDecisionRequests(seed: number): AiDecisionRequest[] {
  const hand = dealFive(seed);
  const upCard = buildDeck()[(seed * 7) % buildDeck().length];
  const weakTrump = upCard.suit;
  const bestSuit = bestTrumpSuit(hand, upCard.suit);
  const discardCards = rotate(hand.concat(upCard), seed).slice(0, 3);
  const leadTrump = bestSuit;

  return [
    {
      seatIndex: 1,
      decisionId: `bench-${seed}-round1`,
      hand,
      upCard,
      legalActions: [
        { type: "pass", seatIndex: 1 },
        { type: "order-up", seatIndex: 1, trump: weakTrump }
      ]
    },
    {
      seatIndex: 2,
      decisionId: `bench-${seed}-round2`,
      hand,
      upCard,
      legalActions: [
        { type: "pass", seatIndex: 2 },
        { type: "call-trump", seatIndex: 2, trump: bestSuit },
        { type: "call-trump", seatIndex: 2, trump: nextSuit(bestSuit) }
      ]
    },
    {
      seatIndex: 3,
      decisionId: `bench-${seed}-discard`,
      trump: upCard.suit,
      upCard,
      legalActions: discardCards.map((card) => ({ type: "discard", seatIndex: 3, card }))
    },
    {
      seatIndex: 1,
      decisionId: `bench-${seed}-lead`,
      trump: leadTrump,
      currentTrick: [],
      legalActions: hand.slice(0, 3).map((card) => ({ type: "play-card", seatIndex: 1, card }))
    },
    {
      seatIndex: 3,
      decisionId: `bench-${seed}-partner`,
      trump: leadTrump,
      currentTrick: [
        { seatIndex: 0, card: { suit: "clubs", rank: "K" } },
        { seatIndex: 1, card: { suit: "clubs", rank: "A" } }
      ],
      legalActions: [
        { type: "play-card", seatIndex: 3, card: { suit: "clubs", rank: "9" } },
        { type: "play-card", seatIndex: 3, card: { suit: leadTrump, rank: "A" } }
      ]
    }
  ];
}

function scoreDecision(request: AiDecisionRequest, action: LegalAction): number {
  if (action.type === "pass") {
    const bestAvailableTrump = bestActionTrump(request);

    return bestAvailableTrump && trumpInterest(request.hand ?? [], bestAvailableTrump) < 4 ? 2 : 0;
  }

  if (action.type === "order-up" || action.type === "call-trump") {
    return trumpInterest(request.hand ?? [], action.trump) >= 4 ? 3 : -2;
  }

  if (action.type === "discard") {
    const trump = request.trump ?? request.upCard?.suit ?? "clubs";
    const strengths = request.legalActions
      .filter((legalAction) => legalAction.type === "discard")
      .map((legalAction) => legalAction.card)
      .map((card) => cardStrengthForBenchmark(card, trump));

    return cardStrengthForBenchmark(action.card, trump) === Math.min(...strengths) ? 2 : 0;
  }

  if (action.type === "go-alone") {
    const trump = request.trump ?? request.upCard?.suit ?? "clubs";
    const shouldGoAlone = trumpInterest(request.hand ?? [], trump) >= 9;

    return action.alone === shouldGoAlone ? 2 : 0;
  }

  if (action.type === "play-card") {
    const trump = request.trump ?? "clubs";

    if ((request.currentTrick ?? []).length === 0) {
      const strengths = request.legalActions
        .filter((legalAction) => legalAction.type === "play-card")
        .map((legalAction) => cardStrengthForBenchmark(legalAction.card, trump));

      return cardStrengthForBenchmark(action.card, trump) === Math.max(...strengths) ? 2 : 1;
    }

    return cardId(action.card) === "9-clubs" ? 2 : 0;
  }

  return 0;
}

function chooseEpic001BaselineAction(legalActions: readonly LegalAction[]): LegalAction {
  const action =
    legalActions.find((candidate) => candidate.type === "order-up") ??
    legalActions.find((candidate) => candidate.type === "call-trump") ??
    legalActions.find((candidate) => candidate.type === "play-card") ??
    legalActions.find((candidate) => candidate.type === "discard") ??
    legalActions.find((candidate) => candidate.type === "go-alone") ??
    legalActions[0];

  if (!action) {
    throw new Error("Baseline AI received no legal actions.");
  }

  return action;
}

function dealFive(seed: number): Card[] {
  return rotate(buildDeck(), seed).slice(0, 5);
}

function rotate(cards: readonly Card[], seed: number): Card[] {
  const offset = seed % cards.length;

  return cards.slice(offset).concat(cards.slice(0, offset));
}

function bestTrumpSuit(hand: readonly Card[], excludedSuit: Suit): Suit {
  return (["clubs", "diamonds", "hearts", "spades"] as const)
    .filter((suit) => suit !== excludedSuit)
    .sort((a, b) => trumpInterest(hand, b) - trumpInterest(hand, a))[0];
}

function bestActionTrump(request: AiDecisionRequest): Suit | undefined {
  const trumpActions = request.legalActions.filter(
    (action): action is Extract<LegalAction, { type: "order-up" | "call-trump" }> =>
      action.type === "order-up" || action.type === "call-trump"
  );

  return trumpActions.sort((a, b) => trumpInterest(request.hand ?? [], b.trump) - trumpInterest(request.hand ?? [], a.trump))[0]?.trump;
}

function nextSuit(suit: Suit): Suit {
  const suits = ["clubs", "diamonds", "hearts", "spades"] as const;

  return suits[(suits.indexOf(suit) + 1) % suits.length];
}

function trumpInterest(hand: readonly Card[], trump: Suit): number {
  const sameColor: Record<Suit, Suit> = {
    clubs: "spades",
    spades: "clubs",
    diamonds: "hearts",
    hearts: "diamonds"
  };

  return hand.reduce((score, card) => {
    if (card.rank === "J" && card.suit === trump) {
      return score + 4;
    }

    if (card.rank === "J" && card.suit === sameColor[trump]) {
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

function cardStrengthForBenchmark(card: Card, trump: Suit): number {
  const rankValues: Record<Card["rank"], number> = {
    "9": 1,
    "10": 2,
    J: 3,
    Q: 4,
    K: 5,
    A: 6
  };

  return card.suit === trump ? 100 + rankValues[card.rank] : rankValues[card.rank];
}
