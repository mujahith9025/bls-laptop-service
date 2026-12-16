import { BUSINESS } from "@/data/business";
import type { AnatomyModuleId } from "@/types/business";

export const ANATOMY_MODULES = BUSINESS.anatomyModules;

export function getAnatomyModule(id: AnatomyModuleId | null) {
  if (!id) return null;
  return ANATOMY_MODULES.find((mod) => mod.id === id) ?? null;
}
