"use client";

import { useState } from "react";
import { skills } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";

export function Skills() {
  const [active, setActive] = useState("All");
  const categories = ["All", ...skills.map((group) => group.category)];
  const visible =
    active === "All" ? skills : skills.filter((group) => group.category === active);

  return (
    <section id="skills" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-300">Skills</p>
          <h2 className="mt-3 font-display text-4xl text-white sm:text-5xl">
            Tools I ship with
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
                className={`rounded-full px-4 py-2 text-sm transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                  selected
                    ? "bg-violet-400 text-slate-950"
                    : "border border-white/10 bg-white/5 text-slate-200 hover:border-violet-300/50"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          {visible.map((group) => (
            <article
              key={group.category}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-6"
            >
              <h3 className="font-display text-2xl text-white">{group.category}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-sm text-cyan-50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
