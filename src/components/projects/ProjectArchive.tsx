"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import {
  filterProjectsByTech,
  getArchiveProjects,
  getProjectTechFilters,
} from "@/lib/projects";

export function ProjectArchive() {
  const archive = useMemo(() => getArchiveProjects(projects), []);
  const filters = useMemo(() => getProjectTechFilters(archive), [archive]);
  const [expanded, setExpanded] = useState(false);
  const [tech, setTech] = useState("All");
  const visible = filterProjectsByTech(archive, tech);

  return (
    <div className="mt-16">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-violet-300">
            Archive
          </p>
          <h3 className="mt-2 font-display text-2xl text-white">More projects</h3>
        </div>
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          className="rounded-full border border-white/15 px-4 py-2 text-sm text-white hover:border-cyan-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          {expanded ? "Hide projects" : "Show more projects"}
        </button>
      </div>

      {expanded ? (
        <div className="mt-8">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => {
              const active = filter === tech;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setTech(filter)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                    active
                      ? "bg-cyan-300 text-slate-950"
                      : "border border-white/10 bg-white/5 text-slate-200 hover:border-cyan-300/40"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
          <ul className="mt-6 grid gap-4 md:grid-cols-2">
            {visible.map((project) => (
              <li
                key={project.id}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-5"
              >
                <h4 className="font-display text-xl text-white">{project.name}</h4>
                <p className="mt-2 text-sm leading-6 text-slate-300">
                  {project.summary}
                </p>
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
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </div>
  );
}
