"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import {
  filterProjectsByTech,
  getArchiveProjects,
  getProjectTechFilters,
} from "@/lib/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { duration, easeOut } from "@/lib/motion";

export function ProjectArchive() {
  const archive = useMemo(() => getArchiveProjects(projects), []);
  const filters = useMemo(() => getProjectTechFilters(archive), [archive]);
  const [expanded, setExpanded] = useState(false);
  const [tech, setTech] = useState("All");
  const visible = filterProjectsByTech(archive, tech);
  const reduced = usePrefersReducedMotion();

  return (
    <div className="mt-14">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-slate-400">
            Archive
          </p>
          <h3 className="mt-2 font-display text-2xl text-white">More projects</h3>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-sm text-white hover:border-cyan-200/40"
        >
          {expanded ? "Hide projects" : "Show more projects"}
        </button>
      </div>

      <AnimatePresence initial={false}>
        {expanded ? (
          <motion.div
            className="mt-8"
            initial={reduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: 8 }}
            transition={{ duration: duration.base, ease: easeOut }}
          >
            <div className="flex flex-wrap gap-2">
              {filters.map((filter) => {
                const active = filter === tech;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setTech(filter)}
                    className={`inline-flex min-h-11 items-center rounded-full px-3 text-xs font-medium transition-colors ${
                      active
                        ? "bg-cyan-200 text-slate-950"
                        : "border border-white/10 bg-white/[0.03] text-slate-200 hover:border-cyan-200/40"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
            {visible.length === 0 ? (
              <p className="mt-6 text-sm text-slate-400">No projects match this filter.</p>
            ) : (
              <motion.ul layout={!reduced} className="mt-6 grid gap-4 md:grid-cols-2">
                <AnimatePresence mode="popLayout">
                  {visible.map((project) => (
                    <motion.li
                      layout={!reduced}
                      key={project.id}
                      initial={reduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduced ? undefined : { opacity: 0, y: 6 }}
                      transition={{ duration: duration.fast, ease: easeOut }}
                      className="rounded-2xl border border-white/10 bg-white/[0.025] p-5"
                    >
                      <h4 className="font-display text-xl text-white">{project.name}</h4>
                      <p className="mt-2 text-sm leading-6 text-slate-300">
                        {project.impact}
                      </p>
                      {project.metrics ? (
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {project.metrics.map((metric) => (
                            <li
                              key={metric.label}
                              className="rounded-lg border border-white/10 px-2.5 py-1 text-[11px] text-slate-200"
                            >
                              {metric.value} {metric.label}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                      <ul className="mt-4 flex flex-wrap gap-2">
                        {project.stack.map((item) => (
                          <li
                            key={item}
                            className="rounded-full bg-white/5 px-2.5 py-1 text-[11px] text-slate-300"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </motion.ul>
            )}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
