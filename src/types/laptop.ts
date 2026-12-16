import type { AnatomyModuleId, CameraPresetId } from "./business";

export type InteractionPhase =
  | "assembled"
  | "exploded"
  | "componentSelected"
  | "cameraTransitioning"
  | "overview"
  | "inspection"
  | "resetting";

export type ControlOwner = "scroll" | "inspection" | "manual";

export type StorySceneId =
  | "precision-reveal"
  | "built-from-precision"
  | "cooling-system"
  | "logic-board"
  | "components-matter"
  | "complete-machine";

export interface StorySceneSpec {
  id: StorySceneId;
  index: number;
  code: string;
  anchor: string;
  headline: string;
  copy: string;
  cameraPreset: CameraPresetId;
  explodeTarget: number;
  lidAngle: number;
  emphasisModule: AnatomyModuleId | null;
}

export interface CameraPresetConfig {
  id: CameraPresetId;
  label: string;
  position: [number, number, number];
  mobilePosition: [number, number, number];
  target: [number, number, number];
  mobileTarget: [number, number, number];
  fov: number;
  mobileFov: number;
  minDistance: number;
  maxDistance: number;
}

export interface LaptopInteractionState {
  phase: InteractionPhase;
  controlOwner: ControlOwner;
  activeSceneIndex: number;
  selectedModule: AnatomyModuleId | null;
  cameraPreset: CameraPresetId;
  explodedAmount: number;
  lidAngle: number;
  zoomStep: number;
}
