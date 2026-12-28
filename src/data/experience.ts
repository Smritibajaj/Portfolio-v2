export type ExperienceItem = {
  id: string;
  org: string;
  period: string;
  location?: string;
  summary: string;
  kind: "work" | "education";
};

export const experience: ExperienceItem[] = [
  {
    id: "quorum",
    org: "Quorum IO",
    period: "Nov 2024 – Present",
    location: "Berlin",
    summary:
      "Frontend & full-stack engineering for Transfer Travel UK marketplace and Dampsoft Berlin (Athena dental AI platform).",
    kind: "work",
  },
  {
    id: "serviceup",
    org: "ServiceUp USA",
    period: "Sep 2023 – Oct 2024",
    summary:
      "Built vehicle maintenance & repair marketplace across web and mobile with React, React Native, NestJS, Postgres, AWS, and AI integration.",
    kind: "work",
  },
  {
    id: "leena",
    org: "Leena AI",
    period: "Aug 2021 – Oct 2023",
    summary:
      "Engineered Gen AI employee assistant reducing IT, HR, and Finance tickets with a 70% contractually guaranteed self-service ratio.",
    kind: "work",
  },
  {
    id: "shl",
    org: "SHL",
    period: "Apr 2017 – Aug 2021",
    summary:
      "Built enterprise talent evaluation, personality testing, skills assessment, and job simulation web applications.",
    kind: "work",
  },
  {
    id: "ggsipu",
    org: "Guru Gobind Singh Indraprastha University (GGSIPU)",
    period: "2013 – 2017",
    summary: "B.Tech",
    kind: "education",
  },
];
