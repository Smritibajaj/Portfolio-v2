"use client";

import { useSyncExternalStore } from "react";
import {
  CAREER_TIMELINE,
  getStoryServerSnapshot,
  getStorySnapshot,
  replayStory,
  subscribeStory,
} from "@/lib/graphStory";

function parseSnapshot(snapshot: string) {
  const [step, complete] = snapshot.split(":");
  return {
    step: Number(step) || 0,
    complete: complete === "1",
  };
}

export function CareerStoryBar() {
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
    <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
      <p
        data-career-caption
        className="max-w-full rounded-full border border-white/15 bg-[#0c0c16]/80 px-4 py-2 text-center text-xs tracking-wide text-cyan-100 shadow-[0_0_24px_rgba(34,211,238,0.15)] backdrop-blur"
      >
        {caption}
      </p>
      <button
        type="button"
        onClick={() => replayStory()}
        className="rounded-full border border-white/15 px-3 py-2 text-xs text-slate-200 hover:border-cyan-300/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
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
