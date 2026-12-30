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
    items: [
      "Node.js",
      "NestJS",
      "Python",
      "FastAPI",
      "GraphQL",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    category: "Cloud & Tooling",
    items: ["AWS", "Docker", "EKS", "CI/CD", "Git", "GitHub"],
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
