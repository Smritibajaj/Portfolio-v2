import { describe, expect, it } from "vitest";
import { BUILD_STAGES, stageIndex } from "./buildCycle";

describe("build cycle", () => {
  it("names the three assembly stages", () => {
    expect(BUILD_STAGES).toEqual([
      "01 · Linking Knowledge Graph",
      "02 · Synthesizing AI Workflows",
      "03 · Assembling Product Core",
    ]);
  });

  it("advances a stage every three seconds and wraps", () => {
    expect(stageIndex(0)).toBe(0);
    expect(stageIndex(2999)).toBe(0);
    expect(stageIndex(3000)).toBe(1);
    expect(stageIndex(6000)).toBe(2);
    expect(stageIndex(9000)).toBe(0);
  });
});
