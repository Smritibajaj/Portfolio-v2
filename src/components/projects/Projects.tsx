"use client";

import { useEffect, useState } from "react";
import { projects } from "@/data/projects";
import { OPEN_FLAGSHIP_EVENT } from "@/lib/openFlagship";
import { getFlagshipProjects } from "@/lib/projects";
import type { Project } from "@/data/projects";
import { Reveal } from "@/components/ui/Reveal";
import { FlagshipCard } from "./FlagshipCard";
import { ProjectArchive } from "./ProjectArchive";
import { ProjectModal } from "./ProjectModal";

export function Projects() {
  const flagship = getFlagshipProjects(projects);
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    function onOpen(event: Event) {
      const id = (event as CustomEvent<string>).detail;
      const project = projects.find((item) => item.id === id && item.flagship);
      if (project) setActive(project);
    }
    window.addEventListener(OPEN_FLAGSHIP_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_FLAGSHIP_EVENT, onOpen);
  }, []);

  return (
    <section id="projects" className="px-5 py-20 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.24em] text-cyan-200/90">
            Projects
          </p>
          <h2 className="mt-3 font-display text-3xl text-white sm:text-4xl">
            Flagship work
          </h2>
        </Reveal>
        <div className="mt-8 grid gap-5 lg:grid-cols-2">
          {flagship.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.05}>
              <FlagshipCard
                project={project}
                index={index}
                onOpen={setActive}
              />
            </Reveal>
          ))}
        </div>
        <ProjectArchive />
      </div>
      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  );
}
