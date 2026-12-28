"use client";

import { BUILD_STAGES } from "@/lib/buildCycle";
import { useBuildStage } from "./useBuildStage";

export function BuildStagePill() {
  const stage = useBuildStage();

  return (
    <p className="mx-auto mt-3 w-fit rounded-full border border-white/15 bg-[#0c0c16]/80 px-4 py-2 text-xs tracking-wide text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.15)] backdrop-blur">
      {BUILD_STAGES[stage]}
    </p>
  );
}
