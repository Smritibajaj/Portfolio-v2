import { projects } from "@/data/projects";
import {
  STEP_MS,
  buildCareerTimeline,
  storyComplete,
  storyStepIndex,
} from "@/lib/careerTimeline";

export const CAREER_TIMELINE = buildCareerTimeline(projects);
export const STORY_STEP_COUNT = CAREER_TIMELINE.length;

type Listener = () => void;

let startedAt = 0;
let cachedSnapshot = "0:0";
let timer: number | null = null;
const listeners = new Set<Listener>();

function computeSnapshot(): string {
  if (startedAt === 0 || typeof performance === "undefined") return "0:0";
  const elapsed = performance.now() - startedAt;
  const complete = storyComplete(elapsed, STORY_STEP_COUNT, STEP_MS) ? "1" : "0";
  const step = storyStepIndex(elapsed, STORY_STEP_COUNT, STEP_MS);
  return `${step}:${complete}`;
}

function emit() {
  const next = computeSnapshot();
  if (next === cachedSnapshot) return;
  cachedSnapshot = next;
  for (const listener of listeners) listener();
}

export function ensureStoryStarted() {
  if (typeof window === "undefined" || typeof performance === "undefined") return;
  if (startedAt === 0) {
    startedAt = performance.now();
    cachedSnapshot = computeSnapshot();
  }
  if (timer == null) {
    timer = window.setInterval(emit, 120);
  }
}

export function replayStory() {
  if (typeof performance === "undefined") return;
  startedAt = performance.now();
  cachedSnapshot = computeSnapshot();
  for (const listener of listeners) listener();
}

export function getStoryElapsed(): number {
  if (startedAt === 0 || typeof performance === "undefined") return 0;
  return performance.now() - startedAt;
}

export function subscribeStory(listener: Listener) {
  ensureStoryStarted();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getStorySnapshot(): string {
  return cachedSnapshot;
}

export function getStoryServerSnapshot(): string {
  return "0:0";
}
