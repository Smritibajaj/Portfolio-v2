"use client";

import { useEffect, useState } from "react";
import {
  AGENT_STEPS,
  agentTasks,
  writingStep,
  type AgentTask,
} from "@/data/agentTasks";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import { useBuildStage } from "./useBuildStage";

const KEYWORDS = new Set([
  "export",
  "async",
  "function",
  "const",
  "return",
  "await",
  "class",
]);

type Phase = "query" | "write" | "test" | "ship";

function HighlightedCode({ code }: { code: string }) {
  const parts = code.split(/(\s+|\/\/.*|"(?:\\.|[^"])*"|[A-Za-z_][\w]*)/g);
  return parts.map((part, index) => {
    if (KEYWORDS.has(part)) {
      return (
        <span key={`${part}-${index}`} className="text-cyan-300">
          {part}
        </span>
      );
    }
    if (part.startsWith('"')) {
      return (
        <span key={`${part}-${index}`} className="text-emerald-300">
          {part}
        </span>
      );
    }
    if (part.startsWith("//")) {
      return (
        <span key={`${part}-${index}`} className="text-slate-500">
          {part}
        </span>
      );
    }
    return <span key={`${part}-${index}`}>{part}</span>;
  });
}

function stepsFor(task: AgentTask): string[] {
  return [
    AGENT_STEPS[0],
    writingStep(task.file),
    AGENT_STEPS[2],
    AGENT_STEPS[3],
  ];
}

export function SimmyAgent() {
  const reduced = usePrefersReducedMotion();
  const stage = useBuildStage();
  const [taskIndex, setTaskIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [phase, setPhase] = useState<Phase>(reduced ? "ship" : "query");
  const [typed, setTyped] = useState(reduced ? agentTasks[0].code.length : 0);
  const task = agentTasks[taskIndex];
  const accent = ["border-cyan-300/30", "border-violet-300/40", "border-emerald-300/40"][
    stage
  ];

  useEffect(() => {
    if (reduced) {
      return;
    }
    if (paused) return;

    const timer = window.setInterval(() => {
      setPhase((current) => {
        if (current === "query") return "write";
        if (current === "test") return "ship";
        return current;
      });
      setTyped((count) => {
        if (phase !== "write") return phase === "query" ? 0 : task.code.length;
        return Math.min(task.code.length, count + 2);
      });
    }, phase === "write" ? 24 : 900);

    return () => window.clearInterval(timer);
  }, [paused, phase, reduced, task.code.length]);

  useEffect(() => {
    if (reduced || paused || phase !== "write") return;
    if (typed < task.code.length) return;
    const timer = window.setTimeout(() => setPhase("test"), 500);
    return () => window.clearTimeout(timer);
  }, [typed, task.code.length, phase, paused, reduced]);

  useEffect(() => {
    if (reduced || paused || phase !== "ship") return;
    const timer = window.setTimeout(() => {
      setTaskIndex((index) => (index + 1) % agentTasks.length);
      setTyped(0);
      setPhase("query");
    }, 1100);
    return () => window.clearTimeout(timer);
  }, [phase, paused, reduced]);

  function selectTask(index: number) {
    setTaskIndex(index);
    setTyped(reduced ? agentTasks[index].code.length : 0);
    setPhase(reduced ? "ship" : "query");
  }

  const visibleCode = reduced ? task.code : task.code.slice(0, typed);
  const activeStep = reduced
    ? 3
    : phase === "query"
      ? 0
      : phase === "write"
        ? 1
        : phase === "test"
          ? 2
          : 3;

  return (
    <section
      aria-label="Simmy Agent live coding"
      className={`overflow-hidden rounded-[28px] border bg-[#0c0c16]/80 shadow-[0_20px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl ${accent}`}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300 shadow-[0_0_12px_rgba(52,211,153,0.9)]" />
          <p className="text-sm font-medium text-white">simmy-agent · live</p>
        </div>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          className="rounded-full border border-white/15 px-3 py-1 text-xs text-slate-200 hover:border-cyan-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
        >
          {paused ? "Play" : "Pause"}
        </button>
      </div>
      <div className="flex flex-wrap gap-2 px-4 py-3 sm:px-5">
        {agentTasks.map((item, index) => {
          const selected = index === taskIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => selectTask(index)}
              className={`rounded-full px-3 py-1.5 text-xs font-medium focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 ${
                selected
                  ? "bg-cyan-300 text-slate-950"
                  : "border border-white/10 bg-white/5 text-slate-200"
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      <div className="grid gap-4 px-4 pb-4 sm:px-5 lg:grid-cols-[240px_minmax(0,1fr)]">
        <ol className="space-y-2 text-sm" aria-live="polite">
          {stepsFor(task).map((step, index) => (
            <li
              key={step}
              className={
                index === activeStep ? "text-cyan-200" : "text-slate-500"
              }
            >
              {step}
            </li>
          ))}
        </ol>
        <div className="min-w-0 rounded-2xl border border-white/10 bg-black/40 p-4">
          <p className="mb-3 truncate text-xs text-violet-200">{task.file}</p>
          <pre className="max-h-44 overflow-auto font-mono text-[12px] leading-5 text-slate-100 sm:text-[13px]">
            <code>
              <HighlightedCode code={visibleCode} />
              {reduced ? null : (
                <span className="ml-0.5 inline-block h-4 w-1.5 translate-y-0.5 bg-cyan-300 align-middle" />
              )}
            </code>
          </pre>
        </div>
      </div>
    </section>
  );
}
