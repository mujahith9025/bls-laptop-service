"use client";

import { useEffect, useMemo } from "react";
import { createBeveledSlabGeometry } from "@/components/three/geometry";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface DisplayAssemblyProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  layerSeparation: number;
  isSimplifiedMobile: boolean;
  onSelect: () => void;
}

export function DisplayAssembly({
  materials,
  isSelected,
  layerSeparation,
  isSimplifiedMobile,
  onSelect,
}: DisplayAssemblyProps) {
  const lidGeo = useMemo(
    () =>
      createBeveledSlabGeometry(
        3.18,
        2.16,
        0.042,
        0.1,
        0.01,
        isSimplifiedMobile ? 1 : 2,
      ),
    [isSimplifiedMobile],
  );

  useEffect(() => {
    return () => {
      lidGeo.dispose();
    };
  }, [lidGeo]);

  return (
    <group
      name="lidDisplayGroup"
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Aluminum A-Cover shell */}
      <mesh
        geometry={lidGeo}
        position={[0, 0.022 + layerSeparation * 0.4, 1.08]}
        material={materials.anodizedAluminum}
      />

      {/* Outer lid inlaid BLS geometric emblem */}
      <mesh
        position={[0, 0.046 + layerSeparation * 0.4, 1.08]}
        material={isSelected ? materials.highlightCyan : materials.machinedBevel}
      >
        <boxGeometry args={[0.38, 0.004, 0.095]} />
      </mesh>

      {/* Internal LED backlight diffuser film (visible during exploded/display inspection) */}
      <mesh
        position={[0, 0.008 + layerSeparation * 0.15, 1.07]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.displayDiffuser}
      >
        <planeGeometry args={[2.92, 1.86]} />
      </mesh>

      {/* Slim inner matte bezel frame */}
      <mesh
        position={[0, 0.002, 1.08]}
        material={isSelected ? materials.highlightCyan : materials.displayBezel}
      >
        <boxGeometry args={[3.08, 0.008, 2.04]} />
      </mesh>

      {/* Active IPS/OLED matrix showing procedural BLS Studio UI */}
      <mesh
        position={[0, -0.003 - layerSeparation * 0.15, 1.07]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.displayScreen}
      >
        <planeGeometry args={[2.94, 1.88]} />
      </mesh>

      {/* Glossy outer anti-reflective glass reflection sheet */}
      <mesh
        position={[0, -0.007 - layerSeparation * 0.35, 1.07]}
        rotation={[Math.PI / 2, 0, 0]}
        material={materials.displayGlass}
      >
        <planeGeometry args={[3.02, 1.98]} />
      </mesh>

      {/* Top bezel webcam lens + privacy dot */}
      <mesh position={[0, -0.005, 2.05]} material={materials.machinedBevel}>
        <cylinderGeometry args={[0.018, 0.018, 0.008, 12]} />
      </mesh>
      <mesh position={[0.06, -0.005, 2.05]} material={materials.highlightCyan}>
        <cylinderGeometry args={[0.007, 0.007, 0.008, 8]} />
      </mesh>
    </group>
  );
}
