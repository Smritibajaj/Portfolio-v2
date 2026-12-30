"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useSyncExternalStore } from "react";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";
import {
  CAREER_TIMELINE,
  getStoryServerSnapshot,
  getStorySnapshot,
  replayStory,
  subscribeStory,
} from "@/lib/graphStory";
import { duration, easeOut } from "@/lib/motion";

function parseSnapshot(snapshot: string) {
  const [step, complete] = snapshot.split(":");
  return {
    step: Number(step) || 0,
    complete: complete === "1",
  };
}

export function CareerStoryBar() {
  const reduced = usePrefersReducedMotion();
  const snapshot = useSyncExternalStore(
    subscribeStory,
    getStorySnapshot,
    getStoryServerSnapshot,
  );
  const { step, complete } = parseSnapshot(snapshot);
  const caption = complete
    ? "Career graph ready · hover a project or skill"
    : CAREER_TIMELINE[step]?.caption;

  return (
    <div className="mt-3 flex min-h-[4.75rem] flex-col items-stretch gap-2 sm:flex-row sm:items-center">
      <div className="relative min-h-11 w-full flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <motion.p
            key={caption}
            data-career-caption
            initial={reduced ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduced ? undefined : { opacity: 0, y: -6 }}
            transition={{ duration: duration.fast, ease: easeOut }}
            className="rounded-2xl border border-white/10 bg-[#0c0c16] px-4 py-2 text-center text-xs leading-5 tracking-wide break-words text-slate-200"
          >
            {caption}
          </motion.p>
        </AnimatePresence>
      </div>
      <button
        type="button"
        onClick={() => replayStory()}
        className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-4 text-xs text-slate-200 hover:border-cyan-200/40"
      >
        Replay
      </button>
    </div>
  );
}

export function CareerCaptionList() {
  return (
    <ol
      data-career-captions
      className="mt-3 space-y-1.5 text-xs leading-5 text-slate-300"
    >
      {CAREER_TIMELINE.map((step) => (
        <li key={step.id}>{step.caption}</li>
      ))}
    </ol>
  );
}
