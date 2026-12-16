"use client";

import { useEffect, useMemo } from "react";
import { createBeveledSlabGeometry } from "@/components/three/geometry";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface BatteryPackProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  onSelect: () => void;
}

export function BatteryPack({
  materials,
  isSelected,
  onSelect,
}: BatteryPackProps) {
  const cellGeo = useMemo(
    () => createBeveledSlabGeometry(0.62, 0.64, 0.034, 0.035, 0.006, 1),
    [],
  );

  useEffect(() => {
    return () => {
      cellGeo.dispose();
    };
  }, [cellGeo]);

  const cellOffsets = [-1.02, -0.34, 0.34, 1.02];

  return (
    <group
      name="batteryGroup"
      position={[0, 0.01, 0.56]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* 4 contoured lithium-polymer cells */}
      {cellOffsets.map((xPos, i) => (
        <mesh
          key={i}
          geometry={cellGeo}
          position={[xPos, 0, 0]}
          material={isSelected ? materials.highlightGold : materials.batteryPolymer}
        />
      ))}

      {/* BMS bus bar, braided power lead & 6-pin JST connector */}
      <mesh position={[0, 0.014, -0.33]} material={materials.graphitePort}>
        <boxGeometry args={[2.6, 0.012, 0.055]} />
      </mesh>
      <mesh position={[-0.28, 0.016, -0.4]} material={materials.graphitePort}>
        <boxGeometry args={[0.09, 0.01, 0.14]} />
      </mesh>
      <mesh position={[-0.28, 0.018, -0.48]} material={materials.goldContact}>
        <boxGeometry args={[0.16, 0.012, 0.055]} />
      </mesh>
    </group>
  );
}
