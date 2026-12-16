"use client";

import { useCallback, useState } from "react";
import { getAnatomyModule, STORY_SCENES } from "@/data/laptop-components";
import type { AnatomyModuleId, CameraPresetId } from "@/types/business";
import type { LaptopInteractionState } from "@/types/laptop";

const INITIAL_STATE: LaptopInteractionState = {
  phase: "assembled",
  controlOwner: "scroll",
  activeSceneIndex: 0,
  selectedModule: null,
  cameraPreset: "full-chassis",
  explodedAmount: 0,
  lidAngle: 1.7,
  zoomStep: 0,
};

export function useLaptopInteraction() {
  const [state, setState] = useState<LaptopInteractionState>(INITIAL_STATE);

  const syncScrollScene = useCallback((sceneIndex: number) => {
    const scene = STORY_SCENES[sceneIndex] ?? STORY_SCENES[0];
    setState((prev) => {
      // Always track current visible story index, but do NOT override 3D transforms
      // if the user is actively inspecting a component or orbiting manually.
      if (prev.controlOwner !== "scroll") {
        if (prev.activeSceneIndex === scene.index) return prev;
        return { ...prev, activeSceneIndex: scene.index };
      }

      const nextPhase =
        scene.explodeTarget > 0.15
          ? scene.emphasisModule
            ? "inspection"
            : "exploded"
          : "assembled";

      return {
        ...prev,
        activeSceneIndex: scene.index,
        phase: nextPhase,
        cameraPreset: scene.cameraPreset,
        explodedAmount: scene.explodeTarget,
        lidAngle: scene.lidAngle,
        selectedModule: scene.emphasisModule,
        zoomStep: 0,
      };
    });
  }, []);

  const selectComponent = useCallback((id: AnatomyModuleId) => {
    const mod = getAnatomyModule(id);
    setState((prev) => ({
      ...prev,
      controlOwner: "inspection",
      phase: "componentSelected",
      selectedModule: id,
      explodedAmount: 0.88,
      lidAngle: 1.94,
      cameraPreset: mod ? mod.cameraPreset : prev.cameraPreset,
      zoomStep: 0,
    }));
  }, []);

  const exitInspection = useCallback(() => {
    setState((prev) => {
      const scene = STORY_SCENES[prev.activeSceneIndex] ?? STORY_SCENES[0];
      return {
        ...prev,
        controlOwner: "scroll",
        phase: scene.explodeTarget > 0.15 ? "exploded" : "assembled",
        selectedModule: scene.emphasisModule,
        cameraPreset: scene.cameraPreset,
        explodedAmount: scene.explodeTarget,
        lidAngle: scene.lidAngle,
        zoomStep: 0,
      };
    });
  }, []);

  const selectCameraPreset = useCallback((preset: CameraPresetId) => {
    setState((prev) => {
      const nextExplode =
        preset === "exploded-overview"
          ? 1
          : preset === "thermal-fan" || preset === "logic-board"
            ? Math.max(prev.explodedAmount, 0.5)
            : preset === "full-chassis" && prev.selectedModule === null
              ? 0
              : prev.explodedAmount;

      return {
        ...prev,
        controlOwner: "manual",
        phase: "cameraTransitioning",
        cameraPreset: preset,
        explodedAmount: nextExplode,
        lidAngle: nextExplode > 0.15 ? 1.94 : Math.max(prev.lidAngle, 1.72),
      };
    });
  }, []);

  const markCameraSettled = useCallback(() => {
    setState((prev) => {
      if (prev.phase !== "cameraTransitioning") return prev;
      return {
        ...prev,
        phase: prev.selectedModule
          ? "componentSelected"
          : prev.explodedAmount > 0.15
            ? "exploded"
            : "assembled",
      };
    });
  }, []);

  const toggleExplode = useCallback(() => {
    setState((prev) => {
      const currentlyExploded = prev.explodedAmount > 0.2;
      if (currentlyExploded) {
        return {
          ...prev,
          controlOwner: "manual",
          phase: "assembled",
          selectedModule: null,
          explodedAmount: 0,
          lidAngle: 1.72,
          cameraPreset: "full-chassis",
        };
      }
      return {
        ...prev,
        controlOwner: "manual",
        phase: "exploded",
        explodedAmount: 1,
        lidAngle: 1.94,
        cameraPreset: "exploded-overview",
      };
    });
  }, []);

  const toggleLid = useCallback(() => {
    setState((prev) => {
      const isClosed = prev.lidAngle < 0.2;
      if (isClosed) {
        return {
          ...prev,
          controlOwner: "manual",
          phase: "assembled",
          lidAngle: 1.72,
        };
      }
      return {
        ...prev,
        controlOwner: "manual",
        phase: "assembled",
        selectedModule: null,
        explodedAmount: 0,
        lidAngle: 0,
        cameraPreset: "full-chassis",
      };
    });
  }, []);

  const stepZoom = useCallback((delta: number) => {
    setState((prev) => ({
      ...prev,
      controlOwner: "manual",
      zoomStep: Math.max(-2, Math.min(2, prev.zoomStep + delta)),
    }));
  }, []);

  const onOrbitStart = useCallback(() => {
    setState((prev) => {
      if (prev.controlOwner === "manual" || prev.controlOwner === "inspection") {
        return prev;
      }
      return {
        ...prev,
        controlOwner: "manual",
        phase: "inspection",
      };
    });
  }, []);

  const resetAll = useCallback(() => {
    setState({
      ...INITIAL_STATE,
      phase: "resetting",
    });
    // Settle cleanly to assembled state immediately on next microtask
    queueMicrotask(() => {
      setState((prev) =>
        prev.phase === "resetting" ? { ...prev, phase: "assembled" } : prev,
      );
    });
  }, []);

  return {
    state,
    syncScrollScene,
    selectComponent,
    exitInspection,
    selectCameraPreset,
    markCameraSettled,
    toggleExplode,
    toggleLid,
    stepZoom,
    onOrbitStart,
    resetAll,
  };
}
