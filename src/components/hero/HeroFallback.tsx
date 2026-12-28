"use client";

import { useMemo, useState } from "react";
import { projects } from "@/data/projects";
import {
  buildKnowledgeGraph,
  connectedIds,
  topSkillLabels,
} from "@/lib/knowledgeGraph";
import { openFlagshipProject } from "@/lib/openFlagship";

const GRAPH = buildKnowledgeGraph(projects);

function toSvg(x: number, y: number) {
  return {
    x: ((x + 2.7) / 5.3) * 300 + 18,
    y: ((1.7 - y) / 3.4) * 230 + 18,
  };
}

export function HeroFallback() {
  const [highlight, setHighlight] = useState<string | null>(null);
  const linked = highlight ? connectedIds(GRAPH, highlight) : null;
  const topSkills = useMemo(() => new Set(topSkillLabels(GRAPH, 5)), []);
  const points = useMemo(() => {
    return new Map(
      GRAPH.nodes.map((node) => [node.id, toSvg(node.x, node.y)]),
    );
  }, []);

  return (
    <div className="hero-fallback absolute inset-0 overflow-hidden">
      <div className="absolute -left-10 top-6 h-40 w-40 rounded-full bg-indigo-600/25 blur-3xl" />
      <div className="absolute right-0 top-8 h-48 w-48 rounded-full bg-cyan-400/15 blur-3xl" />
      <svg viewBox="0 0 420 280" className="absolute inset-0 h-full w-full">
        <g fill="none">
          {GRAPH.edges.map((edge) => {
            const from = points.get(`project:${edge.projectId}`);
            const to = points.get(edge.skillId);
            if (!from || !to) return null;
            const active =
              !linked ||
              (linked.has(`project:${edge.projectId}`) && linked.has(edge.skillId));
            return (
              <line
                key={edge.id}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke="#67e8f9"
                strokeOpacity={active ? 0.45 : 0.08}
              />
            );
          })}
        </g>
        {GRAPH.nodes.map((node) => {
          const point = points.get(node.id);
          if (!point) return null;
          const active = !linked || linked.has(node.id);
          const showLabel =
            node.kind === "project"
              ? node.flagship
              : topSkills.has(node.label);
          const color =
            node.kind === "project"
              ? node.flagship
                ? "#22d3ee"
                : "#818cf8"
              : node.degree >= 3
                ? "#a78bfa"
                : "#67e8f9";
          return (
            <g
              key={node.id}
              opacity={active ? 1 : 0.22}
              className="cursor-pointer"
              onMouseEnter={() => setHighlight(node.id)}
              onMouseLeave={() => setHighlight(null)}
              onClick={() => {
                setHighlight(node.id);
                if (node.flagship && node.projectId) {
                  openFlagshipProject(node.projectId);
                }
              }}
            >
              <circle
                cx={point.x}
                cy={point.y}
                r={node.kind === "project" ? 6 : 4.5}
                fill={color}
              />
              {showLabel ? (
                <text
                  x={node.kind === "project" ? point.x - 8 : point.x + 8}
                  y={point.y + 3}
                  textAnchor={node.kind === "project" ? "end" : "start"}
                  fill="#e8eefc"
                  fontSize="8"
                  fontFamily="ui-sans-serif, system-ui, sans-serif"
                >
                  {node.label}
                </text>
              ) : null}
            </g>
          );
        })}
        <g>
          <rect x="332" y="78" width="72" height="22" rx="5" fill="#34d399" fillOpacity="0.85" />
          <rect x="332" y="118" width="72" height="22" rx="5" fill="#a78bfa" fillOpacity="0.85" />
          <rect x="332" y="158" width="72" height="22" rx="5" fill="#22d3ee" fillOpacity="0.85" />
        </g>
      </svg>
    </div>
  );
}
