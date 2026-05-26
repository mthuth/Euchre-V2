import { describe, expect, it } from "vitest";
import { chooseMvpAiAction } from "./index";
import type { LegalAction } from "@euchre/game-engine";

describe("MVP AI boundary", () => {
  it("chooses only from the supplied legal actions", () => {
    const legalActions: LegalAction[] = [
      { type: "pass", seatIndex: 1 },
      { type: "order-up", seatIndex: 1, trump: "hearts" }
    ];

    const decision = chooseMvpAiAction({
      seatIndex: 1,
      legalActions,
      hand: [
        { suit: "hearts", rank: "J" },
        { suit: "diamonds", rank: "J" },
        { suit: "hearts", rank: "A" }
      ]
    });

    expect(legalActions).toContain(decision.action);
    expect(decision.configId).toBe("epic-002-standard-v0");
    expect(decision.explanation.ruleReferences.length).toBeGreaterThan(0);
    expect(decision.scoreSummary.length).toBe(2);
  });

  it("orders up a strong trump hand", () => {
    const decision = chooseMvpAiAction({
      seatIndex: 1,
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
    });

    expect(decision.action.type).toBe("order-up");
  });

  it("passes a weak trump hand", () => {
    const decision = chooseMvpAiAction({
      seatIndex: 1,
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
    });

    expect(decision.action.type).toBe("pass");
  });

  it("avoids overtaking partner when partner is winning and a low legal card exists", () => {
    const decision = chooseMvpAiAction({
      seatIndex: 3,
      trump: "hearts",
      currentTrick: [
        { seatIndex: 0, card: { suit: "clubs", rank: "K" } },
        { seatIndex: 1, card: { suit: "clubs", rank: "A" } }
      ],
      legalActions: [
        { type: "play-card", seatIndex: 3, card: { suit: "clubs", rank: "9" } },
        { type: "play-card", seatIndex: 3, card: { suit: "hearts", rank: "A" } }
      ]
    });

    expect(decision.action).toEqual({ type: "play-card", seatIndex: 3, card: { suit: "clubs", rank: "9" } });
  });

  it("fails fast if the engine supplies no legal actions", () => {
    expect(() => chooseMvpAiAction({ seatIndex: 1, legalActions: [] })).toThrow("no legal actions");
  });
});
