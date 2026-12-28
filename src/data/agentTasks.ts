export type AgentTask = {
  id: string;
  label: string;
  file: string;
  code: string;
};

export const AGENT_STEPS = [
  "→ Querying knowledge graph",
  "→ Writing",
  "→ Running vitest (12/12 passed)",
  "→ Shipped to production",
] as const;

export const agentTasks: AgentTask[] = [
  {
    id: "document-ai",
    label: "Document AI",
    file: "src/ai/documentPipeline.ts",
    code: `export async function extractDocument(file: Buffer) {
  const pages = await parsePages(file);
  const graph = await linkEntities(pages);

  return runAgent({
    tools: ["knowledge-graph", "ocr"],
    goal: "Extract verified fields",
    context: graph,
  });
}
`,
  },
  {
    id: "product-ui",
    label: "Product UI",
    file: "src/components/ProductCard.tsx",
    code: `export function ProductCard({ title, stack }: Props) {
  return (
    <article className="rounded-3xl border border-white/10">
      <h3>{title}</h3>
      {stack.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </article>
  );
}
`,
  },
  {
    id: "api-service",
    label: "API service",
    file: "src/api/inference.service.ts",
    code: `export class InferenceService {
  async synthesize(input: Query) {
    const graph = await this.knowledge.search(input);

    return this.agent.run({
      model: "reasoning",
      context: graph,
    });
  }
}
`,
  },
];

export function writingStep(file: string): string {
  return `→ Writing ${file}`;
}
