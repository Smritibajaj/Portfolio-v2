"use client";

import { HeroScene } from "./HeroScene";

export default function HeroCanvas({ onReady }: { onReady?: () => void }) {
  return (
    <div className="absolute inset-0">
      <HeroScene onReady={onReady} />
    </div>
  );
}
