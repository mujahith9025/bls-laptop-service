"use client";

import { ContactShadows, Environment, Lightformer } from "@react-three/drei";

interface LaptopLightingProps {
  isMobile: boolean;
  storySceneIndex?: number;
}

export function LaptopLighting({
  isMobile,
  storySceneIndex = 0,
}: LaptopLightingProps) {
  const isFinalReveal = storySceneIndex === 5;
  const isThermalFocus = storySceneIndex === 2;

  return (
    <>
      <ambientLight intensity={isFinalReveal ? 0.42 : 0.34} color="#C8D8F0" />

      {/* Soft studio key light */}
      <directionalLight
        position={[4, 6, 5]}
        intensity={isFinalReveal ? 1.95 : 1.7}
        color="#F4F6FA"
      />

      {/* Royal Cobalt left rim light */}
      <pointLight
        position={[-4.5, 2.2, -2.5]}
        intensity={isThermalFocus ? 16 : 13}
        distance={14}
        color="#0D4A8F"
      />

      {/* Electric Cyan right diagnostic accent */}
      <pointLight
        position={[4.2, 2.4, 1.8]}
        intensity={isFinalReveal ? 11 : 9}
        distance={12}
        color="#22B8F0"
      />

      {/* Restrained Precision Gold warm hardware bounce */}
      <pointLight
        position={[0.4, 1.8, -3.4]}
        intensity={4.2}
        distance={9}
        color="#F2C924"
      />

      {/* Procedural Studio Lightformers — zero external HDRI file needed */}
      <Environment resolution={isMobile ? 64 : 128} frames={1}>
        <Lightformer
          form="rect"
          intensity={2.2}
          color="#EAF2FF"
          position={[0, 5, 1]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[8, 3, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.7}
          color="#0D4A8F"
          position={[-5, 2, -2]}
          rotation={[0, Math.PI / 2, 0]}
          scale={[6, 2.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={1.4}
          color="#22B8F0"
          position={[5, 1.5, 2]}
          rotation={[0, -Math.PI / 2, 0]}
          scale={[5, 2, 1]}
        />
        <Lightformer
          form="ring"
          intensity={0.65}
          color="#F2C924"
          position={[0, 3, -5]}
          scale={[3, 3, 1]}
        />
      </Environment>

      {/* Restrained dark anodized bench disc + baked ContactShadows */}
      <mesh position={[0, -0.145, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 2.9, 64]} />
        <meshBasicMaterial color="#0D4A8F" transparent opacity={0.1} />
      </mesh>

      {isMobile ? (
        <mesh position={[0, -0.142, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[2.1, 40]} />
          <meshBasicMaterial color="#020408" transparent opacity={0.48} />
        </mesh>
      ) : (
        <ContactShadows
          position={[0, -0.14, 0]}
          opacity={0.55}
          scale={7.2}
          resolution={256}
          blur={2.1}
          far={2.6}
          frames={1}
          color="#020408"
        />
      )}
    </>
  );
}
