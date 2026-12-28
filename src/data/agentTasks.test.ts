import { describe, expect, it } from "vitest";
import { AGENT_STEPS, agentTasks, writingStep } from "./agentTasks";

describe("agent tasks", () => {
  it("cycles through document AI, product UI, and an API service", () => {
    expect(agentTasks.map((task) => task.file)).toEqual([
      "src/ai/documentPipeline.ts",
      "src/components/ProductCard.tsx",
      "src/api/inference.service.ts",
    ]);
  });

  it("includes the live agent steps", () => {
    expect(AGENT_STEPS).toContain("→ Querying knowledge graph");
    expect(AGENT_STEPS).toContain("→ Running vitest (12/12 passed)");
    expect(AGENT_STEPS).toContain("→ Shipped to production");
    expect(writingStep(agentTasks[0].file)).toBe(
      "→ Writing src/ai/documentPipeline.ts",
    );
  });
});
