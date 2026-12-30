"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import * as THREE from "three";
import { projects } from "@/data/projects";
import { STEP_MS } from "@/lib/careerTimeline";
import {
  CAREER_TIMELINE,
  STORY_STEP_COUNT,
  ensureStoryStarted,
  getStoryElapsed,
  getStoryServerSnapshot,
  getStorySnapshot,
  subscribeStory,
} from "@/lib/graphStory";
import {
  buildKnowledgeGraph,
  connectedIds,
  projectNodeId,
  isBackendSkill,
  restingSkillLabels,
  skillNodeId,
} from "@/lib/knowledgeGraph";
import { openFlagshipProject } from "@/lib/openFlagship";

const GRAPH = buildKnowledgeGraph(projects);
const MODULES = [
  { name: "Data", y: -0.82, color: 0x34d399 },
  { name: "AI", y: 0, color: 0xa78bfa },
  { name: "Interface", y: 0.82, color: 0x22d3ee },
];

const PROJECT_STEP = new Map<string, number>();
const SKILL_UNLOCK_STEP = new Map<string, number>();
const SKILL_REINFORCE_STEPS = new Map<string, number[]>();

CAREER_TIMELINE.forEach((step, index) => {
  for (const projectId of step.projectIds) {
    PROJECT_STEP.set(projectId, index);
  }
  for (const skill of step.unlocked) {
    SKILL_UNLOCK_STEP.set(skill, index);
  }
  for (const skill of step.reinforced) {
    const steps = SKILL_REINFORCE_STEPS.get(skill) ?? [];
    steps.push(index);
    SKILL_REINFORCE_STEPS.set(skill, steps);
  }
});

function clamp(value: number, min = 0, max = 1) {
  return Math.min(max, Math.max(min, value));
}

function easeOut(value: number) {
  return 1 - (1 - value) ** 3;
}

function easeOutBack(value: number) {
  const c1 = 1.35;
  const c3 = c1 + 1;
  return 1 + c3 * (value - 1) ** 3 + c1 * (value - 1) ** 2;
}

function nodeColor(
  kind: "project" | "skill",
  flagship: boolean,
  degree: number,
  label: string,
) {
  if (kind === "project") return flagship ? 0x22d3ee : 0x818cf8;
  if (isBackendSkill(label)) return 0x34d399;
  return degree >= 3 ? 0xa78bfa : 0x67e8f9;
}

function baseScale(kind: "project" | "skill", flagship: boolean, degree: number) {
  if (kind === "project") return flagship ? 0.15 : 0.1;
  return 0.08 + Math.min(degree, 6) * 0.012;
}

export function HeroScene({ onReady }: { onReady?: () => void }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const highlightRef = useRef<string | null>(null);
  const [highlight, setHighlight] = useState<string | null>(null);
  const snapshot = useSyncExternalStore(
    subscribeStory,
    getStorySnapshot,
    getStoryServerSnapshot,
  );
  const interactive = snapshot.endsWith(":1");

  useEffect(() => {
    highlightRef.current = interactive ? highlight : null;
  }, [highlight, interactive]);

  useEffect(() => {
    const mount = mountRef.current;
    const root = rootRef.current;
    if (!mount || !root) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0, 7.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    mount.appendChild(renderer.domElement);

    const graph = new THREE.Group();
    scene.add(graph);

    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const sphere = new THREE.SphereGeometry(1, 16, 12);
    const octa = new THREE.OctahedronGeometry(1, 0);
    geometries.push(sphere, octa);

    const nodes = GRAPH.nodes.map((node) => {
      const color = nodeColor(node.kind, node.flagship, node.degree, node.label);
      const material = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
      });
      const glowMaterial = new THREE.MeshBasicMaterial({
        color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      });
      materials.push(material, glowMaterial);
      const geometry = node.kind === "project" ? octa : sphere;
      const mesh = new THREE.Mesh(geometry, material);
      const glow = new THREE.Mesh(geometry, glowMaterial);
      const group = new THREE.Group();
      group.position.set(node.x, node.y, node.z);
      group.add(glow, mesh);
      graph.add(group);
      return {
        node,
        group,
        mesh,
        glow,
        material,
        glowMaterial,
        base: baseScale(node.kind, node.flagship, node.degree),
        position: new THREE.Vector3(node.x, node.y, node.z),
      };
    });
    const nodeById = new Map(nodes.map((item) => [item.node.id, item]));

    const edges = GRAPH.edges.map((edge) => {
      const from = nodeById.get(projectNodeId(edge.projectId))!;
      const to = nodeById.get(edge.skillId)!;
      const positions = new Float32Array([
        from.position.x,
        from.position.y,
        from.position.z,
        to.position.x,
        to.position.y,
        to.position.z,
      ]);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0,
      });
      geometries.push(geometry);
      materials.push(material);
      graph.add(new THREE.Line(geometry, material));
      return {
        edge,
        geometry,
        material,
        from: from.position,
        to: to.position,
        step: PROJECT_STEP.get(edge.projectId) ?? 0,
      };
    });

    const moduleAnchors = MODULES.map(
      (module) => new THREE.Vector3(2.28, module.y, 0),
    );
    const coreEdges = moduleAnchors.map((anchor, index) => {
      const from = index === 0 ? new THREE.Vector3(1.35, 0, 0) : moduleAnchors[index - 1];
      const positions = new Float32Array([
        from.x,
        from.y,
        from.z,
        anchor.x,
        anchor.y,
        anchor.z,
      ]);
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.LineBasicMaterial({
        color: 0x67e8f9,
        transparent: true,
        opacity: 0,
      });
      geometries.push(geometry);
      materials.push(material);
      graph.add(new THREE.Line(geometry, material));
      return material;
    });

    const packetCount = 12;
    const packetGeometry = new THREE.SphereGeometry(0.04, 8, 8);
    const packetMaterial = new THREE.MeshBasicMaterial({
      color: 0xf0fdff,
      transparent: true,
      opacity: 0.95,
    });
    const packets = new THREE.InstancedMesh(
      packetGeometry,
      packetMaterial,
      packetCount,
    );
    geometries.push(packetGeometry);
    materials.push(packetMaterial);
    graph.add(packets);
    const packetState = Array.from({ length: packetCount }, (_, index) => ({
      edge: index,
      progress: (index / packetCount) % 1,
      speed: 0.22 + (index % 4) * 0.04,
    }));

    const boxGeometry = new THREE.BoxGeometry(0.92, 0.34, 0.46);
    const edgeBoxGeometry = new THREE.EdgesGeometry(boxGeometry);
    geometries.push(boxGeometry, edgeBoxGeometry);
    const modules = MODULES.map((module) => {
      const solidMaterial = new THREE.MeshBasicMaterial({
        color: module.color,
        transparent: true,
        opacity: 0,
      });
      const wireMaterial = new THREE.LineBasicMaterial({
        color: module.color,
        transparent: true,
        opacity: 0.2,
      });
      materials.push(solidMaterial, wireMaterial);
      const solid = new THREE.Mesh(boxGeometry, solidMaterial);
      const wire = new THREE.LineSegments(edgeBoxGeometry, wireMaterial);
      const group = new THREE.Group();
      group.position.set(2.28, module.y, 0);
      group.rotation.set(0.35, -0.55, 0);
      group.add(wire, solid);
      graph.add(group);
      return { group, solidMaterial, wireMaterial };
    });

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const dummy = new THREE.Object3D();
    const projected = new THREE.Vector3();
    let frame = 0;
    let running = true;
    let visible = true;

    let lastWidth = 0;
    let lastHeight = 0;
    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      if (width === lastWidth && height === lastHeight) return;
      lastWidth = width;
      lastHeight = height;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(width, height, false);
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(mount);

    const onPointerMove = (event: PointerEvent) => {
      const rect = mount.getBoundingClientRect();
      target.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      target.y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry?.isIntersecting ?? true;
      },
      { threshold: 0.05 },
    );
    observer.observe(root);

    const placeOverlay = () => {
      graph.updateMatrixWorld(true);
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      const mobile = width < 520;
      const elapsed = getStoryElapsed();
      const complete = elapsed >= STORY_STEP_COUNT * STEP_MS;
      const stepIndex = Math.min(
        STORY_STEP_COUNT - 1,
        Math.floor(elapsed / STEP_MS),
      );
      const current = CAREER_TIMELINE[stepIndex];
      const topSkills = new Set(
        restingSkillLabels(GRAPH, mobile).map((label) => skillNodeId(label)),
      );
      const placed: Array<{ x: number; y: number; width: number }> = [];

      const showLabel = (id: string, kind: string, flagship: boolean) => {
        if (!complete) {
          if (kind === "project") {
            return current.projectIds.some((projectId) => projectNodeId(projectId) === id);
          }
          return (
            current.unlocked.includes(id.replace("skill:", "")) ||
            current.reinforced.includes(id.replace("skill:", ""))
          );
        }
        if (highlightRef.current) {
          return connectedIds(GRAPH, highlightRef.current).has(id);
        }
        if (kind === "project") return flagship;
        return topSkills.has(id);
      };

      const labelPriority = (id: string, kind: string, flagship: boolean, degree: number) => {
        if (highlightRef.current === id) return 0;
        if (kind === "project" && flagship) return 1;
        if (kind === "skill" && isBackendSkill(nodeById.get(id)?.node.label ?? "")) return 2;
        if (kind === "skill" && degree >= 3) return 3;
        if (kind === "project") return 3;
        return 4;
      };

      root.querySelectorAll<HTMLElement>("[data-graph-node]").forEach((button) => {
        const item = nodeById.get(button.dataset.graphNode ?? "");
        if (!item) return;
        projected.copy(item.position);
        graph.localToWorld(projected);
        projected.project(camera);
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        const shown = item.group.visible && projected.z < 1;
        button.style.transform = `translate(${x}px, ${y}px)`;
        button.style.opacity = shown ? "1" : "0";
        button.style.pointerEvents = shown && complete ? "auto" : "none";
      });

      const labels = [...root.querySelectorAll<HTMLElement>("[data-graph-label]")].sort(
        (a, b) => {
          const leftNode = nodeById.get(a.dataset.graphLabel ?? "");
          const rightNode = nodeById.get(b.dataset.graphLabel ?? "");
          const leftPriority = leftNode
            ? labelPriority(
                leftNode.node.id,
                leftNode.node.kind,
                leftNode.node.flagship,
                leftNode.node.degree,
              )
            : 9;
          const rightPriority = rightNode
            ? labelPriority(
                rightNode.node.id,
                rightNode.node.kind,
                rightNode.node.flagship,
                rightNode.node.degree,
              )
            : 9;
          return leftPriority - rightPriority;
        },
      );

      labels.forEach((label) => {
        const item = nodeById.get(label.dataset.graphLabel ?? "");
        if (!item) return;
        const visibleLabel =
          item.group.visible &&
          showLabel(item.node.id, item.node.kind, item.node.flagship);
        if (!visibleLabel) {
          label.style.opacity = "0";
          return;
        }
        projected.copy(item.position);
        graph.localToWorld(projected);
        projected.project(camera);
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        const labelWidth = label.offsetWidth || 72;
        const preferLeft =
          (item.node.kind === "project" ||
            (item.node.kind === "skill" && !isBackendSkill(item.node.label))) &&
          !mobile &&
          x > labelWidth + 16;
        const rawLeft = preferLeft ? x - labelWidth - 12 : x + 12;
        const left = Math.max(4, Math.min(rawLeft, width - labelWidth - 4));
        const top = Math.max(4, Math.min(y - 8, height - 20));
        const overlaps = placed.some(
          (other) =>
            Math.abs(other.y - top) < 16 &&
            left < other.x + other.width + 4 &&
            other.x < left + labelWidth + 4,
        );
        if (overlaps || projected.z > 1) {
          label.style.opacity = "0";
          return;
        }
        placed.push({ x: left, y: top, width: labelWidth });
        label.style.transform = `translate(${left}px, ${top}px)`;
        label.style.opacity = "1";
      });
    };

    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      if (!running || !visible || document.hidden) return;

      const now = performance.now();
      const elapsed = getStoryElapsed();
      const complete = elapsed >= STORY_STEP_COUNT * STEP_MS;
      const stepIndex = Math.min(
        STORY_STEP_COUNT - 1,
        Math.floor(Math.max(0, elapsed) / STEP_MS),
      );
      const local = complete
        ? 1
        : clamp((elapsed - stepIndex * STEP_MS) / STEP_MS);
      const storyProgress = complete
        ? 1
        : clamp(elapsed / (STORY_STEP_COUNT * STEP_MS));
      const activeHighlight = highlightRef.current;
      const linked = activeHighlight
        ? connectedIds(GRAPH, activeHighlight)
        : null;

      pointer.x += (target.x - pointer.x) * 0.045;
      pointer.y += (target.y - pointer.y) * 0.045;
      const width = mount.clientWidth || 1;
      camera.position.z = width < 520 ? 9.45 : 7.85;
      camera.position.x = Math.sin(now * 0.00016) * 0.08 + pointer.x * 0.04;
      camera.position.y = Math.cos(now * 0.00013) * 0.05 + pointer.y * 0.03;
      camera.lookAt(0, 0, 0);
      graph.rotation.y = Math.sin(now * 0.0001) * 0.028 + pointer.x * 0.02;
      graph.rotation.x = pointer.y * 0.018;

      for (const item of nodes) {
        const { node } = item;
        let appear = 0;
        let pulse = 1;
        let reinforce = 0;

        if (node.kind === "project" && node.projectId) {
          const step = PROJECT_STEP.get(node.projectId) ?? 0;
          if (complete || step < stepIndex) appear = 1;
          else if (step === stepIndex) {
            appear = easeOutBack(clamp(local / 0.32));
            pulse = 1 + Math.sin(clamp(local / 0.5) * Math.PI) * 0.22;
          }
        } else {
          const unlock = SKILL_UNLOCK_STEP.get(node.label) ?? 0;
          if (complete || unlock < stepIndex) appear = 1;
          else if (unlock === stepIndex) {
            appear = easeOutBack(clamp((local - 0.28) / 0.42));
          }
          const reinforces = SKILL_REINFORCE_STEPS.get(node.label) ?? [];
          reinforce = reinforces.filter((step) =>
            complete ? true : step < stepIndex || (step === stepIndex && local > 0.45),
          ).length;
          if (
            !complete &&
            unlock === stepIndex &&
            local > 0.3 &&
            local < 0.78
          ) {
            pulse = 1 + Math.sin(clamp((local - 0.3) / 0.48) * Math.PI) * 0.28;
          } else if (
            !complete &&
            reinforces.includes(stepIndex) &&
            local > 0.4 &&
            local < 0.85
          ) {
            pulse = 1.08;
          }
        }

        const dimmed = linked && !linked.has(node.id);
        const lit = linked?.has(node.id) ?? false;
        const scale =
          item.base * appear * pulse * (1 + Math.min(reinforce, 5) * 0.07) * (lit ? 1.18 : 1);
        item.group.visible = appear > 0.02;
        item.mesh.scale.setScalar(Math.max(scale, 0.001));
        item.glow.scale.setScalar(Math.max(scale * 1.7, 0.001));
        item.material.opacity = appear * (dimmed ? 0.16 : 0.96);
        const unlockGlow =
          !complete &&
          node.kind === "skill" &&
          (SKILL_UNLOCK_STEP.get(node.label) ?? -1) === stepIndex &&
          local > 0.28 &&
          local < 0.8
            ? 0.22
            : 0;
        item.glowMaterial.opacity =
          appear * (dimmed ? 0.04 : lit ? 0.36 : 0.16 + reinforce * 0.02 + unlockGlow);
      }

      for (const item of edges) {
        const projectReady =
          complete ||
          item.step < stepIndex ||
          (item.step === stepIndex && local > 0.22);
        const skill = item.edge.skillId.replace("skill:", "");
        const unlock = SKILL_UNLOCK_STEP.get(skill) ?? 0;
        const skillReady = complete || unlock < stepIndex || (unlock === stepIndex && local > 0.3) || unlock < item.step;
        const shown = projectReady && skillReady;
        const highlighted =
          linked &&
          linked.has(projectNodeId(item.edge.projectId)) &&
          linked.has(item.edge.skillId);
        const currentEdge = !complete && item.step === stepIndex;
        const draw = !shown
          ? 0
          : currentEdge
            ? easeOut(clamp((local - 0.18) / 0.42))
            : 1;
        const positions = item.geometry.getAttribute("position");
        positions.setXYZ(
          1,
          item.from.x + (item.to.x - item.from.x) * draw,
          item.from.y + (item.to.y - item.from.y) * draw,
          item.from.z + (item.to.z - item.from.z) * draw,
        );
        positions.needsUpdate = true;
        item.material.opacity = !shown
          ? 0
          : linked
            ? highlighted
              ? 0.82
              : 0.08
            : currentEdge
              ? 0.28 + draw * 0.42
              : 0.24;
      }

      const activeEdges = complete
        ? edges
        : edges.filter((item) => item.step === stepIndex && item.material.opacity > 0.05);
      packetState.forEach((packet, index) => {
        if (activeEdges.length === 0) {
          dummy.scale.setScalar(0.001);
          dummy.updateMatrix();
          packets.setMatrixAt(index, dummy.matrix);
          return;
        }
        packet.edge = index % activeEdges.length;
        packet.progress = (packet.progress + packet.speed * 0.016) % 1;
        const edge = activeEdges[packet.edge];
        dummy.position.lerpVectors(edge.from, edge.to, packet.progress);
        dummy.scale.setScalar(complete ? 0.85 : 1.15);
        dummy.updateMatrix();
        packets.setMatrixAt(index, dummy.matrix);
      });
      packets.instanceMatrix.needsUpdate = true;
      packetMaterial.opacity = activeEdges.length === 0 ? 0 : 0.95;

      modules.forEach((module, index) => {
        const start = index / MODULES.length;
        const built = easeOut(clamp((storyProgress - start) / 0.28));
        module.group.scale.setScalar(0.72 + built * 0.28);
        module.solidMaterial.opacity = built * 0.9;
        module.wireMaterial.opacity = 0.25 + built * 0.6;
        coreEdges[index].opacity = built * 0.45;
      });

      placeOverlay();
      renderer.render(scene, camera);
    };

    resize();
    renderer.render(scene, camera);
    ensureStoryStarted();
    onReady?.();
    animate();
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, [onReady]);

  const activeNode = GRAPH.nodes.find((node) => node.id === highlight);

  return (
    <div ref={rootRef} className="absolute inset-0">
      <div ref={mountRef} className="absolute inset-0" />
      <div className="absolute inset-0">
        {GRAPH.nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            data-graph-node={node.id}
            aria-label={
              node.kind === "project"
                ? `${node.label} project`
                : `${node.label} skill`
            }
            className="absolute left-0 top-0 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full"
            onPointerEnter={() => interactive && setHighlight(node.id)}
            onPointerLeave={() => setHighlight(null)}
            onFocus={() => interactive && setHighlight(node.id)}
            onBlur={() => setHighlight(null)}
            onClick={() => {
              if (!interactive) return;
              setHighlight(node.id);
              if (node.flagship && node.projectId) {
                openFlagshipProject(node.projectId);
              }
            }}
          />
        ))}
        {GRAPH.nodes.map((node) => (
          <span
            key={`label-${node.id}`}
            data-graph-label={node.id}
            style={{ opacity: 0 }}
            className="pointer-events-none absolute left-0 top-0 rounded-full border border-white/10 bg-[#07070c]/80 px-1.5 py-0.5 text-[9px] font-medium tracking-wide text-slate-100 sm:text-[10px]"
          >
            {node.label}
          </span>
        ))}
        {interactive && activeNode ? (
          <p className="pointer-events-none absolute bottom-3 left-3 rounded-full border border-white/15 bg-[#07070c]/80 px-3 py-1 text-[11px] text-cyan-100">
            {activeNode.kind === "project" ? "Project" : "Skill"} · {activeNode.label}
          </p>
        ) : null}
      </div>
    </div>
  );
}
