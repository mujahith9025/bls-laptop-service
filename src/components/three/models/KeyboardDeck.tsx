"use client";

import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { createBeveledSlabGeometry } from "@/components/three/geometry";
import type { LaptopMaterialSet } from "@/components/three/LaptopMaterials";

interface KeyboardDeckProps {
  materials: LaptopMaterialSet;
  isSelected: boolean;
  isTranslucent: boolean;
  isSimplifiedMobile: boolean;
  onSelect: () => void;
}

interface KeyDef {
  x: number;
  z: number;
  w: number;
  d: number;
}

function buildRealisticLaptopKeys(): KeyDef[] {
  const keys: KeyDef[] = [];
  const totalWidth = 2.48;
  const startX = -totalWidth / 2;

  // Row 0: Half-height Function row (14 keys)
  const fStep = totalWidth / 14;
  for (let i = 0; i < 14; i++) {
    keys.push({
      x: startX + fStep * (i + 0.5),
      z: -0.78,
      w: fStep - 0.024,
      d: 0.088,
    });
  }

  // Rows 1-3: Number row + Staggered QWERTY rows (14 keys per row)
  const rowZ = [-0.635, -0.485, -0.335];
  const staggers = [0, 0.035, 0.065];
  const colStep = totalWidth / 14;
  rowZ.forEach((z, rIdx) => {
    for (let c = 0; c < 14; c++) {
      const extraLeft = c === 0 ? staggers[rIdx] : 0;
      keys.push({
        x: startX + colStep * (c + 0.5) + (c === 0 ? extraLeft * 0.25 : 0),
        z,
        w: colStep - 0.024,
        d: 0.122,
      });
    }
  });

  // Row 4: Shift + Z..M + Shift
  const r4Widths = [0.32, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.15, 0.34];
  let cx = startX;
  const scale4 = totalWidth / r4Widths.reduce((a, b) => a + b, 0);
  r4Widths.forEach((rw) => {
    const w = rw * scale4;
    keys.push({ x: cx + w / 2, z: -0.185, w: w - 0.024, d: 0.122 });
    cx += w;
  });

  // Row 5: Bottom modifier row + wide Spacebar + Arrow keys
  const r5Widths = [0.22, 0.18, 0.18, 0.92, 0.18, 0.18, 0.16, 0.16, 0.16];
  let bx = startX;
  const scale5 = totalWidth / r5Widths.reduce((a, b) => a + b, 0);
  r5Widths.forEach((rw) => {
    const w = rw * scale5;
    keys.push({ x: bx + w / 2, z: -0.035, w: w - 0.024, d: 0.122 });
    bx += w;
  });

  return keys;
}

const KEY_LAYOUT = buildRealisticLaptopKeys();

export function KeyboardDeck({
  materials,
  isSelected,
  isTranslucent,
  isSimplifiedMobile,
  onSelect,
}: KeyboardDeckProps) {
  const keysRef = useRef<THREE.InstancedMesh>(null);

  const deckGeo = useMemo(
    () =>
      createBeveledSlabGeometry(
        3.12,
        2.12,
        0.02,
        0.09,
        0.005,
        isSimplifiedMobile ? 1 : 2,
      ),
    [isSimplifiedMobile],
  );

  const translucentDeckMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: "#141923",
        metalness: 0.5,
        roughness: 0.4,
        transparent: true,
        opacity: 0.22,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      deckGeo.dispose();
      translucentDeckMat.dispose();
    };
  }, [deckGeo, translucentDeckMat]);

  useEffect(() => {
    if (!keysRef.current) return;
    const dummy = new THREE.Object3D();
    KEY_LAYOUT.forEach((k, idx) => {
      dummy.position.set(k.x, 0.017, k.z);
      dummy.scale.set(k.w, 1, k.d);
      dummy.updateMatrix();
      keysRef.current!.setMatrixAt(idx, dummy.matrix);
    });
    keysRef.current.instanceMatrix.needsUpdate = true;
  }, [isTranslucent]);

  return (
    <group
      name="keyboardDeckGroup"
      position={[0, 0.062, 0]}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Upper C-deck aluminum plate */}
      <mesh
        geometry={deckGeo}
        material={isTranslucent ? translucentDeckMat : materials.anodizedAluminum}
      />

      {!isTranslucent && (
        <>
          {/* Flanking perforated acoustic speaker grilles */}
          <mesh position={[-1.39, 0.011, -0.4]} material={materials.speakerGrille}>
            <boxGeometry args={[0.18, 0.004, 0.88]} />
          </mesh>
          <mesh position={[1.39, 0.011, -0.4]} material={materials.speakerGrille}>
            <boxGeometry args={[0.18, 0.004, 0.88]} />
          </mesh>

          {/* Subtle keyboard backlight tray */}
          <mesh
            position={[0, 0.009, -0.4]}
            material={isSelected ? materials.highlightCyan : materials.backlightGlow}
          >
            <boxGeometry args={[2.52, 0.004, 0.88]} />
          </mesh>

          {/* Realistic staggered instanced laptop keycaps (1 draw call) */}
          <instancedMesh
            ref={keysRef}
            args={[undefined, undefined, KEY_LAYOUT.length]}
            material={isSelected ? materials.highlightCyan : materials.matteKeycap}
          >
            <boxGeometry args={[1, 0.013, 1]} />
          </instancedMesh>

          {/* Top-right machined power button ring */}
          <mesh position={[1.19, 0.015, -0.9]} material={materials.machinedBevel}>
            <cylinderGeometry args={[0.04, 0.04, 0.008, 16]} />
          </mesh>

          {/* Precision glass trackpad + chamfer border */}
          <mesh position={[0, 0.01, 0.56]} material={materials.machinedBevel}>
            <boxGeometry args={[1.1, 0.005, 0.74]} />
          </mesh>
          <mesh position={[0, 0.012, 0.56]} material={materials.trackpadGlass}>
            <boxGeometry args={[1.07, 0.006, 0.71]} />
          </mesh>
        </>
      )}
    </group>
  );
}
