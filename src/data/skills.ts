export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Frontend",
    items: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "Angular",
      "HTML",
      "CSS",
    ],
  },
  {
    category: "Backend",
    items: ["Node.js", "NestJS", "Python", "FastAPI", "SQL", "NoSQL"],
  },
  {
    category: "Cloud & Tooling",
    items: ["AWS", "Docker", "Git", "GitHub"],
  },
  {
    category: "AI & Systems",
    items: [
      "AI Integration",
      "LLM Workflows",
      "Document Intelligence",
      "System Design",
    ],
  },
];
