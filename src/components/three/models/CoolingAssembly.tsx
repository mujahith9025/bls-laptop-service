"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface CoolingAssemblyProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  spinActive: boolean;
  reducedMotion: boolean;
  onSelect: () => void;
}

export function CoolingAssembly({
  materials,
  isSelected,
  spinActive,
  reducedMotion,
  onSelect,
}: CoolingAssemblyProps) {
  const impellerRef = useRef<THREE.Group>(null);
  const finStackRef = useRef<THREE.InstancedMesh>(null);
  const accumRef = useRef(0);
  const { invalidate } = useThree();

  const { pipe1Geo, pipe2Geo } = useMemo(() => {
    const curve1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.18, 0.018, -0.04),
      new THREE.Vector3(-0.36, 0.026, -0.18),
      new THREE.Vector3(-0.72, 0.026, -0.34),
      new THREE.Vector3(-0.98, 0.022, -0.44),
    ]);
    const curve2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.42, 0.018, -0.04),
      new THREE.Vector3(0.16, 0.028, -0.22),
      new THREE.Vector3(-0.38, 0.028, -0.34),
      new THREE.Vector3(-0.92, 0.022, -0.44),
    ]);
    return {
      pipe1Geo: new THREE.TubeGeometry(curve1, 24, 0.024, 10, false),
      pipe2Geo: new THREE.TubeGeometry(curve2, 28, 0.022, 10, false),
    };
  }, []);

  useEffect(() => {
    return () => {
      pipe1Geo.dispose();
      pipe2Geo.dispose();
    };
  }, [pipe1Geo, pipe2Geo]);

  const finCount = 16;
  useEffect(() => {
    if (!finStackRef.current) return;
    const dummy = new THREE.Object3D();
    for (let i = 0; i < finCount; i++) {
      dummy.position.set(-1.14 + i * 0.032, 0.022, -0.46);
      dummy.updateMatrix();
      finStackRef.current.setMatrixAt(i, dummy.matrix);
    }
    finStackRef.current.instanceMatrix.needsUpdate = true;
  }, []);

  useFrame((_, delta) => {
    if (!impellerRef.current || reducedMotion) return;
    if (isSelected || spinActive) {
      accumRef.current += delta;
      if (accumRef.current < 0.04) return;
      const step = Math.min(accumRef.current, 0.08);
      accumRef.current = 0;
      impellerRef.current.rotation.y += step * 5.5;
      invalidate();
    }
  });

  const pipeMat = isSelected ? materials.highlightGold : materials.copperHeatpipe;

  return (
    <group
      name="coolingGroup"
      position={[0, 0.024, -0.34]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* CPU & GPU Copper Cold Plates with Brass Retention Screws */}
      <group position={[-0.18, 0.014, -0.04]}>
        <mesh material={pipeMat}>
          <boxGeometry args={[0.27, 0.018, 0.25]} />
        </mesh>
        {[
          [-0.11, 0.012, -0.1],
          [0.11, 0.012, -0.1],
          [-0.11, 0.012, 0.1],
          [0.11, 0.012, 0.1],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} material={materials.goldContact}>
            <cylinderGeometry args={[0.014, 0.014, 0.008, 10]} />
          </mesh>
        ))}
      </group>

      <group position={[0.42, 0.014, -0.04]}>
        <mesh material={pipeMat}>
          <boxGeometry args={[0.25, 0.018, 0.23]} />
        </mesh>
        {[
          [-0.1, 0.012, -0.09],
          [0.1, 0.012, -0.09],
          [-0.1, 0.012, 0.09],
          [0.1, 0.012, 0.09],
        ].map((pos, idx) => (
          <mesh key={idx} position={pos as [number, number, number]} material={materials.goldContact}>
            <cylinderGeometry args={[0.014, 0.014, 0.008, 10]} />
          </mesh>
        ))}
      </group>

      {/* Dual Copper Heatpipes */}
      <mesh geometry={pipe1Geo} material={pipeMat} />
      <mesh geometry={pipe2Geo} material={pipeMat} />

      {/* Rear Exhaust Aluminum Fin Stack */}
      <instancedMesh
        ref={finStackRef}
        args={[undefined, undefined, finCount]}
        material={isSelected ? materials.highlightCyan : materials.machinedBevel}
      >
        <boxGeometry args={[0.01, 0.034, 0.14]} />
      </instancedMesh>

      {/* Radial Blower Fan Housing + 16 Curved Blades */}
      <group position={[-0.9, 0.018, -0.16]}>
        <mesh material={materials.fanShroud}>
          <cylinderGeometry args={[0.32, 0.32, 0.034, 28]} />
        </mesh>
        <mesh position={[0, 0.004, 0]} material={isSelected ? materials.highlightCyan : materials.graphitePort}>
          <cylinderGeometry args={[0.27, 0.27, 0.036, 24]} />
        </mesh>

        <group ref={impellerRef} position={[0, 0.007, 0]}>
          <mesh material={materials.brushedNickel}>
            <cylinderGeometry args={[0.075, 0.075, 0.038, 16]} />
          </mesh>
          {Array.from({ length: 16 }).map((_, i) => {
            const angle = (i / 16) * Math.PI * 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.16, 0, Math.sin(angle) * 0.16]}
                rotation={[0, -angle + 0.38, 0]}
                material={isSelected ? materials.highlightCyan : materials.machinedBevel}
              >
                <boxGeometry args={[0.14, 0.02, 0.011]} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}
