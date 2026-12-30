"use client";

import dynamic from "next/dynamic";
import { useCallback, useState, useSyncExternalStore } from "react";
import { credibility, profile } from "@/data/profile";
import { canUseWebGL } from "@/lib/webgl";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { CareerCaptionList, CareerStoryBar } from "./CareerStory";
import { HeroFallback } from "./HeroFallback";
import { SimmyAgent } from "./SimmyAgent";

const HeroCanvas = dynamic(() => import("./HeroCanvas"), {
  ssr: false,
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

function subscribeMounted() {
  return () => undefined;
}

function getMountedSnapshot() {
  return true;
}

function getMountedServerSnapshot() {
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
  const [canvasReady, setCanvasReady] = useState(false);
  const mounted = useSyncExternalStore(
    subscribeMounted,
    getMountedSnapshot,
    getMountedServerSnapshot,
  );
  const onCanvasReady = useCallback(() => setCanvasReady(true), []);
  const fallbackMode = mounted && (!webgl || reduced);

  return (
    <section
      id="hero"
      className="relative overflow-x-hidden px-5 pb-12 pt-24 sm:px-6 lg:pt-28"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] hidden w-[52%] bg-[linear-gradient(90deg,rgba(7,7,12,0.92),rgba(7,7,12,0.55)_62%,transparent)] lg:block" />
      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(300px,0.9fr)]">
        <div className="max-w-xl">
          <p className="hero-enter text-xs uppercase tracking-[0.28em] text-cyan-200/90">
            {profile.location}
          </p>
          <h1 className="hero-enter hero-enter-2 mt-3 font-display text-[2.6rem] leading-[0.98] text-white sm:text-6xl lg:text-[4.25rem]">
            {profile.name}
          </h1>
          <p className="hero-enter hero-enter-3 mt-4 max-w-lg text-lg leading-7 text-slate-100 sm:text-xl">
            {profile.positioning}
          </p>
          <ul className="hero-enter hero-enter-4 mt-5 flex flex-wrap gap-2">
            {credibility.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-200"
              >
                {item}
              </li>
            ))}
          </ul>
          <p className="hero-enter hero-enter-4 mt-4 max-w-lg text-sm leading-6 text-slate-300 sm:text-base">
            {profile.summary}
          </p>
          <div className="hero-enter hero-enter-5 mt-7 flex flex-wrap gap-3">
            <MagneticButton href="#projects">View work</MagneticButton>
            <MagneticButton href="#contact" variant="ghost">
              Get in touch
            </MagneticButton>
          </div>
        </div>
        <div>
          <div className="relative h-[280px] overflow-hidden rounded-[24px] border border-white/10 bg-[#07070c] sm:h-[380px] lg:h-[460px]">
            <div
              className={`absolute inset-0 transition-opacity duration-300 ${
                showCanvas && canvasReady ? "opacity-0" : "opacity-100"
              }`}
            >
              <HeroFallback />
            </div>
            {showCanvas ? (
              <div
                className={`absolute inset-0 transition-opacity duration-500 ${
                  canvasReady ? "opacity-100" : "opacity-0"
                }`}
              >
                <HeroCanvas onReady={onCanvasReady} />
              </div>
            ) : null}
          </div>
          {fallbackMode ? <CareerCaptionList /> : <CareerStoryBar />}
        </div>
      </div>
      <div className="relative z-10 mx-auto mt-6 max-w-6xl">
        <SimmyAgent />
      </div>
    </section>
  );
}
