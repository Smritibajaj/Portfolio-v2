import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import {
  buildKnowledgeGraph,
  connectedIds,
  projectNodeId,
  skillNodeId,
} from "./knowledgeGraph";

describe("knowledge graph", () => {
  const graph = buildKnowledgeGraph(projects);

  it("creates one project node per project and one skill node per used skill", () => {
    const projectNodes = graph.nodes.filter((node) => node.kind === "project");
    const skillNodes = graph.nodes.filter((node) => node.kind === "skill");
    const usedSkills = new Set(projects.flatMap((project) => project.stack));

    expect(projectNodes).toHaveLength(projects.length);
    expect(skillNodes.map((node) => node.label).sort()).toEqual(
      [...usedSkills].sort(),
    );
  });

  it("links every project to each skill in its stack", () => {
    for (const project of projects) {
      const linked = graph.edges
        .filter((edge) => edge.projectId === project.id)
        .map((edge) => edge.skillId)
        .sort();
      expect(linked).toEqual(project.stack.map(skillNodeId).sort());
    }
  });

  it("has no orphan skills", () => {
    const linkedSkills = new Set(graph.edges.map((edge) => edge.skillId));
    for (const node of graph.nodes.filter((item) => item.kind === "skill")) {
      expect(linkedSkills.has(node.id)).toBe(true);
      expect(node.degree).toBeGreaterThan(0);
    }
  });

  it("highlights a project's skills and a skill's projects", () => {
    const athena = connectedIds(graph, projectNodeId("dampsoft-athena"));
    expect(athena.has(skillNodeId("React Native"))).toBe(true);
    expect(athena.has(skillNodeId("AngularJS"))).toBe(false);

    const redux = connectedIds(graph, skillNodeId("Redux"));
    expect(redux.has(projectNodeId("buydesk"))).toBe(true);
    expect(redux.has(projectNodeId("umang"))).toBe(false);
  });
});
