"use client";

import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import type { PointerEvent } from "react";
import type { Project } from "@/data/projects";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { springTilt } from "@/lib/motion";

type FlagshipCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
};

export function FlagshipCard({ project, index, onOpen }: FlagshipCardProps) {
  const reduced = usePrefersReducedMotion();
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const smoothX = useSpring(rotateX, springTilt);
  const smoothY = useSpring(rotateY, springTilt);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${glowX}% ${glowY}%, rgba(165,243,252,0.1), transparent 46%)`;

  function handlePointerMove(event: PointerEvent<HTMLButtonElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateX.set((0.5 - py) * 6);
    rotateY.set((px - 0.5) * 7);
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
              rotateX: smoothX,
              rotateY: smoothY,
              transformPerspective: 1000,
            }
      }
      className="group relative h-full overflow-hidden rounded-[24px] border border-white/10 bg-[#0c0c14] p-6 text-left transition-colors hover:border-white/20"
    >
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={reduced ? undefined : { background: spotlight }}
      />
      <span className="relative flex items-center justify-between gap-3">
        <span className="text-xs uppercase tracking-[0.22em] text-slate-400">
          0{index + 1}
        </span>
        {project.role ? (
          <span className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-200">
            {project.role}
          </span>
        ) : null}
      </span>
      <span className="relative mt-4 block font-display text-2xl text-white">
        {project.name}
      </span>
      <span className="relative mt-3 block text-sm leading-6 text-slate-300">
        {project.impact}
      </span>
      {project.metrics ? (
        <span className="relative mt-4 flex flex-wrap gap-2">
          {project.metrics.map((metric) => (
            <span
              key={metric.label}
              className="rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2"
            >
              <span className="block text-sm font-semibold text-white">{metric.value}</span>
              <span className="block text-[11px] text-slate-400">{metric.label}</span>
            </span>
          ))}
        </span>
      ) : null}
      <span className="relative mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-slate-300"
          >
            {tech}
          </span>
        ))}
      </span>
      <span className="relative mt-6 inline-flex min-h-11 items-center text-sm font-medium text-cyan-100">
        View details
      </span>
    </motion.button>
  );
}
