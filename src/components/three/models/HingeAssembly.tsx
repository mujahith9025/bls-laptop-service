"use client";

import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface HingeAssemblyProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  onSelect: () => void;
}

export function HingeAssembly({
  materials,
  isSelected,
  onSelect,
}: HingeAssemblyProps) {
  const mat = isSelected ? materials.highlightCyan : materials.machinedBevel;

  return (
    <group
      name="hingeGroup"
      position={[0, 0.074, -1.04]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Left torque barrel + stepped chassis bracket */}
      <mesh position={[-0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mat}>
        <cylinderGeometry args={[0.032, 0.032, 0.44, 18]} />
      </mesh>
      <mesh position={[-0.95, -0.012, 0.055]} material={materials.brushedNickel}>
        <boxGeometry args={[0.38, 0.018, 0.11]} />
      </mesh>

      {/* Right torque barrel + stepped chassis bracket */}
      <mesh position={[0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]} material={mat}>
        <cylinderGeometry args={[0.032, 0.032, 0.44, 18]} />
      </mesh>
      <mesh position={[0.95, -0.012, 0.055]} material={materials.brushedNickel}>
        <boxGeometry args={[0.38, 0.018, 0.11]} />
      </mesh>

      {/* Center clutch bridge */}
      <mesh position={[0, -0.005, 0]} material={materials.anodizedAluminum}>
        <boxGeometry args={[1.4, 0.026, 0.048]} />
      </mesh>
    </group>
  );
}
