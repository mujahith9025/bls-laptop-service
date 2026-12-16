"use client";

import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { LaptopCameraController } from "@/components/three/LaptopCameraController";
import { LaptopFallback } from "@/components/three/LaptopFallback";
import { LaptopLighting } from "@/components/three/LaptopLighting";
import { LaptopModel } from "@/components/three/LaptopModel";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useWebGLSupport } from "@/hooks/useWebGLSupport";
import type { AnatomyModuleId, CameraPresetId } from "@/types/business";
import { cn } from "@/lib/utils";

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

interface LaptopSceneProps {
  selectedModule: AnatomyModuleId | null;
  cameraPreset: CameraPresetId;
  activeSceneIndex: number;
  explodedAmount: number;
  lidAngle: number;
  zoomStep: number;
  allowOrbit: boolean;
  onSelectModule: (id: AnatomyModuleId) => void;
  onOrbitStart: () => void;
  onCameraSettled: () => void;
  className?: string;
}

export function LaptopScene({
  selectedModule,
  cameraPreset,
  activeSceneIndex,
  explodedAmount,
  lidAngle,
  zoomStep,
  allowOrbit,
  onSelectModule,
  onOrbitStart,
  onCameraSettled,
  className,
}: LaptopSceneProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const [contextLost, setContextLost] = useState(false);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();
  const webgl = useWebGLSupport();

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]) {
          setIsVisible(entries[0].isIntersecting);
        }
      },
      { rootMargin: "140px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (webgl.checked && (!webgl.supported || contextLost)) {
    return (
      <LaptopFallback
        selectedModule={selectedModule}
        onSelectModule={onSelectModule}
        reason={contextLost ? "error" : "no-webgl"}
      />
    );
  }

  return (
    <div
      ref={wrapperRef}
      onPointerMove={(e) => {
        if (isMobile || reducedMotion || activeSceneIndex !== 0) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
        const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
        setParallax({ x: nx, y: ny });
      }}
      onPointerLeave={() => setParallax({ x: 0, y: 0 })}
      className={cn(
        "relative h-[220px] w-full overflow-hidden rounded-2xl border border-border-dark/90 bg-obsidian sm:h-[320px] lg:h-[calc(100svh-255px)] lg:max-h-[520px] lg:min-h-[390px]",
        isMobile ? "touch-pan-y" : "touch-auto",
        className,
      )}
      data-testid="laptop-scene-stage"
    >
      <CanvasErrorBoundary
        fallback={
          <LaptopFallback
            selectedModule={selectedModule}
            onSelectModule={onSelectModule}
            reason="error"
          />
        }
      >
        <Suspense
          fallback={
            <LaptopFallback
              selectedModule={selectedModule}
              reason="loading"
            />
          }
        >
          <Canvas
            frameloop={isVisible ? "demand" : "never"}
            dpr={isMobile ? [1, 1.35] : [1, 1.75]}
            camera={{ position: [2.85, 2.08, 4.35], fov: 37, near: 0.1, far: 40 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              alpha: true,
              preserveDrawingBuffer: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.05,
            }}
            onCreated={({ gl }) => {
              const canvas = gl.domElement;
              canvas.addEventListener("webglcontextlost", (ev) => {
                ev.preventDefault();
                setContextLost(true);
              });
            }}
          >
            <LaptopLighting isMobile={isMobile} storySceneIndex={activeSceneIndex} />
            <LaptopCameraController
              presetId={cameraPreset}
              zoomStep={zoomStep}
              isMobile={isMobile}
              reducedMotion={reducedMotion}
              allowOrbit={allowOrbit && !isMobile}
              onOrbitStart={onOrbitStart}
              onSettled={onCameraSettled}
            />
            <LaptopModel
              selectedModule={selectedModule}
              activeSceneIndex={activeSceneIndex}
              explodedAmount={explodedAmount}
              lidAngle={lidAngle}
              pointerParallax={parallax}
              reducedMotion={reducedMotion}
              isMobile={isMobile}
              onSelectModule={onSelectModule}
            />
          </Canvas>
        </Suspense>
      </CanvasErrorBoundary>
    </div>
  );
}
