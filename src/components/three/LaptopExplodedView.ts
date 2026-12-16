import type { AnatomyModuleId } from "@/types/business";

export interface LaptopLayerTransforms {
  lidY: number;
  lidAngle: number;
  keyboardY: number;
  coolingY: number;
  ramY: number;
  storageY: number;
  motherboardY: number;
  batteryY: number;
  hingeY: number;
  displayLayerSeparation: number;
}

/**
 * Deterministic, stateless transform resolver for reversible exploded-view animations.
 * Computing directly from normalized explode [0..1] and selectedModule guarantees
 * zero cumulative transform drift across repeated explode/reassemble transitions.
 */
export function computeLaptopLayerTargets(
  explodeAmount: number,
  lidAngle: number,
  selectedModule: AnatomyModuleId | null,
): LaptopLayerTransforms {
  const e = Math.max(0, Math.min(1, explodeAmount));

  return {
    lidY: 0.078 + e * 0.62 + (selectedModule === "display" ? 0.22 : 0),
    lidAngle: Math.max(0, Math.min(2.05, lidAngle)),
    keyboardY: e * 0.86 + (selectedModule === "keyboard" ? 0.16 : 0),
    coolingY: e * 0.42 + (selectedModule === "cooling" ? 0.18 : 0),
    ramY: e * 0.46 + (selectedModule === "ram" ? 0.16 : 0),
    storageY: e * 0.46 + (selectedModule === "storage" ? 0.16 : 0),
    motherboardY: e * 0.18 + (selectedModule === "motherboard" ? 0.16 : 0),
    batteryY: e * 0.22 + (selectedModule === "battery" ? 0.18 : 0),
    hingeY: e * 0.1 + (selectedModule === "hinge" ? 0.12 : 0),
    displayLayerSeparation: selectedModule === "display" ? 0.08 : e * 0.02,
  };
}
