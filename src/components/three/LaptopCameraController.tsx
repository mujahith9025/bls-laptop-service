"use client";

import { useEffect, useRef } from "react";
import { OrbitControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { CAMERA_PRESETS } from "@/data/laptop-components";
import type { CameraPresetId } from "@/types/business";

interface LaptopCameraControllerProps {
  presetId: CameraPresetId;
  zoomStep: number;
  isMobile: boolean;
  reducedMotion: boolean;
  allowOrbit: boolean;
  onOrbitStart: () => void;
  onSettled: () => void;
}

export function LaptopCameraController({
  presetId,
  zoomStep,
  isMobile,
  reducedMotion,
  allowOrbit,
  onOrbitStart,
  onSettled,
}: LaptopCameraControllerProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const invalidate = useThree((s) => s.invalidate);

  const desiredPos = useRef(new THREE.Vector3(2.85, 2.08, 4.35));
  const desiredTarget = useRef(new THREE.Vector3(0, 0.45, -0.15));
  const desiredFov = useRef(37);
  const needsSnap = useRef(true);
  const hasInitialized = useRef(false);
  const isTransitioning = useRef(false);

  useEffect(() => {
    const preset = CAMERA_PRESETS[presetId];
    const basePos = isMobile ? preset.mobilePosition : preset.position;
    const tgt = isMobile ? preset.mobileTarget : preset.target;
    const fov = isMobile ? preset.mobileFov : preset.fov;

    // Apply clamped controlled zoom offset along camera-to-target vector
    const targetVec = new THREE.Vector3(tgt[0], tgt[1], tgt[2]);
    const posVec = new THREE.Vector3(basePos[0], basePos[1], basePos[2]);
    const dir = posVec.clone().sub(targetVec);
    const baseLen = dir.length();
    const zoomedLen = THREE.MathUtils.clamp(
      baseLen - zoomStep * 0.42,
      preset.minDistance,
      preset.maxDistance,
    );
    dir.normalize().multiplyScalar(zoomedLen);
    posVec.copy(targetVec).add(dir);

    desiredPos.current.copy(posVec);
    desiredTarget.current.copy(targetVec);
    desiredFov.current = fov;

    needsSnap.current = reducedMotion || !hasInitialized.current;
    hasInitialized.current = true;
    isTransitioning.current = true;
    invalidate();
  }, [presetId, zoomStep, isMobile, reducedMotion, invalidate]);

  useFrame((state, delta) => {
    if (!isTransitioning.current) return;

    const cam = state.camera;
    if (needsSnap.current || reducedMotion) {
      cam.position.copy(desiredPos.current);
      if (cam instanceof THREE.PerspectiveCamera) {
        cam.fov = desiredFov.current;
        cam.updateProjectionMatrix();
      }
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      } else {
        cam.lookAt(desiredTarget.current);
      }
      needsSnap.current = false;
      isTransitioning.current = false;
      onSettled();
      return;
    }

    const dt = Math.min(delta, 0.05);
    const dampLambda = 7.8;
    cam.position.lerp(desiredPos.current, 1 - Math.exp(-dampLambda * dt));

    if (cam instanceof THREE.PerspectiveCamera) {
      cam.fov = THREE.MathUtils.damp(cam.fov, desiredFov.current, dampLambda, dt);
      cam.updateProjectionMatrix();
    }

    if (controlsRef.current) {
      controlsRef.current.target.lerp(
        desiredTarget.current,
        1 - Math.exp(-dampLambda * dt),
      );
      controlsRef.current.update();
    } else {
      cam.lookAt(desiredTarget.current);
    }

    const posDone = cam.position.distanceTo(desiredPos.current) < 0.025;
    const tgtDone =
      !controlsRef.current ||
      controlsRef.current.target.distanceTo(desiredTarget.current) < 0.025;

    if (posDone && tgtDone) {
      cam.position.copy(desiredPos.current);
      if (controlsRef.current) {
        controlsRef.current.target.copy(desiredTarget.current);
        controlsRef.current.update();
      }
      isTransitioning.current = false;
      onSettled();
    } else {
      invalidate();
    }
  });

  const activePreset = CAMERA_PRESETS[presetId];

  return (
    <OrbitControls
      ref={controlsRef}
      target={[0, 0.45, -0.15]}
      enabled={allowOrbit}
      enablePan={false}
      enableZoom={false}
      enableDamping={!reducedMotion}
      dampingFactor={0.08}
      minDistance={activePreset.minDistance}
      maxDistance={activePreset.maxDistance}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.14}
      onStart={() => {
        isTransitioning.current = false;
        onOrbitStart();
      }}
    />
  );
}
