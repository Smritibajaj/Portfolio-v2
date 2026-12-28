"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { useRef } from "react";
import { experience } from "@/data/experience";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

export function Timeline() {
  const ref = useRef<HTMLElement>(null);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.8", "end 0.4"],
  });
  const scaleY = useSpring(scrollYProgress, { stiffness: 80, damping: 24 });

  return (
    <section id="experience" ref={ref} className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">
            Experience
          </p>
          <h2 className="mt-3 font-display text-4xl text-white sm:text-5xl">
            Career timeline
          </h2>
        </Reveal>
        <div className="relative mt-12 pl-8">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10" />
          <motion.div
            aria-hidden="true"
            className="absolute left-[11px] top-0 w-px origin-top bg-gradient-to-b from-cyan-300 via-indigo-400 to-violet-400 shadow-[0_0_18px_rgba(34,211,238,0.8)]"
            style={{
              height: "100%",
              scaleY: reduced ? 1 : scaleY,
            }}
          />
          <ol className="space-y-8">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.06}>
                <li className="relative rounded-3xl border border-white/10 bg-white/[0.03] p-5">
                  <span className="absolute -left-[29px] top-7 h-3.5 w-3.5 rounded-full border border-cyan-200 bg-cyan-300 shadow-[0_0_16px_rgba(34,211,238,0.9)]" />
                  <p className="text-xs uppercase tracking-[0.2em] text-violet-300">
                    {item.kind === "education" ? "Education" : "Role"}
                  </p>
                  <h3 className="mt-2 font-display text-2xl text-white">{item.org}</h3>
                  <p className="mt-1 text-sm text-cyan-100">
                    {item.period}
                    {item.location ? ` · ${item.location}` : ""}
                  </p>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.summary}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
