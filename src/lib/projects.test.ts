import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import {
  filterProjectsByTech,
  getArchiveProjects,
  getFlagshipProjects,
  getProjectTechFilters,
} from "./projects";

describe("project helpers", () => {
  it("returns flagship and archive projects separately", () => {
    expect(getFlagshipProjects(projects)).toHaveLength(5);
    expect(getArchiveProjects(projects)).toHaveLength(5);
    expect(getArchiveProjects(projects).every((project) => !project.flagship)).toBe(
      true,
    );
  });

  it("filters archive projects by technology", () => {
    const archive = getArchiveProjects(projects);
    const filtered = filterProjectsByTech(archive, "AngularJS");
    expect(filtered.map((project) => project.name)).toEqual(["UMANG"]);
  });

  it("returns the original list when the filter is All", () => {
    const archive = getArchiveProjects(projects);
    expect(filterProjectsByTech(archive, "All")).toEqual(archive);
  });

  it("includes All as the first tech filter", () => {
    expect(getProjectTechFilters(getArchiveProjects(projects))[0]).toBe("All");
  });
});
