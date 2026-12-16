"use client";

import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface RamStorageProps {
  materials: LaptopMaterialSet;
  selectedRam: boolean;
  selectedStorage: boolean;
  ramOffsetY: number;
  storageOffsetY: number;
  onSelectRam: () => void;
  onSelectStorage: () => void;
}

export function RamStorage({
  materials,
  selectedRam,
  selectedStorage,
  ramOffsetY,
  storageOffsetY,
  onSelectRam,
  onSelectStorage,
}: RamStorageProps) {
  return (
    <group name="ramStorageGroup" position={[0, 0.026, -0.02]}>
      {/* Dual SO-DIMM Memory Modules + Metallic Retention Latches */}
      <group
        name="ramModules"
        position={[-0.32, ramOffsetY, 0.14]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectRam();
        }}
      >
        {[0, 0.15].map((zOff, idx) => (
          <group key={idx} position={[0, 0, zOff]}>
            <mesh material={selectedRam ? materials.highlightCyan : materials.pcbCobalt}>
              <boxGeometry args={[0.66, 0.014, 0.11]} />
            </mesh>
            {/* Gold contact edge pins */}
            <mesh position={[0, -0.002, -0.056]} material={materials.goldContact}>
              <boxGeometry args={[0.62, 0.008, 0.012]} />
            </mesh>
            {/* Side metallic retention clips */}
            <mesh position={[-0.34, 0.002, 0]} material={materials.machinedBevel}>
              <boxGeometry args={[0.02, 0.016, 0.095]} />
            </mesh>
            <mesh position={[0.34, 0.002, 0]} material={materials.machinedBevel}>
              <boxGeometry args={[0.02, 0.016, 0.095]} />
            </mesh>
            {/* 4 DRAM IC chips per module */}
            {[-0.22, -0.075, 0.075, 0.22].map((xChip, cIdx) => (
              <mesh key={cIdx} position={[xChip, 0.01, 0]} material={materials.graphitePort}>
                <boxGeometry args={[0.1, 0.01, 0.068]} />
              </mesh>
            ))}
          </group>
        ))}
      </group>

      {/* M.2 2280 NVMe SSD Storage Module + M-Key Socket & Standoff Screw */}
      <group
        name="ssdModule"
        position={[0.72, storageOffsetY, 0.18]}
        onClick={(e) => {
          e.stopPropagation();
          onSelectStorage();
        }}
      >
        <mesh material={selectedStorage ? materials.highlightGold : materials.graphitePort}>
          <boxGeometry args={[0.78, 0.014, 0.22]} />
        </mesh>
        {/* Copper-graphene thermal spreader */}
        <mesh
          position={[0.04, 0.01, 0]}
          material={selectedStorage ? materials.highlightGold : materials.copperHeatpipe}
        >
          <boxGeometry args={[0.52, 0.006, 0.17]} />
        </mesh>
        {/* M.2 M-key socket & gold edge pins */}
        <mesh position={[-0.4, 0.002, 0]} material={materials.fanShroud}>
          <boxGeometry args={[0.055, 0.02, 0.21]} />
        </mesh>
        <mesh position={[-0.36, 0, 0]} material={materials.goldContact}>
          <boxGeometry args={[0.03, 0.01, 0.18]} />
        </mesh>
        {/* Standoff screw */}
        <mesh position={[0.37, 0.012, 0]} material={materials.machinedBevel}>
          <cylinderGeometry args={[0.02, 0.02, 0.012, 12]} />
        </mesh>
      </group>
    </group>
  );
}
