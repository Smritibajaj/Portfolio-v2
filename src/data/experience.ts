export type ExperienceItem = {
  id: string;
  org: string;
  role?: string;
  period: string;
  location?: string;
  summary: string;
  highlights: string[];
  kind: "work" | "education";
};

export const experience: ExperienceItem[] = [
  {
    id: "quorum",
    org: "Quorum IO",
    role: "Software Developer",
    period: "Nov 2024 – Present",
    location: "Berlin",
    summary:
      "Client engineering for Dampsoft and Transfer Travel.",
    highlights: [
      "Dampsoft: dental software for Germany, covering the Athena Cloud App, Athena App, and Anamnesis Forms.",
      "Cut Athena App and Anamnesis at Home bugs by 40%, and initial data load from 60 seconds to 6 seconds.",
      "AI X-ray image review drove a 30% sales increase at the Hamburg fair; white-label Anamnesis architecture cut future launch time by 2 months.",
    ],
    kind: "work",
  },
  {
    id: "serviceup",
    org: "ServiceUp USA",
    period: "Sep 2023 – Oct 2024",
    summary:
      "Vehicle maintenance and repair marketplace across web and mobile.",
    highlights: [
      "Shipped the marketplace with React, React Native, NestJS, Postgres, AWS, and AI integration.",
      "+10% quarter-over-quarter revenue.",
    ],
    kind: "work",
  },
  {
    id: "leena",
    org: "Leena AI",
    role: "Led the frontend team",
    period: "Aug 2021 – Oct 2023",
    summary:
      "Gen AI employee assistant for IT, HR, and Finance support.",
    highlights: [
      "Led the frontend team on the employee assistant.",
      "40% more tickets handled, with a 70% contractually guaranteed self-service ratio.",
    ],
    kind: "work",
  },
  {
    id: "shl",
    org: "SHL",
    period: "Apr 2017 – Aug 2021",
    summary:
      "Enterprise talent evaluation, personality testing, skills assessment, and job simulation.",
    highlights: [
      "Built enterprise web applications for candidate evaluation, including personality tests, skills assessments, and job simulations.",
      "Career start in 2017, the beginning of 8+ years of product engineering.",
    ],
    kind: "work",
  },
  {
    id: "ggsipu",
    org: "Guru Gobind Singh Indraprastha University (GGSIPU)",
    period: "2013 – 2017",
    summary: "B.Tech",
    highlights: ["B.Tech"],
    kind: "education",
  },
];
