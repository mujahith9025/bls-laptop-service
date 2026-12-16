"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AirflowCue } from "@/components/three/AirflowCue";
import { computeLaptopLayerTargets } from "@/components/three/LaptopExplodedView";
import { createLaptopMaterials } from "@/components/three/LaptopMaterials";
import { BaseChassis } from "@/components/three/models/BaseChassis";
import { BatteryPack } from "@/components/three/models/BatteryPack";
import { CoolingAssembly } from "@/components/three/models/CoolingAssembly";
import { DisplayAssembly } from "@/components/three/models/DisplayAssembly";
import { HingeAssembly } from "@/components/three/models/HingeAssembly";
import { KeyboardDeck } from "@/components/three/models/KeyboardDeck";
import { Motherboard } from "@/components/three/models/Motherboard";
import { RamStorage } from "@/components/three/models/RamStorage";
import type { AnatomyModuleId } from "@/types/business";

interface LaptopModelProps {
  selectedModule: AnatomyModuleId | null;
  activeSceneIndex: number;
  explodedAmount: number;
  lidAngle: number;
  pointerParallax: { x: number; y: number };
  reducedMotion: boolean;
  isMobile: boolean;
  onSelectModule: (id: AnatomyModuleId) => void;
}

export function LaptopModel({
  selectedModule,
  activeSceneIndex,
  explodedAmount,
  lidAngle,
  pointerParallax,
  reducedMotion,
  isMobile,
  onSelectModule,
}: LaptopModelProps) {
  const { invalidate } = useThree();
  const materials = useMemo(() => createLaptopMaterials(), []);

  useEffect(() => {
    return () => {
      materials.dispose();
    };
  }, [materials]);

  const rootRef = useRef<THREE.Group>(null);
  const lidPivotRef = useRef<THREE.Group>(null);
  const keyboardRef = useRef<THREE.Group>(null);
  const coolingRef = useRef<THREE.Group>(null);
  const ramRef = useRef<THREE.Group>(null);
  const motherboardRef = useRef<THREE.Group>(null);
  const batteryRef = useRef<THREE.Group>(null);
  const hingeRef = useRef<THREE.Group>(null);

  const cur = useRef({
    lid: lidAngle,
    explode: explodedAmount,
    rotX: 0,
    rotY: 0,
    lidY: 0.078,
    keyboardY: 0,
    coolingY: 0,
    ramY: 0,
    storageY: 0,
    motherboardY: 0,
    batteryY: 0,
    hingeY: 0,
  });

  useEffect(() => {
    invalidate();
  }, [
    selectedModule,
    activeSceneIndex,
    explodedAmount,
    lidAngle,
    pointerParallax.x,
    pointerParallax.y,
    invalidate,
  ]);

  const targets = computeLaptopLayerTargets(explodedAmount, lidAngle, selectedModule);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const targetRotY = isMobile || reducedMotion ? 0 : pointerParallax.x * 0.08;
    const targetRotX = isMobile || reducedMotion ? 0 : pointerParallax.y * 0.04;

    if (reducedMotion) {
      cur.current.lid = targets.lidAngle;
      cur.current.explode = explodedAmount;
      cur.current.rotX = 0;
      cur.current.rotY = 0;
      cur.current.lidY = targets.lidY;
      cur.current.keyboardY = targets.keyboardY;
      cur.current.coolingY = targets.coolingY;
      cur.current.ramY = targets.ramY;
      cur.current.storageY = targets.storageY;
      cur.current.motherboardY = targets.motherboardY;
      cur.current.batteryY = targets.batteryY;
      cur.current.hingeY = targets.hingeY;
    } else {
      const k = 9.2;
      cur.current.lid = THREE.MathUtils.damp(cur.current.lid, targets.lidAngle, k, dt);
      cur.current.explode = THREE.MathUtils.damp(cur.current.explode, explodedAmount, k, dt);
      cur.current.rotY = THREE.MathUtils.damp(cur.current.rotY, targetRotY, 6, dt);
      cur.current.rotX = THREE.MathUtils.damp(cur.current.rotX, targetRotX, 6, dt);
      cur.current.lidY = THREE.MathUtils.damp(cur.current.lidY, targets.lidY, k, dt);
      cur.current.keyboardY = THREE.MathUtils.damp(cur.current.keyboardY, targets.keyboardY, k, dt);
      cur.current.coolingY = THREE.MathUtils.damp(cur.current.coolingY, targets.coolingY, k, dt);
      cur.current.ramY = THREE.MathUtils.damp(cur.current.ramY, targets.ramY, k, dt);
      cur.current.storageY = THREE.MathUtils.damp(cur.current.storageY, targets.storageY, k, dt);
      cur.current.motherboardY = THREE.MathUtils.damp(cur.current.motherboardY, targets.motherboardY, k, dt);
      cur.current.batteryY = THREE.MathUtils.damp(cur.current.batteryY, targets.batteryY, k, dt);
      cur.current.hingeY = THREE.MathUtils.damp(cur.current.hingeY, targets.hingeY, k, dt);
    }

    const stillConverging =
      Math.abs(cur.current.lid - targets.lidAngle) > 0.003 ||
      Math.abs(cur.current.explode - explodedAmount) > 0.003 ||
      Math.abs(cur.current.keyboardY - targets.keyboardY) > 0.003 ||
      Math.abs(cur.current.lidY - targets.lidY) > 0.003 ||
      Math.abs(cur.current.rotY - targetRotY) > 0.003 ||
      Math.abs(cur.current.rotX - targetRotX) > 0.003;

    if (!stillConverging) {
      cur.current.lid = targets.lidAngle;
      cur.current.explode = explodedAmount;
      cur.current.lidY = targets.lidY;
      cur.current.keyboardY = targets.keyboardY;
      cur.current.coolingY = targets.coolingY;
      cur.current.ramY = targets.ramY;
      cur.current.storageY = targets.storageY;
      cur.current.motherboardY = targets.motherboardY;
      cur.current.batteryY = targets.batteryY;
      cur.current.hingeY = targets.hingeY;
    }

    if (rootRef.current) {
      rootRef.current.rotation.y = cur.current.rotY;
      rootRef.current.rotation.x = cur.current.rotX;
    }

    if (lidPivotRef.current) {
      lidPivotRef.current.rotation.x = -cur.current.lid;
      lidPivotRef.current.position.y = cur.current.lidY;
    }
    if (keyboardRef.current) keyboardRef.current.position.y = cur.current.keyboardY;
    if (coolingRef.current) coolingRef.current.position.y = cur.current.coolingY;
    if (ramRef.current) ramRef.current.position.y = cur.current.ramY;
    if (motherboardRef.current) motherboardRef.current.position.y = cur.current.motherboardY;
    if (batteryRef.current) batteryRef.current.position.y = cur.current.batteryY;
    if (hingeRef.current) hingeRef.current.position.y = cur.current.hingeY;

    if (!reducedMotion && stillConverging) {
      invalidate();
    }
  });

  const isThermalActive = selectedModule === "cooling" || activeSceneIndex === 2;
  const isInspectingInternal =
    explodedAmount > 0.25 ||
    selectedModule === "motherboard" ||
    selectedModule === "cooling" ||
    selectedModule === "battery" ||
    selectedModule === "ram" ||
    selectedModule === "storage";

  const isDimmed = selectedModule !== null;

  return (
    <group ref={rootRef} name="laptopRoot">
      {/* 1. Base Chassis */}
      <BaseChassis
        materials={materials}
        isDimmed={isDimmed && selectedModule !== "hinge"}
        isSimplifiedMobile={isMobile}
      />

      {/* 2. Motherboard */}
      <group ref={motherboardRef}>
        <Motherboard
          materials={materials}
          isSelected={selectedModule === "motherboard"}
          isDimmed={isDimmed && selectedModule !== "motherboard"}
          isSimplifiedMobile={isMobile}
          onSelect={() => onSelectModule("motherboard")}
        />
      </group>

      {/* 3. Cooling System + Thermal Airflow Cue */}
      <group ref={coolingRef}>
        <CoolingAssembly
          materials={materials}
          isSelected={selectedModule === "cooling"}
          spinActive={isThermalActive}
          reducedMotion={reducedMotion}
          onSelect={() => onSelectModule("cooling")}
        />
        <AirflowCue
          active={isThermalActive}
          reducedMotion={reducedMotion}
          isMobile={isMobile}
        />
      </group>

      {/* 4. Battery Pack */}
      <group ref={batteryRef}>
        <BatteryPack
          materials={materials}
          isSelected={selectedModule === "battery"}
          onSelect={() => onSelectModule("battery")}
        />
      </group>

      {/* 5. RAM & NVMe Storage (split lift refs for independent selection elevation) */}
      <group ref={ramRef}>
        <RamStorage
          materials={materials}
          selectedRam={selectedModule === "ram"}
          selectedStorage={selectedModule === "storage"}
          ramOffsetY={0}
          storageOffsetY={selectedModule === "storage" ? 0.14 : 0}
          onSelectRam={() => onSelectModule("ram")}
          onSelectStorage={() => onSelectModule("storage")}
        />
      </group>

      {/* 6. Keyboard & Trackpad Deck */}
      <group ref={keyboardRef}>
        <KeyboardDeck
          materials={materials}
          isSelected={selectedModule === "keyboard"}
          isTranslucent={isInspectingInternal && selectedModule !== "keyboard"}
          isSimplifiedMobile={isMobile}
          onSelect={() => onSelectModule("keyboard")}
        />
      </group>

      {/* 7. Twin Hinges */}
      <group ref={hingeRef}>
        <HingeAssembly
          materials={materials}
          isSelected={selectedModule === "hinge"}
          onSelect={() => onSelectModule("hinge")}
        />
      </group>

      {/* 8. Pivoting Display Lid */}
      <group ref={lidPivotRef} position={[0, 0.078, -1.04]}>
        <DisplayAssembly
          materials={materials}
          isSelected={selectedModule === "display"}
          layerSeparation={targets.displayLayerSeparation}
          isSimplifiedMobile={isMobile}
          onSelect={() => onSelectModule("display")}
        />
      </group>
    </group>
  );
}
