import type { Project } from "@/data/projects";

export function getFlagshipProjects(projects: Project[]): Project[] {
  return projects.filter((project) => project.flagship);
}

export function getArchiveProjects(projects: Project[]): Project[] {
  return projects.filter((project) => !project.flagship);
}

export function getProjectTechFilters(projects: Project[]): string[] {
  const unique = [...new Set(projects.flatMap((project) => project.stack))].sort(
    (a, b) => a.localeCompare(b),
  );
  return ["All", ...unique];
}

export function filterProjectsByTech(
  projects: Project[],
  tech: string,
): Project[] {
  if (tech === "All") return projects;
  return projects.filter((project) => project.stack.includes(tech));
}
