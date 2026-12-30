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
  const y = useTransform(scrollYProgress, [0, 1], [16, -16]);

  return (
    <section id="about" ref={ref} className="relative px-5 py-20 sm:px-6">
      <motion.div
        style={reduced ? undefined : { y }}
        className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[0.9fr_1.1fr]"
      >
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">About</p>
          <h2 className="mt-3 max-w-md font-display text-3xl text-white sm:text-4xl">
            Eight years of product engineering.
          </h2>
        </Reveal>
        <div className="space-y-3">
          {aboutHighlights.map((item, index) => (
            <Reveal key={item} delay={index * 0.06}>
              <article className="rounded-2xl border border-white/10 bg-white/[0.025] p-5 text-sm leading-6 text-slate-200 sm:text-base">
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
