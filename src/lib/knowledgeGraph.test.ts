import { describe, expect, it } from "vitest";
import { projects } from "@/data/projects";
import {
  BACKEND_SKILLS,
  buildKnowledgeGraph,
  connectedIds,
  projectNodeId,
  restingSkillLabels,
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

  it("includes every backend skill from the project stacks", () => {
    const skillLabels = new Set(
      graph.nodes
        .filter((node) => node.kind === "skill")
        .map((node) => node.label),
    );
    for (const skill of BACKEND_SKILLS) {
      expect(skillLabels.has(skill)).toBe(true);
    }
    expect(skillLabels.has("GraphQL")).toBe(false);
    expect(skillLabels.has("Python")).toBe(false);
  });

  it("links backend skills only to the projects that list them", () => {
    const nest = connectedIds(graph, skillNodeId("NestJS"));
    expect(nest.has(projectNodeId("service-up"))).toBe(true);
    expect(nest.has(projectNodeId("shl"))).toBe(false);

    const fastapi = connectedIds(graph, skillNodeId("FastAPI"));
    expect(fastapi.has(projectNodeId("invesco-fixed-income"))).toBe(true);
    expect(fastapi.has(projectNodeId("leena-ai"))).toBe(false);

    const mongo = connectedIds(graph, skillNodeId("MongoDB"));
    expect(mongo.has(projectNodeId("rehustle"))).toBe(true);
    expect(mongo.has(projectNodeId("service-up"))).toBe(false);
  });

  it("keeps backend skills in the resting labels", () => {
    const desktop = restingSkillLabels(graph, false);
    for (const skill of BACKEND_SKILLS) {
      expect(desktop).toContain(skill);
    }
    const mobile = restingSkillLabels(graph, true);
    expect(mobile).toEqual(
      expect.arrayContaining(["Node.js", "NestJS", "Postgres", "FastAPI"]),
    );
  });
});
