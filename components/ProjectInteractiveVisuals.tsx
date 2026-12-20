"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import { Layers, Shield, Bluetooth } from "lucide-react";
import { SceneErrorBoundary } from "./SceneErrorBoundary";

function UlpinBuildingScene({
  exploded,
  selectedTier,
}: {
  exploded: boolean;
  selectedTier: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const spread = exploded ? 0.92 : 0.44;

  useFrame((_, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += Math.min(delta, 0.05) * 0.14;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.55, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.02, 0]}>
        <planeGeometry args={[3.9, 3.9]} />
        <meshStandardMaterial
          color={selectedTier === 0 ? "#4B6BFB" : "#DDE6FA"}
          transparent
          opacity={selectedTier === 0 ? 0.55 : 0.72}
        />
      </mesh>
      <gridHelper args={[4.6, 12, "#4B6BFB", "#CBD5E1"]} position={[0, -0.01, 0]} />

      {[0, 1, 2].map((floorIdx) => {
        const y = 0.25 + floorIdx * spread;
        const isBuildingActive = selectedTier === 1;
        const isFloorActive = selectedTier === 2;
        const isUnitActive = selectedTier === 3;
        const isSpaceActive = selectedTier === 4;

        return (
          <group key={floorIdx} position={[0, y, 0]}>
            <mesh>
              <boxGeometry args={[2.2, 0.09, 1.8]} />
              <meshStandardMaterial
                color={
                  isFloorActive
                    ? "#7B61FF"
                    : isBuildingActive
                      ? "#4B6BFB"
                      : "#94A3B8"
                }
                transparent
                opacity={isFloorActive ? 0.88 : 0.58}
              />
            </mesh>

            {[
              [-0.52, -0.4],
              [0.52, -0.4],
              [-0.52, 0.4],
              [0.52, 0.4],
            ].map(([ux, uz], unitIdx) => (
              <mesh key={unitIdx} position={[ux, 0.14, uz]}>
                <boxGeometry args={[0.92, 0.18, 0.68]} />
                <meshStandardMaterial
                  color={
                    isUnitActive
                      ? "#4B6BFB"
                      : isSpaceActive && unitIdx === 1
                        ? "#7B61FF"
                        : "#CBD5E1"
                  }
                  transparent
                  opacity={
                    isUnitActive || (isSpaceActive && unitIdx === 1) ? 0.9 : 0.65
                  }
                />
              </mesh>
            ))}
          </group>
        );
      })}

      <mesh position={[0, 0.25 + spread, 0]}>
        <boxGeometry args={[2.32, spread * 2 + 0.65, 1.92]} />
        <meshBasicMaterial
          color="#4B6BFB"
          wireframe
          transparent
          opacity={selectedTier === 1 ? 0.55 : 0.2}
        />
      </mesh>
    </group>
  );
}

const ulpinTiers = [
  { id: 0, label: "Parcel", note: "Base geographic footprint anchoring property identity." },
  { id: 1, label: "Building", note: "Vertical structural envelope within the parcel." },
  { id: 2, label: "Floor", note: "Segmented elevation layers across stories." },
  { id: 3, label: "Unit", note: "Discrete apartments, offices, or owned units." },
  { id: 4, label: "Space", note: "Sub-unit functional rooms or shared spaces." },
];

export function BhuVistaInteractive3D() {
  const [exploded, setExploded] = useState(true);
  const [selectedTier, setSelectedTier] = useState(2);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="rounded-3xl glass-panel overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-6 py-4 bg-white">
        <div>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-accent-primary">
            Interactive 3D Concept · Illustrative Model
          </span>
          <h3 className="mt-0.5 font-display text-lg font-semibold text-ink">
            Spatial Hierarchy Explorer
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setExploded((prev) => !prev)}
          className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-surface-soft px-4 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent-primary/50"
        >
          <Layers className="h-3.5 w-3.5 text-accent-primary" />
          <span>{exploded ? "Collapse Stack" : "Explode Floors"}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 h-[340px] sm:h-[400px] bg-surface-soft relative">
          {mounted ? (
            <SceneErrorBoundary
              fallback={
                <div className="flex h-full items-center justify-center p-6 text-sm text-ink-muted">
                  Interactive WebGL preview unavailable in this browser context.
                </div>
              }
            >
              <Canvas dpr={[1, 1.5]} camera={{ position: [4.2, 3.2, 4.5], fov: 38 }}>
                <color attach="background" args={["#F3F6FD"]} />
                <ambientLight intensity={0.85} />
                <directionalLight position={[6, 8, 5]} intensity={1.0} color="#FFFFFF" />
                <pointLight position={[-4, 3, -4]} intensity={0.5} color="#C4B5FD" />
                <UlpinBuildingScene exploded={exploded} selectedTier={selectedTier} />
                <OrbitControls enableZoom={false} maxPolarAngle={Math.PI / 2.15} minPolarAngle={0.35} />
              </Canvas>
            </SceneErrorBoundary>
          ) : (
            <div className="flex h-full items-center justify-center font-mono text-xs text-ink-subtle">
              Initializing 3D Viewport...
            </div>
          )}
          <span className="pointer-events-none absolute bottom-3 left-4 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
            Drag to orbit · Illustrative geometry
          </span>
        </div>

        <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-line p-5 sm:p-6 bg-white">
          <div className="space-y-2">
            {ulpinTiers.map((tier) => {
              const active = selectedTier === tier.id;
              return (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTier(tier.id)}
                  className={`w-full text-left rounded-xl border px-4 py-3 transition-all ${
                    active
                      ? "border-accent-primary/45 bg-accent-soft/80 text-ink"
                      : "border-line bg-surface-soft/60 text-ink-muted hover:border-line-strong hover:text-ink"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.14em]">
                      0{tier.id + 1} · {tier.label}
                    </span>
                    {active && <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />}
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-muted">{tier.note}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

const sampleItems = [
  { id: "journal", label: "Daily Private Journal", tag: "Local Room DB" },
  { id: "questionnaire", label: "Health Questionnaire Responses", tag: "Local Room DB" },
  { id: "records", label: "Selected Health Records", tag: "Local Room DB" },
  { id: "notes", label: "Personal Notes", tag: "Private by Default" },
];

export function UnveilConsentConceptPreview() {
  const [shared, setShared] = useState<Record<string, boolean>>({
    journal: false,
    questionnaire: true,
    records: true,
    notes: false,
  });

  const sharedCount = Object.values(shared).filter(Boolean).length;

  return (
    <div className="rounded-3xl border border-indigo-200/70 bg-gradient-to-br from-[#F7FAFF] via-[#F2EEFF] to-[#EBF3FF] p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] text-accent-primary">
            <Shield className="h-3.5 w-3.5" />
            Conceptual Sharing Interaction
          </span>
          <h3 className="mt-1 font-display text-xl sm:text-2xl font-semibold text-ink">
            Patient-Controlled Selection Preview
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-white px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-accent-primary">
          <Bluetooth className="h-3.5 w-3.5" />
          {sharedCount} of {sampleItems.length} Selected
        </span>
      </div>

      <p className="mt-2.5 text-xs sm:text-sm text-ink-muted max-w-2xl">
        Toggle entries below to illustrate how patient-controlled sharing keeps information private until selected. (Conceptual demonstration — app is under active development.)
      </p>

      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3">
        {sampleItems.map((item) => {
          const isSelected = Boolean(shared[item.id]);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() =>
                setShared((prev) => ({ ...prev, [item.id]: !prev[item.id] }))
              }
              aria-pressed={isSelected}
              className={`text-left rounded-2xl border p-4 transition-all ${
                isSelected
                  ? "border-accent-primary/45 bg-white shadow-sm"
                  : "border-line bg-white/60 hover:bg-white"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-medium text-ink">{item.label}</span>
                <span
                  className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${
                    isSelected
                      ? "bg-accent-primary text-white"
                      : "bg-slate-100 text-ink-muted"
                  }`}
                >
                  {isSelected ? "Share" : "Private"}
                </span>
              </div>
              <span className="mt-1.5 block font-mono text-[10px] text-ink-subtle">
                {item.tag}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
