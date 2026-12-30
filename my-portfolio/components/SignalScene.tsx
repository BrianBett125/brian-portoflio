"use client";

import { useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import * as THREE from "three";

type Outcome = "idle" | "running" | "success" | "duplicate" | "timeout";
type Palette = { primary: string; glow: string; border: string };

function TraceGeometry({
  activeIndex,
  runId,
  running,
  outcome,
  palette,
}: {
  activeIndex: number;
  runId: number;
  running: boolean;
  outcome: Outcome;
  palette: Palette;
}) {
  const packet = useRef<THREE.Group>(null);
  const startedAt = useRef(0);
  const runRef = useRef(runId);
  const stepRef = useRef(activeIndex);
  const { viewport } = useThree();
  const stagePoints = Array.from({ length: 7 }, (_, index) => new THREE.Vector3(
    (index / 6 - 0.5) * viewport.width * 0.86,
    viewport.height * 0.42 + Math.sin(index * 1.12) * viewport.height * 0.018,
    Math.sin(index * 0.8) * 0.14,
  ));
  const nodePoints = stagePoints.map((point) => new THREE.Vector3(point.x, viewport.height * 0.23, point.z));
  const nodeRadius = Math.min(viewport.height * 0.052, viewport.width / 30);

  useFrame((state) => {
    if (!packet.current) return;
    if (runRef.current !== runId) {
      runRef.current = runId;
      startedAt.current = state.clock.elapsedTime;
    }
    if (stepRef.current !== activeIndex) {
      stepRef.current = activeIndex;
      startedAt.current = state.clock.elapsedTime;
    }
    const from = Math.max(0, Math.min(stagePoints.length - 1, activeIndex));
    const to = Math.min(stagePoints.length - 1, from + 1);
    const elapsed = state.clock.elapsedTime - startedAt.current;
    const progress = running ? Math.min(1, elapsed / 0.72) : 0;
    const eased = progress * progress * (3 - 2 * progress);
    packet.current.position.copy(stagePoints[from]).lerp(stagePoints[to], eased);
    packet.current.scale.setScalar(running ? 1 + Math.sin(state.clock.elapsedTime * 7) * 0.12 : 1);
  });

  const finishColor = outcome === "success" ? palette.primary : palette.glow;

  return (
    <>
      {stagePoints.slice(0, -1).map((point, index) => {
        const completed = index < activeIndex || outcome === "success";
        const active = running && index === activeIndex;
        return (
          <Line
            key={index}
            points={[point, stagePoints[index + 1]]}
            color={completed || active ? palette.glow : palette.border}
            lineWidth={active ? 1.8 : 1.1}
            transparent
            opacity={active ? 0.95 : completed ? 0.78 : 0.52}
          />
        );
      })}
      {stagePoints.map((point, index) => (
        <group key={index}>
          <Line points={[point, nodePoints[index]]} color={palette.border} lineWidth={0.8} transparent opacity={0.55} />
          <mesh position={nodePoints[index]}>
            <torusGeometry args={[index <= activeIndex ? nodeRadius * 1.08 : nodeRadius * 0.92, nodeRadius * 0.07, 5, 32]} />
            <meshBasicMaterial
              color={index <= activeIndex ? palette.glow : palette.border}
              transparent
              opacity={index <= activeIndex ? 0.82 : 0.6}
            />
          </mesh>
        </group>
      ))}
      <group ref={packet} position={stagePoints[0]}>
        <mesh>
          <sphereGeometry args={[nodeRadius * 0.34, 12, 10]} />
          <meshBasicMaterial color={finishColor} />
        </mesh>
        <mesh>
          <sphereGeometry args={[nodeRadius * 0.8, 12, 10]} />
          <meshBasicMaterial color={finishColor} transparent opacity={0.16} depthWrite={false} />
        </mesh>
      </group>
    </>
  );
}

export default function SignalScene({
  activeIndex,
  runId,
  running,
  outcome,
  palette,
}: {
  activeIndex: number;
  runId: number;
  running: boolean;
  outcome: Outcome;
  palette: Palette;
}) {
  return (
    <Canvas
      aria-hidden="true"
      dpr={[1, 1.5]}
      camera={{ position: [0, 0, 8], fov: 38, near: 0.1, far: 30 }}
      frameloop={running ? "always" : "demand"}
      gl={{ alpha: true, antialias: false, powerPreference: "low-power" }}
      fallback={null}
    >
      <TraceGeometry
        activeIndex={activeIndex}
        runId={runId}
        running={running}
        outcome={outcome}
        palette={palette}
      />
    </Canvas>
  );
}
