"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { BUILD_CYCLE_MS, stageIndex, stageProgress } from "@/lib/buildCycle";

type NodeDef = {
  id: string;
  label?: string;
  position: [number, number, number];
  color: number;
  scale: number;
  shape: "sphere" | "octa";
};

const NODE_DEFS: NodeDef[] = [
  { id: "llm", label: "LLM Agents", position: [-2.15, 1.15, 0.2], color: 0x22d3ee, scale: 0.16, shape: "sphere" },
  { id: "kg", label: "Knowledge Graph", position: [-2.35, 0.02, -0.2], color: 0xa78bfa, scale: 0.22, shape: "octa" },
  { id: "doc", label: "Document AI", position: [-1.9, -1.15, 0.25], color: 0x34d399, scale: 0.15, shape: "sphere" },
  { id: "next", label: "Next.js", position: [-0.75, 1.35, -0.15], color: 0x67e8f9, scale: 0.13, shape: "octa" },
  { id: "nest", label: "NestJS", position: [-0.45, 0.1, 0.4], color: 0x34d399, scale: 0.14, shape: "octa" },
  { id: "fast", label: "FastAPI", position: [-0.1, 0.85, -0.35], color: 0xa78bfa, scale: 0.13, shape: "sphere" },
  { id: "aws", label: "AWS", position: [-0.25, -0.85, -0.25], color: 0x818cf8, scale: 0.14, shape: "octa" },
  { id: "rn", label: "React Native", position: [0.2, -1.3, 0.3], color: 0x22d3ee, scale: 0.14, shape: "sphere" },
  { id: "hub", position: [0.72, 0.05, 0], color: 0xe0f2fe, scale: 0.18, shape: "sphere" },
  { id: "s1", position: [-1.25, 0.55, 0.55], color: 0x6366f1, scale: 0.07, shape: "sphere" },
  { id: "s2", position: [-1.4, -0.45, -0.5], color: 0x34d399, scale: 0.06, shape: "octa" },
  { id: "s3", position: [0.25, 0.5, 0.5], color: 0xa78bfa, scale: 0.07, shape: "sphere" },
];

const EDGE_IDS: Array<[string, string]> = [
  ["llm", "kg"],
  ["kg", "doc"],
  ["llm", "next"],
  ["next", "fast"],
  ["fast", "nest"],
  ["kg", "nest"],
  ["doc", "aws"],
  ["aws", "rn"],
  ["nest", "hub"],
  ["fast", "hub"],
  ["rn", "hub"],
  ["aws", "hub"],
];

const MODULES = [
  { name: "Data", y: -0.82, color: 0x34d399 },
  { name: "AI", y: 0, color: 0xa78bfa },
  { name: "Interface", y: 0.82, color: 0x22d3ee },
];

export function HeroScene() {
  const rootRef = useRef<HTMLDivElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    const root = rootRef.current;
    if (!mount || !root) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 50);
    camera.position.set(0, 0, 7.3);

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

    const nodes = NODE_DEFS.map((def) => ({
      ...def,
      position: new THREE.Vector3(...def.position),
    }));
    const byId = new Map(nodes.map((node) => [node.id, node]));
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    function addInstanced(shape: "sphere" | "octa") {
      const subset = nodes.filter((node) => node.shape === shape);
      const geometry =
        shape === "sphere"
          ? new THREE.SphereGeometry(1, 18, 14)
          : new THREE.OctahedronGeometry(1, 0);
      const material = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.95,
      });
      const glowMaterial = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.22,
      });
      geometries.push(geometry);
      materials.push(material, glowMaterial);
      const mesh = new THREE.InstancedMesh(geometry, material, subset.length);
      const glow = new THREE.InstancedMesh(geometry, glowMaterial, subset.length);
      const dummy = new THREE.Object3D();
      const color = new THREE.Color();
      subset.forEach((node, index) => {
        dummy.position.copy(node.position);
        dummy.scale.setScalar(node.scale);
        dummy.updateMatrix();
        mesh.setMatrixAt(index, dummy.matrix);
        color.setHex(node.color);
        mesh.setColorAt(index, color);
        dummy.scale.setScalar(node.scale * 2.4);
        dummy.updateMatrix();
        glow.setMatrixAt(index, dummy.matrix);
        glow.setColorAt(index, color);
      });
      graph.add(glow, mesh);
      return mesh;
    }

    addInstanced("sphere");
    addInstanced("octa");

    const edgePairs = EDGE_IDS.map(([from, to]) => [
      byId.get(from)!.position,
      byId.get(to)!.position,
    ]);
    const moduleAnchors = MODULES.map(
      (module) => new THREE.Vector3(1.95, module.y, 0),
    );
    const hub = byId.get("hub")!.position;
    moduleAnchors.forEach((anchor, index) => {
      edgePairs.push([hub, anchor]);
      if (index > 0) edgePairs.push([moduleAnchors[index - 1], anchor]);
    });

    const edgePositions = new Float32Array(edgePairs.length * 6);
    edgePairs.forEach(([from, to], index) => {
      edgePositions.set([from.x, from.y, from.z, to.x, to.y, to.z], index * 6);
    });
    const edgeGeometry = new THREE.BufferGeometry();
    edgeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(edgePositions, 3),
    );
    const edgeMaterial = new THREE.LineBasicMaterial({
      color: 0x67e8f9,
      transparent: true,
      opacity: 0.55,
    });
    geometries.push(edgeGeometry);
    materials.push(edgeMaterial);
    graph.add(new THREE.LineSegments(edgeGeometry, edgeMaterial));

    const packetCount = 18;
    const packetGeometry = new THREE.SphereGeometry(0.045, 8, 8);
    const packetMaterial = new THREE.MeshBasicMaterial({ color: 0xf0fdff });
    const packets = new THREE.InstancedMesh(
      packetGeometry,
      packetMaterial,
      packetCount,
    );
    geometries.push(packetGeometry);
    materials.push(packetMaterial);
    graph.add(packets);
    const packetState = Array.from({ length: packetCount }, (_, index) => ({
      edge: index % edgePairs.length,
      progress: (index / packetCount) % 1,
      speed: 0.18 + (index % 5) * 0.035,
    }));

    const boxGeometry = new THREE.BoxGeometry(0.95, 0.36, 0.5);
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
        opacity: 0.85,
      });
      materials.push(solidMaterial, wireMaterial);
      const solid = new THREE.Mesh(boxGeometry, solidMaterial);
      const wire = new THREE.LineSegments(edgeBoxGeometry, wireMaterial);
      const group = new THREE.Group();
      group.position.set(1.95, module.y, 0);
      group.rotation.set(0.35, -0.55, 0);
      group.add(wire, solid);
      graph.add(group);
      return { group, solidMaterial };
    });

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };
    const dummy = new THREE.Object3D();
    const projected = new THREE.Vector3();
    let frame = 0;
    let running = true;
    let visible = true;

    const resize = () => {
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      camera.aspect = width / height;
      camera.position.z = width < 520 ? 8.7 : 7.15;
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
      renderer.setSize(width, height, false);
      graph.scale.setScalar(1);
    };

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

    const placeLabels = () => {
      graph.updateMatrixWorld(true);
      const width = mount.clientWidth || 1;
      const height = mount.clientHeight || 1;
      const placed: Array<{ x: number; y: number }> = [];
      root.querySelectorAll<HTMLElement>("[data-graph-label]").forEach((label) => {
        const node = byId.get(label.dataset.graphLabel ?? "");
        if (!node) return;
        projected.copy(node.position);
        graph.localToWorld(projected);
        projected.project(camera);
        const x = (projected.x * 0.5 + 0.5) * width;
        const y = (-projected.y * 0.5 + 0.5) * height;
        const labelWidth = label.offsetWidth || 80;
        const left = Math.max(6, Math.min(x - labelWidth / 2, width - labelWidth - 6));
        let top = Math.max(6, Math.min(y - 26, height - 24));
        for (const other of placed) {
          if (Math.abs(other.y - top) < 20 && Math.abs(other.x - left) < labelWidth) {
            top = Math.min(height - 24, other.y + 20);
          }
        }
        placed.push({ x: left, y: top });
        label.style.transform = `translate(${left}px, ${top}px)`;
        label.style.opacity = projected.z > 1 ? "0" : "1";
      });
    };

    const animate = () => {
      frame = window.requestAnimationFrame(animate);
      if (!running || !visible || document.hidden) return;

      const now = performance.now();
      const elapsed = now % BUILD_CYCLE_MS;
      const phase = stageIndex(elapsed);
      const local = stageProgress(elapsed);
      pointer.x += (target.x - pointer.x) * 0.05;
      pointer.y += (target.y - pointer.y) * 0.05;
      graph.rotation.y = Math.sin(now * 0.00015) * 0.12 + pointer.x * 0.08;
      graph.rotation.x = pointer.y * 0.05;
      graph.position.y = -window.scrollY * 0.00035;
      edgeMaterial.opacity = phase === 0 ? 0.35 + local * 0.4 : 0.5;

      packetState.forEach((packet, index) => {
        packet.progress = (packet.progress + packet.speed * 0.016) % 1;
        const [from, to] = edgePairs[packet.edge];
        dummy.position.lerpVectors(from, to, packet.progress);
        const nearCore = packet.progress > 0.82 ? 1 - (packet.progress - 0.82) / 0.18 : 1;
        dummy.scale.setScalar(0.7 + nearCore * 0.5);
        dummy.updateMatrix();
        packets.setMatrixAt(index, dummy.matrix);
      });
      packets.instanceMatrix.needsUpdate = true;

      const fadeOut = elapsed > BUILD_CYCLE_MS - 700 ? (BUILD_CYCLE_MS - elapsed) / 700 : 1;
      modules.forEach((module, index) => {
        const built = phase > index ? 1 : phase === index ? 1 - (1 - local) ** 3 : 0;
        const amount = built * fadeOut;
        module.group.scale.setScalar(0.72 + amount * 0.28);
        module.solidMaterial.opacity = amount * 0.92;
      });

      placeLabels();
      renderer.render(scene, camera);
    };

    resize();
    animate();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove);

    return () => {
      running = false;
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      observer.disconnect();
      geometries.forEach((geometry) => geometry.dispose());
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return (
    <div ref={rootRef} className="absolute inset-0">
      <div ref={mountRef} className="absolute inset-0" />
      <div className="pointer-events-none absolute inset-0">
        {NODE_DEFS.filter((node) => node.label).map((node) => (
          <span
            key={node.id}
            data-graph-label={node.id}
            className="absolute left-0 top-0 rounded-full border border-white/15 bg-[#07070c]/75 px-2 py-0.5 text-[10px] font-medium tracking-wide text-slate-100 sm:text-[11px]"
          >
            {node.label}
          </span>
        ))}
      </div>
    </div>
  );
}
