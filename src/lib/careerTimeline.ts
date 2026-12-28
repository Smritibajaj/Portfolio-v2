import type { Project } from "@/data/projects";

export type CareerBeat = {
  id: string;
  title: string;
  year?: string;
  projectIds: string[];
};

export type CareerStep = CareerBeat & {
  unlocked: string[];
  reinforced: string[];
  caption: string;
};

export const CAREER_BEATS: CareerBeat[] = [
  { id: "shl", title: "SHL", year: "2017", projectIds: ["shl"] },
  { id: "umang", title: "UMANG", projectIds: ["umang"] },
  { id: "leena", title: "Leena AI", year: "2021", projectIds: ["leena-ai"] },
  { id: "rehustle", title: "Rehustle", projectIds: ["rehustle"] },
  { id: "service-up", title: "Service Up", year: "2023", projectIds: ["service-up"] },
  {
    id: "invesco",
    title: "Invesco Fixed Income",
    projectIds: ["invesco-fixed-income"],
  },
  {
    id: "archive",
    title: "People Management SaaS, Grorapid, BuyDesk",
    projectIds: ["people-management-saas", "grorapid", "buydesk"],
  },
  {
    id: "athena",
    title: "Dampsoft Athena",
    year: "2024",
    projectIds: ["dampsoft-athena"],
  },
];

function uniqueInOrder(values: string[]): string[] {
  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const value of values) {
    if (seen.has(value)) continue;
    seen.add(value);
    ordered.push(value);
  }
  return ordered;
}

export function formatCareerCaption(step: {
  title: string;
  year?: string;
  unlocked: string[];
  reinforced: string[];
}): string {
  const head = step.year ? `${step.title} · ${step.year}` : step.title;
  if (step.unlocked.length > 0) {
    return `${head} → unlocked ${step.unlocked.join(", ")}`;
  }
  return `${head} → reinforced ${step.reinforced.join(", ")}`;
}

export function buildCareerTimeline(projects: Project[]): CareerStep[] {
  const byId = new Map(projects.map((project) => [project.id, project]));
  const seen = new Set<string>();

  return CAREER_BEATS.map((beat) => {
    const skills = uniqueInOrder(
      beat.projectIds.flatMap((id) => byId.get(id)?.stack ?? []),
    );
    const unlocked = skills.filter((skill) => !seen.has(skill));
    const reinforced = skills.filter((skill) => seen.has(skill));
    for (const skill of unlocked) seen.add(skill);

    return {
      ...beat,
      unlocked,
      reinforced,
      caption: formatCareerCaption({
        title: beat.title,
        year: beat.year,
        unlocked,
        reinforced,
      }),
    };
  });
}

export const STEP_MS = 2600;

export function storyStepIndex(
  elapsedMs: number,
  stepCount: number,
  stepMs = STEP_MS,
): number {
  if (stepCount <= 0) return 0;
  return Math.min(stepCount - 1, Math.floor(Math.max(0, elapsedMs) / stepMs));
}

export function storyComplete(
  elapsedMs: number,
  stepCount: number,
  stepMs = STEP_MS,
): boolean {
  return elapsedMs >= stepCount * stepMs;
}
