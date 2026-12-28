"use client";

import { HeroScene } from "./HeroScene";

export default function HeroCanvas() {
  return (
    <div className="pointer-events-none absolute inset-0">
      <HeroScene />
    </div>
  );
}
