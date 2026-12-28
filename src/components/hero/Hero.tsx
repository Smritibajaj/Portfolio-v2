"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { canUseWebGL } from "@/lib/webgl";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CareerCaptionList, CareerStoryBar } from "./CareerStory";
import { HeroFallback } from "./HeroFallback";
import { SimmyAgent } from "./SimmyAgent";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
  loading: () => <HeroFallback />,
});

function subscribe() {
  return () => undefined;
}

function getWebGLSnapshot() {
  return canUseWebGL();
}

function getWebGLServerSnapshot() {
  return false;
}

export function Hero() {
  const reduced = usePrefersReducedMotion();
  const webgl = useSyncExternalStore(
    subscribe,
    getWebGLSnapshot,
    getWebGLServerSnapshot,
  );
  const showCanvas = webgl && !reduced;

  return (
    <section
      id="hero"
      className="relative overflow-x-hidden px-5 pb-12 pt-28 sm:px-6 lg:pt-24"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-full bg-[radial-gradient(ellipse_at_left,rgba(7,7,12,0.94),rgba(7,7,12,0.78)_38%,transparent_68%)] lg:w-[58%]" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(320px,0.95fr)]">
        <div className="max-w-xl">
          <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">
            Portfolio
          </p>
          <h1 className="mt-4 font-display text-5xl leading-[0.95] text-white sm:text-6xl lg:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-4 text-lg text-indigo-100 sm:text-xl">{profile.title}</p>
          <p className="mt-4 text-base leading-7 text-slate-200 sm:text-lg">
            {profile.summary}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <MagneticButton href="#projects">Explore Projects</MagneticButton>
            <MagneticButton href="#experience" variant="ghost">
              Experience
            </MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Get in Touch
            </MagneticButton>
          </div>
        </div>
        <div>
          <div className="relative h-[340px] overflow-hidden rounded-[28px] border border-white/10 bg-[#07070c]/50 sm:h-[420px] lg:h-[500px]">
            {showCanvas ? <HeroCanvas /> : <HeroFallback />}
          </div>
          {showCanvas ? <CareerStoryBar /> : <CareerCaptionList />}
        </div>
      </div>
      <div className="relative z-10 mx-auto mt-6 max-w-6xl">
        <SimmyAgent />
      </div>
    </section>
  );
}
