export const BUILD_CYCLE_MS = 9000;

export const BUILD_STAGES = [
  "01 · Linking Knowledge Graph",
  "02 · Synthesizing AI Workflows",
  "03 · Assembling Product Core",
] as const;

export function stageIndex(elapsedMs: number): number {
  const cycle =
    ((elapsedMs % BUILD_CYCLE_MS) + BUILD_CYCLE_MS) % BUILD_CYCLE_MS;
  return Math.min(BUILD_STAGES.length - 1, Math.floor(cycle / 3000));
}

export function stageProgress(elapsedMs: number): number {
  const cycle =
    ((elapsedMs % BUILD_CYCLE_MS) + BUILD_CYCLE_MS) % BUILD_CYCLE_MS;
  return (cycle % 3000) / 3000;
}
