export type DeviceCategoryId =
  | "laptop"
  | "desktop"
  | "custom-pc"
  | "mobile"
  | "tablet";

export type ServiceRouteSlug =
  | "laptop-repair"
  | "desktop-repair"
  | "custom-pc-builds"
  | "mobile-repair"
  | "tablet-repair";

export type AnatomyModuleId =
  | "display"
  | "keyboard"
  | "battery"
  | "cooling"
  | "motherboard"
  | "storage"
  | "ram"
  | "hinge";

export type CameraPresetId =
  | "full-chassis"
  | "thermal-fan"
  | "logic-board"
  | "display-hinge"
  | "exploded-overview";

export interface ContactChannel {
  id: "primary" | "secondary";
  label: string;
  displayNumber: string;
  e164: string;
  telHref: string;
  whatsappDigits: string;
  whatsappHref: string;
  supportsVoice: boolean;
  supportsWhatsAppBusiness: boolean;
  isPrimary: boolean;
}

export interface OperatingHourEntry {
  days: string;
  hours: string;
}

export interface ReviewSnapshot {
  rating: number;
  reviewCount: number;
  snapshotDate: string;
  sourceLabel: string;
  attributionNote: string;
}

export interface ServiceCategorySpec {
  id: DeviceCategoryId;
  routeSlug: ServiceRouteSlug;
  routeHref: string;
  title: string;
  shortLabel: string;
  summary: string;
  brandsNote: string;
  capabilities: readonly string[];
  triageSymptoms: readonly string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ServiceDetailSpec {
  id: DeviceCategoryId;
  slug: ServiceRouteSlug;
  seoTitle: string;
  seoDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  diagramTitle: string;
  diagramSubtitle: string;
  focusHeading: string;
  focusPoints: readonly { label: string; detail: string }[];
  whenToEnquireHeading: string;
  enquiryPreparation: readonly string[];
  explore3dPrompt?: string;
}

export interface AnatomyModuleSpec {
  id: AnatomyModuleId;
  code: string;
  name: string;
  shortLabel: string;
  cameraPreset: CameraPresetId;
  functionSummary: string;
  commonSymptoms: readonly string[];
  confirmedService: string;
  serviceCategory: DeviceCategoryId;
}

export interface ProcessStepSpec {
  stepNumber: string;
  title: string;
  description: string;
  editableOwnerNote?: string;
}

export interface BusinessConfig {
  identity: {
    name: string;
    mapsListedTitle: string;
    badgeSubtitle: string;
    category: string;
    tagline: string;
  };
  contacts: {
    primary: ContactChannel;
    secondary: ContactChannel;
  };
  location: {
    addressLine1: string;
    addressLine2: string;
    cityStatePostal: string;
    fullAddress: string;
    plusCode: string;
    coordinates: {
      lat: number;
      lng: number;
    };
    googleMapsUrl: string;
    surroundingAreas: readonly string[];
  };
  operatingHours: readonly OperatingHourEntry[];
  reviewSnapshot: ReviewSnapshot;
  serviceCategories: readonly ServiceCategorySpec[];
  anatomyModules: readonly AnatomyModuleSpec[];
  standardProcess: {
    sectionTitle: string;
    editablePolicyDisclaimer: string;
    steps: readonly ProcessStepSpec[];
    standardTerms: readonly string[];
  };
}
