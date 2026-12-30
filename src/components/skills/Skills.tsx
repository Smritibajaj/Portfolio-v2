"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { duration, easeOut } from "@/lib/motion";

export function Skills() {
  const [active, setActive] = useState("All");
  const reduced = usePrefersReducedMotion();
  const categories = ["All", ...skills.map((group) => group.category)];
  const visible =
    active === "All" ? skills : skills.filter((group) => group.category === active);

  return (
    <section id="skills" className="px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">Skills</p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Depth across the stack
          </h2>
        </Reveal>
        <div className="mt-8 flex flex-wrap gap-2">
          {categories.map((category) => {
            const selected = category === active;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActive(category)}
                className={`inline-flex min-h-11 items-center rounded-full px-4 text-sm transition-colors ${
                  selected
                    ? "bg-white text-slate-950"
                    : "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-white/25"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <motion.div layout={!reduced} className="mt-8 grid gap-4 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {visible.map((group) => (
              <motion.article
                layout={!reduced}
                key={group.category}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0 }}
                transition={{ duration: duration.fast, ease: easeOut }}
                className="rounded-2xl border border-white/10 bg-white/[0.025] p-6"
              >
                <h3 className="font-display text-2xl text-white">{group.category}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-white/10 px-3 py-1.5 text-sm text-slate-200"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
