"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

type FlagshipCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

export function FlagshipCard({ project, index, onOpen }: FlagshipCardProps) {
  const reduced = usePrefersReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(420px circle at ${glowX}% ${glowY}%, rgba(34,211,238,0.18), transparent 42%)`;

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 10);
    rotateY.set((px - 0.5) * 12);
    glowX.set(px * 100);
    glowY.set(py * 100);
  }

  function resetTilt() {
    rotateX.set(0);
    rotateY.set(0);
    glowX.set(50);
    glowY.set(50);
  }

  return (
    <motion.button
      type="button"
      onClick={() => onOpen(project)}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        reduced
          ? undefined
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
            }
      }
      className="group relative overflow-hidden rounded-[28px] border border-white/10 bg-[#0c0c14] p-6 text-left shadow-[0_20px_80px_rgba(0,0,0,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={reduced ? undefined : { background: spotlight }}
      />
      <span className="relative text-xs uppercase tracking-[0.24em] text-cyan-300">
        0{index + 1}
      </span>
      <span className="relative mt-4 block font-display text-2xl text-white">
        {project.name}
      </span>
      <span className="relative mt-3 block text-sm leading-6 text-slate-300">
        {project.summary}
      </span>
      <span className="relative mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] text-slate-200"
          >
            {tech}
          </span>
        ))}
      </span>
      <span className="relative mt-6 inline-flex text-sm font-medium text-cyan-200">
        View details
      </span>
    </motion.button>
  );
}
