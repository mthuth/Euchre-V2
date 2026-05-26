import { describe, expect, it } from "vitest";
import {
  buildDeck,
  cardId,
  cardStrength,
  compareCardsForTrick,
  effectiveSuit,
  isLeftBower,
  isRightBower,
  secondRoundTrumpOptions
} from "./index";

describe("MVP standard Euchre card rules", () => {
  it("builds a standard 24-card euchre deck", () => {
    const deck = buildDeck();
    const uniqueIds = new Set(deck.map(cardId));

    expect(deck).toHaveLength(24);
    expect(uniqueIds.size).toBe(24);
    expect(uniqueIds).toContain("9-clubs");
    expect(uniqueIds).toContain("A-spades");
  });

  it("treats right bower as the highest trump", () => {
    const rightBower = { suit: "hearts", rank: "J" } as const;
    const aceTrump = { suit: "hearts", rank: "A" } as const;

    expect(isRightBower(rightBower, "hearts")).toBe(true);
    expect(cardStrength(rightBower, "hearts")).toBeGreaterThan(cardStrength(aceTrump, "hearts"));
  });

  it("treats left bower as trump instead of its printed suit", () => {
    const leftBower = { suit: "diamonds", rank: "J" } as const;

    expect(isLeftBower(leftBower, "hearts")).toBe(true);
    expect(effectiveSuit(leftBower, "hearts")).toBe("hearts");
  });

  it("ranks left bower below right bower and above ace trump", () => {
    const rightBower = { suit: "hearts", rank: "J" } as const;
    const leftBower = { suit: "diamonds", rank: "J" } as const;
    const aceTrump = { suit: "hearts", rank: "A" } as const;

    expect(cardStrength(rightBower, "hearts")).toBeGreaterThan(cardStrength(leftBower, "hearts"));
    expect(cardStrength(leftBower, "hearts")).toBeGreaterThan(cardStrength(aceTrump, "hearts"));
  });

  it("resolves a trick with trump over led suit", () => {
    const aceClubs = { suit: "clubs", rank: "A" } as const;
    const nineHearts = { suit: "hearts", rank: "9" } as const;

    expect(compareCardsForTrick(nineHearts, aceClubs, "clubs", "hearts")).toBeGreaterThan(0);
  });

  it("excludes the up-card suit from second-round trump options", () => {
    expect(secondRoundTrumpOptions("spades")).toEqual(["clubs", "diamonds", "hearts"]);
  });
});
