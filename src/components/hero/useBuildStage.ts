"use client";

import { useEffect, useState } from "react";
import { stageIndex } from "@/lib/buildCycle";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function useBuildStage(): number {
  const reduced = usePrefersReducedMotion();
  const [stage, setStage] = useState(() =>
    typeof performance === "undefined" ? 0 : stageIndex(performance.now()),
  );

  useEffect(() => {
    if (reduced) return;
    const timer = window.setInterval(() => {
      setStage(stageIndex(performance.now()));
    }, 200);
    return () => window.clearInterval(timer);
  }, [reduced]);

  return reduced ? 2 : stage;
}
