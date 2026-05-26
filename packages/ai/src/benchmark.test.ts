import { describe, expect, it } from "vitest";
import { benchmarkToMarkdown, runEpic002Benchmark } from "./benchmark";

describe("EPIC-002 benchmark", () => {
  it("runs a smoke benchmark with required metrics and report content", () => {
    const result = runEpic002Benchmark({
      runId: "test-run",
      gameCount: 100,
      seedStart: 2002
    });
    const markdown = benchmarkToMarkdown(result, "reports/epic-002/benchmarks/test-run.json");

    expect(result.status).toBe("passed");
    expect(result.metrics.aiVsBaselineWinRate).toBeGreaterThanOrEqual(0.55);
    expect(result.metrics.biddingScenarioPassRate).toBe(1);
    expect(result.metrics.fixedSeedRegressionPassed).toBe(true);
    expect(result.metrics.p95DecisionMs).toBeLessThanOrEqual(250);
    expect(markdown).toContain("AI-vs-baseline win rate");
  });
});
