import { describe, expect, it } from "vitest";
import { EPIC_002_AI_CONFIG_ID } from "./index";
import { INITIAL_BIDDING_SCENARIOS, runInitialScenarioCatalog } from "./scenarios";

describe("EPIC-002 scenario catalog", () => {
  it("contains the six initial bidding and trump-selection scenarios", () => {
    expect(INITIAL_BIDDING_SCENARIOS.map((scenario) => scenario.id)).toEqual([
      "strong-right-bower-hand",
      "weak-off-suit-hand",
      "dealer-pickup-discard",
      "second-round-call",
      "partner-ordered-up",
      "loner-consideration"
    ]);
  });

  it("runs the initial catalog with versioned explanation metadata", () => {
    const results = runInitialScenarioCatalog();

    expect(results.every((result) => result.passed)).toBe(true);
    expect(results.every((result) => result.decision.configId === EPIC_002_AI_CONFIG_ID)).toBe(true);
    expect(results.every((result) => result.decision.explanation.ruleReferences.length > 0)).toBe(true);
    expect(results.every((result) => result.decision.scoreSummary.length > 0)).toBe(true);
  });
});
