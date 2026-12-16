"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createBeveledSlabGeometry } from "@/components/three/geometry";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface BaseChassisProps {
  materials: LaptopMaterialSet;
  isDimmed: boolean;
  isSimplifiedMobile: boolean;
}

export function BaseChassis({
  materials,
  isDimmed,
  isSimplifiedMobile,
}: BaseChassisProps) {
  const screwRef = useRef<THREE.InstancedMesh>(null);
  const ventRef = useRef<THREE.InstancedMesh>(null);

  const { bodyGeo, rimGeo } = useMemo(() => {
    const segments = isSimplifiedMobile ? 1 : 3;
    return {
      bodyGeo: createBeveledSlabGeometry(3.2, 2.2, 0.11, 0.11, 0.016, segments),
      rimGeo: createBeveledSlabGeometry(3.16, 2.16, 0.014, 0.1, 0.004, 1),
    };
  }, [isSimplifiedMobile]);

  const dimmedMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141923",
        transparent: true,
        opacity: 0.42,
        metalness: 0.6,
        roughness: 0.4,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      bodyGeo.dispose();
      rimGeo.dispose();
      dimmedMat.dispose();
    };
  }, [bodyGeo, rimGeo, dimmedMat]);

  const screwCount = isSimplifiedMobile ? 4 : 8;
  const ventCount = 12;

  useEffect(() => {
    const dummy = new THREE.Object3D();
    if (screwRef.current) {
      const coords: Array<[number, number]> = [
        [-1.42, -0.94],
        [1.42, -0.94],
        [-1.42, 0.94],
        [1.42, 0.94],
        [-0.48, -0.94],
        [0.48, -0.94],
        [-0.48, 0.94],
        [0.48, 0.94],
      ];
      for (let i = 0; i < screwCount; i++) {
        const [x, z] = coords[i];
        dummy.position.set(x, -0.056, z);
        dummy.updateMatrix();
        screwRef.current.setMatrixAt(i, dummy.matrix);
      }
      screwRef.current.instanceMatrix.needsUpdate = true;
    }

    if (ventRef.current) {
      for (let i = 0; i < ventCount; i++) {
        dummy.position.set(-1.1 + i * 0.2, -0.056, -0.62);
        dummy.updateMatrix();
        ventRef.current.setMatrixAt(i, dummy.matrix);
      }
      ventRef.current.instanceMatrix.needsUpdate = true;
    }
  }, [screwCount]);

  const rubberFeetPositions: Array<[number, number, number]> = [
    [-1.32, -0.058, -0.84],
    [1.32, -0.058, -0.84],
    [-1.32, -0.058, 0.84],
    [1.32, -0.058, 0.84],
  ];

  return (
    <group name="baseChassis" position={[0, -0.035, 0]}>
      {/* Main anodized lower unibody */}
      <mesh
        geometry={bodyGeo}
        material={isDimmed ? dimmedMat : materials.anodizedAluminum}
      />

      {/* Machined chamfer edge trim */}
      <mesh geometry={rimGeo} material={materials.machinedBevel} position={[0, 0.054, 0]} />

      {/* Front palm-rest ergonomic thumb-scoop recess */}
      <mesh position={[0, 0.048, 1.07]} material={materials.graphitePort}>
        <boxGeometry args={[0.56, 0.016, 0.06]} />
      </mesh>

      {/* Rear exhaust louver channel */}
      <mesh position={[0, 0.008, -1.09]} material={materials.graphitePort}>
        <boxGeometry args={[2.1, 0.028, 0.03]} />
      </mesh>

      {/* Underside cooling intake louvers */}
      <instancedMesh
        ref={ventRef}
        args={[undefined, undefined, ventCount]}
        material={materials.graphitePort}
      >
        <boxGeometry args={[0.14, 0.004, 0.16]} />
      </instancedMesh>

      {/* Underside precision Torx fasteners */}
      <instancedMesh
        ref={screwRef}
        args={[undefined, undefined, screwCount]}
        material={materials.machinedBevel}
      >
        <cylinderGeometry args={[0.016, 0.016, 0.004, 10]} />
      </instancedMesh>

      {/* Underside rubber feet */}
      {rubberFeetPositions.map((pos, idx) => (
        <mesh key={idx} position={pos} material={materials.graphitePort}>
          <cylinderGeometry args={[0.065, 0.075, 0.014, 16]} />
        </mesh>
      ))}

      {/* Left side I/O ports with metallic inner collars (DC, 2x USB-C, 3.5mm) */}
      {[-0.56, -0.34, -0.14, 0.06].map((zPos, i) => (
        <group key={`left-port-${i}`} position={[-1.592, 0.005, zPos]}>
          <mesh material={materials.machinedBevel}>
            <boxGeometry args={[0.022, 0.028, i === 3 ? 0.038 : 0.106]} />
          </mesh>
          <mesh position={[-0.003, 0, 0]} material={materials.graphitePort}>
            <boxGeometry args={[0.022, 0.018, i === 3 ? 0.024 : 0.088]} />
          </mesh>
        </group>
      ))}

      {/* Right side I/O ports with metallic inner collars (HDMI, USB-A, SD slot) */}
      {[-0.44, -0.16, 0.14].map((zPos, i) => (
        <group key={`right-port-${i}`} position={[1.592, 0.005, zPos]}>
          <mesh material={materials.machinedBevel}>
            <boxGeometry args={[0.022, 0.032, i === 0 ? 0.15 : 0.12]} />
          </mesh>
          <mesh position={[0.003, 0, 0]} material={materials.graphitePort}>
            <boxGeometry args={[0.022, 0.022, i === 0 ? 0.13 : 0.1]} />
          </mesh>
        </group>
      ))}
    </group>
  );
}
