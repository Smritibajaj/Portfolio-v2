const nodes = [
  { label: "LLM Agents", x: 70, y: 54, color: "#22d3ee" },
  { label: "Knowledge Graph", x: 48, y: 118, color: "#a78bfa" },
  { label: "Document AI", x: 86, y: 186, color: "#34d399" },
  { label: "Next.js", x: 168, y: 42, color: "#67e8f9" },
  { label: "NestJS", x: 190, y: 120, color: "#34d399" },
  { label: "FastAPI", x: 230, y: 70, color: "#a78bfa" },
  { label: "AWS", x: 214, y: 176, color: "#818cf8" },
  { label: "React Native", x: 268, y: 214, color: "#22d3ee" },
];

export function HeroFallback() {
  return (
    <div aria-hidden="true" className="hero-fallback absolute inset-0 overflow-hidden">
      <div className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-indigo-600/25 blur-3xl" />
      <div className="absolute right-0 top-8 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />
      <svg viewBox="0 0 420 280" className="absolute inset-0 h-full w-full">
        <g stroke="#67e8f9" strokeOpacity="0.45" fill="none">
          <path d="M70 54 L48 118 L86 186 L214 176 L268 214" />
          <path d="M70 54 L168 42 L230 70 L190 120 L300 140" />
          <path d="M48 118 L190 120 L300 140" />
          <path d="M300 88 L300 140 L300 192" />
        </g>
        {nodes.map((node) => (
          <g key={node.label}>
            <circle cx={node.x} cy={node.y} r="7" fill={node.color} />
            <text
              x={node.x + 12}
              y={node.y + 4}
              fill="#e8eefc"
              fontSize="11"
              fontFamily="ui-sans-serif, system-ui, sans-serif"
            >
              {node.label}
            </text>
          </g>
        ))}
        <g>
          <rect x="286" y="72" width="92" height="28" rx="6" fill="#22d3ee" fillOpacity="0.85" />
          <rect x="286" y="124" width="92" height="28" rx="6" fill="#a78bfa" fillOpacity="0.85" />
          <rect x="286" y="176" width="92" height="28" rx="6" fill="#34d399" fillOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
}
