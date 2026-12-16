"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createBeveledSlabGeometry } from "@/components/three/geometry";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface MotherboardProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  isDimmed: boolean;
  isSimplifiedMobile: boolean;
  onSelect: () => void;
}

export function Motherboard({
  materials,
  isSelected,
  isDimmed,
  isSimplifiedMobile,
  onSelect,
}: MotherboardProps) {
  const smdRef = useRef<THREE.InstancedMesh>(null);
  const vrmRef = useRef<THREE.InstancedMesh>(null);

  const pcbGeo = useMemo(
    () => createBeveledSlabGeometry(2.74, 1.06, 0.022, 0.04, 0.004, 1),
    [],
  );

  useEffect(() => {
    return () => {
      pcbGeo.dispose();
    };
  }, [pcbGeo]);

  const smdCount = isSimplifiedMobile ? 10 : 20;
  const vrmCount = 8;

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (smdRef.current) {
      for (let i = 0; i < smdCount; i++) {
        const row = Math.floor(i / 5);
        const col = i % 5;
        dummy.position.set(-0.95 + col * 0.45, 0.02, -0.32 + row * 0.22);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        smdRef.current.setMatrixAt(i, dummy.matrix);
      }
      smdRef.current.instanceMatrix.needsUpdate = true;
    }

    if (vrmRef.current) {
      for (let i = 0; i < vrmCount; i++) {
        dummy.position.set(-0.42 + i * 0.11, 0.026, -0.36);
        dummy.scale.set(1, 1, 1);
        dummy.updateMatrix();
        vrmRef.current.setMatrixAt(i, dummy.matrix);
      }
      vrmRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [smdCount]);

  return (
    <group
      name="motherboardGroup"
      position={[0, 0.008, -0.34]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Dark-cobalt multi-layer PCB with procedural trace & bump detail */}
      <mesh
        geometry={pcbGeo}
        material={materials.pcbCobalt}
      />

      {isSelected && (
        <mesh position={[0, -0.008, 0]} material={materials.highlightCyan}>
          <boxGeometry args={[2.79, 0.009, 1.11]} />
        </mesh>
      )}

      {/* Main CPU Package */}
      <group position={[-0.18, 0.02, -0.04]}>
        <mesh material={materials.graphitePort}>
          <boxGeometry args={[0.38, 0.016, 0.34]} />
        </mesh>
        <mesh position={[0, 0.013, 0]} material={materials.siliconDie}>
          <boxGeometry args={[0.2, 0.014, 0.18]} />
        </mesh>
      </group>

      {/* Discrete GPU / Controller Package */}
      <group position={[0.42, 0.02, -0.04]}>
        <mesh material={materials.graphitePort}>
          <boxGeometry args={[0.34, 0.016, 0.32]} />
        </mesh>
        <mesh position={[0, 0.013, 0]} material={materials.siliconDie}>
          <boxGeometry args={[0.18, 0.014, 0.16]} />
        </mesh>
      </group>

      {/* Brushed Nickel EMI RF Shielding Cans */}
      <mesh position={[0.92, 0.022, -0.18]} material={materials.brushedNickel}>
        <boxGeometry args={[0.36, 0.024, 0.28]} />
      </mesh>
      <mesh position={[-1.02, 0.02, 0.24]} material={materials.brushedNickel}>
        <boxGeometry args={[0.28, 0.02, 0.22]} />
      </mesh>

      {/* CMOS Coin Cell Detail */}
      <mesh position={[1.08, 0.019, 0.28]} material={materials.machinedBevel}>
        <cylinderGeometry args={[0.075, 0.075, 0.012, 20]} />
      </mesh>

      {/* VRM Power Inductors */}
      <instancedMesh
        ref={vrmRef}
        args={[undefined, undefined, vrmCount]}
        material={materials.fanShroud}
      >
        <boxGeometry args={[0.075, 0.026, 0.075]} />
      </instancedMesh>

      {/* SMD Capacitors & micro-ICs */}
      <instancedMesh
        ref={smdRef}
        args={[undefined, undefined, smdCount]}
        material={isDimmed ? materials.graphitePort : materials.goldContact}
      >
        <boxGeometry args={[0.04, 0.014, 0.024]} />
      </instancedMesh>

      {/* Edge I/O Shields & eDP/Battery Headers */}
      <mesh position={[-1.24, 0.024, 0.12]} material={materials.brushedNickel}>
        <boxGeometry args={[0.16, 0.028, 0.24]} />
      </mesh>
      <mesh position={[1.24, 0.024, 0.12]} material={materials.brushedNickel}>
        <boxGeometry args={[0.16, 0.028, 0.22]} />
      </mesh>
      <mesh position={[0, 0.018, -0.45]} material={materials.goldContact}>
        <boxGeometry args={[0.32, 0.012, 0.05]} />
      </mesh>
    </group>
  );
}
