"use client";

import { useEffect, useState } from "react";
import { stageIndex } from "@/lib/buildCycle";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useBuildStage(): number {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const update = () => setStage(stageIndex(performance.now()));
    update();
    const timer = window.setInterval(update, 200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return reduced ? 2 : stage;
}
