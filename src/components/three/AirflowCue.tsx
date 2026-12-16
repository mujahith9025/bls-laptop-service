"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

interface AirflowCueProps {
  active: boolean;
  reducedMotion: boolean;
  isMobile: boolean;
}

const PARTICLE_COUNT = 30;

export function AirflowCue({ active, reducedMotion, isMobile }: AirflowCueProps) {
  const pointsRef = useRef<THREE.Points>(null);
  const accumRef = useRef(0);
  const phasesRef = useRef<Float32Array>(
    Float32Array.from({ length: PARTICLE_COUNT }, (_, i) => i / PARTICLE_COUNT),
  );
  const { invalidate } = useThree();

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      positions[i * 3] = -0.9;
      positions[i * 3 + 1] = 0.22;
      positions[i * 3 + 2] = -0.5;
    }
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  useEffect(() => {
    return () => {
      geometry.dispose();
    };
  }, [geometry]);

  useFrame((_, delta) => {
    if (!active || reducedMotion || isMobile || !pointsRef.current) return;
    accumRef.current += delta;
    if (accumRef.current < 0.045) return;
    const step = Math.min(accumRef.current, 0.09);
    accumRef.current = 0;
    const pos = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;
    const phases = phasesRef.current;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      phases[i] = (phases[i] + step * 0.45) % 1;
      const t = phases[i];
      const x = -0.95 + Math.sin(t * Math.PI * 2 + i) * 0.14;
      const y = 0.28 + Math.sin(t * Math.PI) * 0.06;
      const z = -0.5 - t * 0.65;
      pos.setXYZ(i, x, y, z);
    }
    pos.needsUpdate = true;
    invalidate();
  });

  if (!active || reducedMotion || isMobile) return null;

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#22B8F0"
        size={0.032}
        transparent
        opacity={0.72}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}
