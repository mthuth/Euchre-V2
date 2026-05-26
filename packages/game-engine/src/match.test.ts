import { describe, expect, it } from "vitest";
import { applyAction, calculateHandScore, createInitialMatch, getLegalActions } from "./index";

describe("MVP match state", () => {
  it("creates one human seat, three AI seats, five cards each, and an up-card", () => {
    const state = createInitialMatch({ dealerIndex: 3, seed: 7 });

    expect(state.seats).toHaveLength(4);
    expect(state.seats.filter((seat) => seat.controller === "human")).toHaveLength(1);
    expect(state.seats.filter((seat) => seat.controller === "ai")).toHaveLength(3);
    expect(Object.values(state.hand.hands).every((hand) => hand.length === 5)).toBe(true);
    expect(state.hand.upCard).toBeDefined();
  });

  it("starts bidding left of dealer with pass and order-up actions", () => {
    const state = createInitialMatch({ dealerIndex: 3, seed: 7 });

    expect(state.hand.activeSeatIndex).toBe(0);
    expect(getLegalActions(state, 0).map((action) => action.type)).toEqual(["pass", "order-up"]);
  });

  it("moves to dealer discard when the up-card is ordered", () => {
    const state = createInitialMatch({ dealerIndex: 3, seed: 7 });
    const orderUp = getLegalActions(state, 0).find((action) => action.type === "order-up");
    const nextState = applyAction(state, orderUp!);

    expect(nextState.phase).toBe("dealer-discard");
    expect(nextState.hand.activeSeatIndex).toBe(3);
    expect(nextState.hand.hands[3]).toHaveLength(6);
  });

  it("blocks an illegal second-round call of the turned-up suit", () => {
    let state = createInitialMatch({ dealerIndex: 3, seed: 7 });

    for (let count = 0; count < 4; count += 1) {
      state = applyAction(state, getLegalActions(state, state.hand.activeSeatIndex)[0]);
    }

    const blocked = applyAction(state, { type: "call-trump", seatIndex: 0, trump: state.hand.upCard.suit });

    expect(blocked.phase).toBe("bidding");
    expect(blocked.recentMessage).toMatch(/blocked illegal/i);
  });

  it("passes out the hand with no score and rotates dealer after two all-pass rounds", () => {
    let state = createInitialMatch({ dealerIndex: 3, seed: 7 });

    for (let count = 0; count < 8; count += 1) {
      state = applyAction(state, getLegalActions(state, state.hand.activeSeatIndex)[0]);
    }

    expect(state.phase).toBe("bidding");
    expect(state.score).toEqual({ "north-south": 0, "east-west": 0 });
    expect(state.hand.dealerIndex).toBe(0);
    expect(state.recentMessage).toMatch(/passed out/i);
  });

  it("requires following the led suit and treats left bower as trump", () => {
    const state = createInitialMatch({ dealerIndex: 3, seed: 7 });
    const playingState = {
      ...state,
      phase: "playing" as const,
      hand: {
        ...state.hand,
        trump: "hearts" as const,
        activeSeatIndex: 0 as const,
        currentTrick: [{ seatIndex: 1 as const, card: { suit: "diamonds" as const, rank: "A" as const } }],
        hands: {
          ...state.hand.hands,
          0: [
            { suit: "diamonds" as const, rank: "J" as const },
            { suit: "diamonds" as const, rank: "9" as const },
            { suit: "clubs" as const, rank: "A" as const }
          ]
        }
      }
    };

    const legalCards = getLegalActions(playingState, 0).map((action) =>
      action.type === "play-card" ? `${action.card.rank}-${action.card.suit}` : action.type
    );

    expect(legalCards).toEqual(["9-diamonds"]);
  });

  it("scores maker point, sweep, euchre, and loner outcomes", () => {
    expect(calculateHandScore({ makerTeam: "north-south", makerTricks: 3, alone: false })).toEqual({
      scoringTeam: "north-south",
      points: 1,
      outcome: "maker-point"
    });
    expect(calculateHandScore({ makerTeam: "north-south", makerTricks: 5, alone: false })).toEqual({
      scoringTeam: "north-south",
      points: 2,
      outcome: "maker-sweep"
    });
    expect(calculateHandScore({ makerTeam: "north-south", makerTricks: 2, alone: false })).toEqual({
      scoringTeam: "east-west",
      points: 2,
      outcome: "euchre"
    });
    expect(calculateHandScore({ makerTeam: "north-south", makerTricks: 5, alone: true })).toEqual({
      scoringTeam: "north-south",
      points: 4,
      outcome: "lone-sweep"
    });
  });
});
