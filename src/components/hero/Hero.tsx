"use client";

import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { profile } from "@/data/profile";
import { canUseWebGL } from "@/lib/webgl";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroFallback } from "./HeroFallback";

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
      className="relative isolate flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-36 md:pt-28"
    >
      <HeroFallback />
      {showCanvas ? <HeroCanvas /> : null}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#07070c] via-[#07070c]/78 to-transparent md:via-[#07070c]/55"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[1] h-40 bg-gradient-to-t from-[#07070c] to-transparent"
      />
      <div className="relative z-10 mx-auto w-full max-w-6xl">
        <p className="text-xs uppercase tracking-[0.32em] text-cyan-300">
          Portfolio
        </p>
        <h1 className="mt-5 max-w-4xl font-display text-5xl leading-[0.95] text-white drop-shadow-[0_8px_24px_rgba(7,7,12,0.85)] sm:text-7xl lg:text-8xl">
          {profile.name}
        </h1>
        <p className="mt-5 text-lg text-indigo-100 drop-shadow-[0_4px_16px_rgba(7,7,12,0.9)] sm:text-xl">
          {profile.title}
        </p>
        <p className="mt-6 max-w-2xl text-base leading-7 text-slate-200 drop-shadow-[0_4px_16px_rgba(7,7,12,0.9)] sm:text-lg">
          {profile.summary}
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <MagneticButton href="#projects">Explore Projects</MagneticButton>
          <MagneticButton href="#experience" variant="ghost">
            Experience
          </MagneticButton>
          <MagneticButton href="#contact" variant="ghost">
            Get in Touch
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
