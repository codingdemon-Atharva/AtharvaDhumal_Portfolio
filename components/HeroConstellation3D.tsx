"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function MinimalLightLattice({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}) {
  const groupRef = useRef<THREE.Group>(null);

  const { nodePositions, linePositions } = useMemo(() => {
    const count = 34;
    const points: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const scale = 2.6 + ((i * 11) % 6) * 0.1;
      points.push(
        new THREE.Vector3(
          Math.cos(theta) * r * scale,
          y * scale * 0.72,
          Math.sin(theta) * r * scale
        )
      );
    }

    const posArray = new Float32Array(count * 3);
    points.forEach((p, idx) => {
      posArray[idx * 3] = p.x;
      posArray[idx * 3 + 1] = p.y;
      posArray[idx * 3 + 2] = p.z;
    });

    const segments: number[] = [];
    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        if (points[i].distanceTo(points[j]) < 1.95) {
          segments.push(
            points[i].x,
            points[i].y,
            points[i].z,
            points[j].x,
            points[j].y,
            points[j].z
          );
        }
      }
    }

    return {
      nodePositions: posArray,
      linePositions: new Float32Array(segments),
    };
  }, []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.04;
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      pointerRef.current.y * 0.08 + 0.08,
      0.03
    );
  });

  return (
    <group ref={groupRef} position={[1.8, 0.05, -0.4]}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
        </bufferGeometry>
        <lineBasicMaterial color="#4B6BFB" transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
        </bufferGeometry>
        <pointsMaterial
          color="#7B61FF"
          size={0.055}
          transparent
          opacity={0.42}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </group>
  );
}

export function HeroConstellation3D() {
  const [canRender3D, setCanRender3D] = useState(false);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    try {
      const testCanvas = document.createElement("canvas");
      const gl = testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
      if (gl) setCanRender3D(true);
    } catch {
      setCanRender3D(false);
    }

    const onMove = (event: PointerEvent) => {
      pointerRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  if (!canRender3D) return null;

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-80"
      aria-hidden="true"
    >
      <SceneErrorBoundary fallback={null}>
        <Canvas
          dpr={[1, 1.5]}
          camera={{ position: [0, 0, 6.6], fov: 40 }}
          gl={{ antialias: true, alpha: true, powerPreference: "low-power" }}
        >
          <MinimalLightLattice pointerRef={pointerRef} />
        </Canvas>
      </SceneErrorBoundary>
    </div>
  );
}
