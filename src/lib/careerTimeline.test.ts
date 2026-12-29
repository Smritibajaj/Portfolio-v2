import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import { buildCareerTimeline } from "./careerTimeline";

describe("career timeline", () => {
  const timeline = buildCareerTimeline(projects);

  it("plays SHL, Leena AI, Service Up, then Dampsoft Athena", () => {
    const titles = timeline.map((step) => step.title);
    expect(titles.indexOf("SHL")).toBeLessThan(titles.indexOf("Leena AI"));
    expect(titles.indexOf("Leena AI")).toBeLessThan(titles.indexOf("Service Up"));
    expect(titles.indexOf("Service Up")).toBeLessThan(
      titles.indexOf("Dampsoft Athena"),
    );
    expect(timeline.at(-1)?.projectIds).toEqual(["dampsoft-athena"]);
  });

  it("derives new and reinforced skills only from project stacks", () => {
    const seen = new Set<string>();
    const byId = new Map(projects.map((project) => [project.id, project]));

    for (const step of timeline) {
      const skills = [
        ...new Set(step.projectIds.flatMap((id) => byId.get(id)?.stack ?? [])),
      ];
      expect(step.unlocked).toEqual(skills.filter((skill) => !seen.has(skill)));
      expect(step.reinforced).toEqual(skills.filter((skill) => seen.has(skill)));
      for (const skill of step.unlocked) {
        expect(skills).toContain(skill);
        seen.add(skill);
      }
    }
  });

  it("records Leena AI unlocks from its own stack after earlier projects", () => {
    const leena = timeline.find((step) => step.id === "leena");
    const leenaProject = projects.find((project) => project.id === "leena-ai");
    expect(leena).toBeTruthy();
    expect(leenaProject).toBeTruthy();
    for (const skill of leena?.unlocked ?? []) {
      expect(leenaProject?.stack).toContain(skill);
    }
    expect(leena?.caption.startsWith("Leena AI · 2021 → unlocked ")).toBe(true);
    expect(leena?.unlocked).toEqual(
      expect.arrayContaining(["React Native", "Node.js", "AWS"]),
    );
  });

  it("unlocks backend skills on the projects that first use them", () => {
    const byId = Object.fromEntries(timeline.map((step) => [step.id, step]));
    expect(byId.leena?.unlocked).toEqual(
      expect.arrayContaining(["Node.js", "AWS"]),
    );
    expect(byId.rehustle?.unlocked).toEqual(
      expect.arrayContaining(["Express", "MongoDB"]),
    );
    expect(byId["service-up"]?.unlocked).toEqual(
      expect.arrayContaining(["NestJS", "Postgres", "Docker"]),
    );
    expect(byId.invesco?.unlocked).toContain("FastAPI");
    expect(byId.athena?.reinforced).toEqual(
      expect.arrayContaining(["Node.js", "AWS"]),
    );
    expect(byId.athena?.caption).toContain("Node.js");
  });
});
