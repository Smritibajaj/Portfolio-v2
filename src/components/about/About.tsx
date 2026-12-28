"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { aboutHighlights } from "@/data/profile";
import { Achievements } from "@/components/about/Achievements";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function About() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [40, -40]);

  return (
    <section id="about" ref={ref} className="relative px-6 py-24">
      <motion.div
        style={reduced ? undefined : { y }}
        className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">About</p>
          <h2 className="mt-3 font-display text-4xl text-white sm:text-5xl">
            Impact, systems, and product craft.
          </h2>
        </Reveal>
        <div className="space-y-4">
          {aboutHighlights.map((item, index) => (
            <Reveal key={item} delay={index * 0.08}>
              <article className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 text-slate-200">
                {item}
              </article>
            </Reveal>
          ))}
        </div>
      </motion.div>
      <div className="mx-auto max-w-6xl">
        <Achievements />
      </div>
    </section>
  );
}
