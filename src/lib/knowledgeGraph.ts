import type { Project } from "@/data/projects";

export type GraphNodeKind = "project" | "skill";

export type KnowledgeNode = {
  id: string;
  kind: GraphNodeKind;
  label: string;
  flagship: boolean;
  projectId?: string;
  degree: number;
  x: number;
  y: number;
  z: number;
};

export type KnowledgeEdge = {
  id: string;
  projectId: string;
  skillId: string;
};

export type KnowledgeGraph = {
  nodes: KnowledgeNode[];
  edges: KnowledgeEdge[];
};

export const BACKEND_SKILLS = [
  "Node.js",
  "NestJS",
  "Express",
  "FastAPI",
  "Postgres",
  "MongoDB",
  "AWS",
  "Docker",
] as const;

export function skillNodeId(skill: string): string {
  return `skill:${skill}`;
}

export function isBackendSkill(skill: string): boolean {
  return (BACKEND_SKILLS as readonly string[]).includes(skill);
}

export function projectNodeId(projectId: string): string {
  return `project:${projectId}`;
}

function placeColumn(
  count: number,
  index: number,
  x: number,
  ySpan: number,
  z: number,
): { x: number; y: number; z: number } {
  const t = count <= 1 ? 0.5 : index / (count - 1);
  return {
    x,
    y: ySpan / 2 - t * ySpan,
    z: z + ((index % 2) * 0.18 - 0.09),
  };
}

export function buildKnowledgeGraph(projects: Project[]): KnowledgeGraph {
  const skillDegree = new Map<string, number>();
  for (const project of projects) {
    for (const skill of project.stack) {
      skillDegree.set(skill, (skillDegree.get(skill) ?? 0) + 1);
    }
  }

  const skills = [...skillDegree.entries()].sort((a, b) => {
    if (b[1] !== a[1]) return b[1] - a[1];
    return a[0].localeCompare(b[0]);
  });

  const flagshipOrder = [
    "shl",
    "leena-ai",
    "service-up",
    "invesco-fixed-income",
    "dampsoft-athena",
  ];
  const archiveOrder = [
    "umang",
    "rehustle",
    "people-management-saas",
    "grorapid",
    "buydesk",
  ];
  const byId = new Map(projects.map((project) => [project.id, project]));
  const flagship = flagshipOrder
    .map((id) => byId.get(id))
    .filter((project): project is Project => Boolean(project?.flagship));
  const archive = archiveOrder
    .map((id) => byId.get(id))
    .filter((project): project is Project => Boolean(project && !project.flagship));
  const frontend = skills.filter(([skill]) => !isBackendSkill(skill));
  const backend = skills.filter(([skill]) => isBackendSkill(skill));

  const nodes: KnowledgeNode[] = [];

  flagship.forEach((project, index) => {
    const point = placeColumn(flagship.length, index, -2.35, 3.05, 0.12);
    nodes.push({
      id: projectNodeId(project.id),
      kind: "project",
      label: project.name,
      flagship: true,
      projectId: project.id,
      degree: project.stack.length,
      ...point,
    });
  });

  archive.forEach((project, index) => {
    const point = placeColumn(archive.length, index, -1.42, 2.55, -0.18);
    nodes.push({
      id: projectNodeId(project.id),
      kind: "project",
      label: project.name,
      flagship: false,
      projectId: project.id,
      degree: project.stack.length,
      ...point,
    });
  });

  const placeSkills = (
    group: Array<[string, number]>,
    x: number,
    ySpan: number,
    z: number,
  ) => {
    group.forEach(([skill, degree], index) => {
      const point = placeColumn(group.length, index, x, ySpan, z);
      nodes.push({
        id: skillNodeId(skill),
        kind: "skill",
        label: skill,
        flagship: false,
        degree,
        ...point,
      });
    });
  };

  placeSkills(frontend, -0.18, 3.15, 0.08);
  placeSkills(backend, 0.92, 3.15, -0.06);

  const edges: KnowledgeEdge[] = projects.flatMap((project) =>
    project.stack.map((skill) => ({
      id: `${project.id}::${skill}`,
      projectId: project.id,
      skillId: skillNodeId(skill),
    })),
  );

  return { nodes, edges };
}

export function topSkillLabels(graph: KnowledgeGraph, limit = 5): string[] {
  return graph.nodes
    .filter((node) => node.kind === "skill")
    .sort((a, b) => b.degree - a.degree || a.label.localeCompare(b.label))
    .slice(0, limit)
    .map((node) => node.label);
}

export function restingSkillLabels(
  graph: KnowledgeGraph,
  mobile: boolean,
): string[] {
  const skills = graph.nodes.filter((node) => node.kind === "skill");
  if (!mobile) {
    return skills
      .filter((node) => isBackendSkill(node.label) || node.degree >= 3)
      .map((node) => node.label);
  }

  const mobileBackend = ["Node.js", "NestJS", "Postgres", "FastAPI"];
  const mobileFrontend = ["React", "React Native"];
  const present = new Set(skills.map((node) => node.label));
  return [...mobileFrontend, ...mobileBackend].filter((label) =>
    present.has(label),
  );
}

export function connectedIds(
  graph: KnowledgeGraph,
  nodeId: string,
): Set<string> {
  const node = graph.nodes.find((item) => item.id === nodeId);
  const ids = new Set<string>([nodeId]);
  if (!node) return ids;

  if (node.kind === "project" && node.projectId) {
    for (const edge of graph.edges) {
      if (edge.projectId === node.projectId) ids.add(edge.skillId);
    }
  } else {
    for (const edge of graph.edges) {
      if (edge.skillId === nodeId) ids.add(projectNodeId(edge.projectId));
    }
  }

  return ids;
}
