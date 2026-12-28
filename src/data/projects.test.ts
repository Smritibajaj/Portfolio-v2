import { describe, expect, it } from "vitest";
import { projects } from "./projects";

describe("projects data", () => {
  it("contains 10 projects with 5 flagship entries", () => {
    expect(projects).toHaveLength(10);
    expect(projects.filter((project) => project.flagship)).toHaveLength(5);
  });

  it("includes required flagship names in order", () => {
    expect(
      projects.filter((project) => project.flagship).map((project) => project.name),
    ).toEqual([
      "Dampsoft Athena",
      "Service Up",
      "Leena AI",
      "Invesco Fixed Income",
      "SHL",
    ]);
  });

  it("gives every project a summary, details, and stack", () => {
    for (const project of projects) {
      expect(project.id).toBeTruthy();
      expect(project.summary.length).toBeGreaterThan(10);
      expect(project.details.length).toBeGreaterThan(10);
      expect(project.stack.length).toBeGreaterThan(0);
    }
  });
});
