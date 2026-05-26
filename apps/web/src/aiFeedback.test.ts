import { describe, expect, it } from "vitest";
import {
  AI_FEEDBACK_RETENTION_LIMIT,
  clearAiFeedback,
  exportAiFeedback,
  loadAiFeedback,
  saveAiFeedback
} from "./aiFeedback";
import type { AiDecisionResult } from "@euchre/ai";

const decision: AiDecisionResult = {
  decisionId: "decision-1",
  configId: "epic-002-standard-v0",
  action: { type: "pass", seatIndex: 1 },
  reason: "reason",
  explanation: {
    primaryReason: "primary",
    displayText: "display",
    ruleReferences: ["BR-012"],
    heuristicReferences: ["HEUR-BID-001"],
    materialFacts: ["fact"]
  },
  scoreSummary: [],
  tieBreak: "none",
  elapsedMs: 0
};

describe("AI feedback storage", () => {
  it("saves, exports, caps, and clears local feedback entries", () => {
    window.localStorage.clear();

    for (let index = 0; index < AI_FEEDBACK_RETENTION_LIMIT + 1; index += 1) {
      saveAiFeedback({ ...decision, decisionId: `decision-${index}` }, `feedback ${index}`);
    }

    const entries = loadAiFeedback();
    const exported = JSON.parse(exportAiFeedback()) as { entries: unknown[] };

    expect(entries).toHaveLength(AI_FEEDBACK_RETENTION_LIMIT);
    expect(entries[0].text).toBe(`feedback ${AI_FEEDBACK_RETENTION_LIMIT}`);
    expect(exported.entries).toHaveLength(AI_FEEDBACK_RETENTION_LIMIT);

    clearAiFeedback();

    expect(loadAiFeedback()).toEqual([]);
  });
});
