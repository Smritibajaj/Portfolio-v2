export const OPEN_FLAGSHIP_EVENT = "open-flagship-project";

export function openFlagshipProject(projectId: string) {
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById("projects")?.scrollIntoView({
    behavior: reduced ? "auto" : "smooth",
    block: "start",
  });
  window.dispatchEvent(
    new CustomEvent<string>(OPEN_FLAGSHIP_EVENT, { detail: projectId }),
  );
}
