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
  const scaleY = useSpring(scrollYProgress, { stiffness: 90, damping: 26 });

  return (
    <section id="experience" ref={ref} className="px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">
            Experience
          </p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Selected roles
          </h2>
        </Reveal>
        <div className="relative mt-10 pl-8">
          <div className="absolute bottom-0 left-[11px] top-0 w-px bg-white/10" />
          <motion.div
            aria-hidden="true"
            className="absolute left-[11px] top-0 w-px origin-top bg-cyan-200/70"
            style={{
              height: "100%",
              scaleY: reduced ? 1 : scaleY,
            }}
          />
          <ol className="space-y-6">
            {experience.map((item, index) => (
              <Reveal key={item.id} delay={index * 0.05}>
                <li className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                  <span className="absolute -left-[29px] top-7 h-3 w-3 rounded-full border border-cyan-100 bg-cyan-200" />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-display text-2xl text-white">{item.org}</h3>
                    <p className="text-sm text-slate-400">
                      {item.period}
                      {item.location ? ` · ${item.location}` : ""}
                    </p>
                  </div>
                  {item.role ? (
                    <p className="mt-1 text-sm text-cyan-100">{item.role}</p>
                  ) : null}
                  <p className="mt-2 text-sm leading-6 text-slate-300">{item.summary}</p>
                  {item.kind === "work" ? (
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-6 text-slate-300">
                      {item.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
