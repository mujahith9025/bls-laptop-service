import { BUSINESS } from "@/data/business";
import type { ServiceDetailSpec, ServiceRouteSlug } from "@/types/business";

export const SERVICE_DETAILS: readonly ServiceDetailSpec[] = [
  {
    id: "laptop",
    slug: "laptop-repair",
    seoTitle: "Laptop Repair in Old Pallavaram, Chennai | BLS Laptop Service",
    seoDescription:
      "All-brand laptop repair at Old Pallavaram: chip-level motherboard work, screens, keyboards, batteries, thermal repaste, SSD/RAM upgrades, hinges, liquid damage & data recovery.",
    eyebrow: "SERVICE 01 · ALL LAPTOP BRANDS",
    headline: "Chip-level precision and modular hardware care for laptops.",
    intro:
      "From dead logic boards and overheating thermal assemblies to cracked panels, worn batteries, broken hinges, and storage recovery, every confirmed laptop capability is handled across all brands at our Old Pallavaram workshop.",
    diagramTitle: "Illustrative Laptop Internal Subsystem Map",
    diagramSubtitle:
      "Motherboard logic, radial cooling, battery bus, SO-DIMM memory, M.2 NVMe storage, and hinge mechanics.",
    focusHeading: "Key Inspection & Service Areas",
    focusPoints: [
      {
        label: "Logic Board & Power Rails",
        detail: "Component-level fault diagnosis for no-power systems, shorted rails, and liquid-affected boards.",
      },
      {
        label: "Thermal Architecture",
        detail: "Fan maintenance, fin-stack dust extraction, and fresh thermal compound replacement.",
      },
      {
        label: "Display, Input & Chassis",
        detail: "Panel replacement, key matrix servicing, trackpad diagnostics, and hinge/chassis alignment.",
      },
      {
        label: "Memory, Storage & Data",
        detail: "RAM capacity expansions, SSD upgrades, and data recovery consultations for accessible storage media.",
      },
    ],
    whenToEnquireHeading: "Helpful Details to Share Before Visiting",
    enquiryPreparation: [
      "Laptop brand and model label (usually printed on the bottom cover)",
      "Primary symptom such as no display, overheating, liquid exposure, or hinge stress",
      "Whether important unbacked data resides on the internal SSD/HDD",
    ],
    explore3dPrompt: "Explore all 8 laptop subsystems in the Hardware Bench",
  },
  {
    id: "desktop",
    slug: "desktop-repair",
    seoTitle: "Desktop Computer Repair & Upgrades in Old Pallavaram | BLS Laptop Service",
    seoDescription:
      "Desktop diagnostics, motherboard & PSU component repair, GPU/RAM/SSD upgrades, thermal cleaning and display troubleshooting in Old Pallavaram, Chennai.",
    eyebrow: "SERVICE 02 · ALL DESKTOP SYSTEMS",
    headline: "Full-system diagnostics, upgrades and thermal maintenance for desktops.",
    intro:
      "Whether your workstation refuses to POST, suffers sudden power cut-offs, runs hot under load, or needs storage, memory, or graphics headroom, BLS diagnoses branded and custom-assembled desktop towers clearly before work begins.",
    diagramTitle: "Illustrative Desktop Tower & Airflow Schematic",
    diagramSubtitle:
      "ATX motherboard zones, PCIe GPU slot, PSU power harness, front-to-rear cooling flow, and storage bays.",
    focusHeading: "Desktop Repair & Upgrade Focus",
    focusPoints: [
      {
        label: "Power & No-POST Diagnostics",
        detail: "Isolating PSU rail drops, motherboard faults, memory seating issues, and display signal loss.",
      },
      {
        label: "Component & Thermal Maintenance",
        detail: "Motherboard component repair, fan checks, dust clearing, and CPU cooler repasting.",
      },
      {
        label: "Hardware Upgrades",
        detail: "Matching SSD capacity, DDR memory kits, and discrete GPU compatibility to your chassis and power supply.",
      },
      {
        label: "Workshop Approval First",
        detail: "Diagnostic options are communicated directly after physical check-in before proceeding with parts or repairs.",
      },
    ],
    whenToEnquireHeading: "Helpful Details for Desktop Enquiries",
    enquiryPreparation: [
      "Desktop brand or assembled configuration summary (if known)",
      "Behavior at startup (fans spinning, beep pattern, display output status)",
      "Upgrade target if adding SSD storage, memory, or graphics hardware",
    ],
  },
  {
    id: "custom-pc",
    slug: "custom-pc-builds",
    seoTitle: "Custom PC Builds in Old Pallavaram, Chennai | BLS Laptop Service",
    seoDescription:
      "Custom desktop PC configurations tailored to your workload, performance goals and budget requirements at BLS Laptop Service, Old Pallavaram.",
    eyebrow: "SERVICE 03 · TAILORED WORKSTATIONS & RIGS",
    headline: "Custom desktop PCs configured around your real workload and budget.",
    intro:
      "Instead of forcing a generic pre-packaged list with inflated pricing claims, BLS plans custom PC builds around what you run every day—balancing processor, cooling, memory, storage, power delivery, and airflow to match your exact requirements.",
    diagramTitle: "Workload-Driven Custom PC Architecture",
    diagramSubtitle:
      "Matched CPU/GPU balance, structured cable routing, airflow pathing, and upgradeable PSU/storage foundation.",
    focusHeading: "Workloads We Configure Around",
    focusPoints: [
      {
        label: "Gaming & High-Refresh Displays",
        detail: "Frame-rate focused graphics, thermally balanced cases, and fast NVMe storage.",
      },
      {
        label: "Editing, Design & 3D Rendering",
        detail: "Multi-core compute, higher memory bandwidth, and scratch-disk storage planning.",
      },
      {
        label: "Software Engineering & Office",
        detail: "Quiet, reliable workstations tuned for multitasking, virtualization, and multi-monitor output.",
      },
      {
        label: "Budget-Aligned Consultation",
        detail: "Every component recommendation is shared directly with you on WhatsApp or in person prior to build confirmation.",
      },
    ],
    whenToEnquireHeading: "How to Start a Custom PC Enquiry",
    enquiryPreparation: [
      "Primary applications or games you run most often",
      "Approximate comfortable budget range you want to target",
      "Whether you need monitor, keyboard, or peripheral guidance alongside the tower",
    ],
  },
  {
    id: "mobile",
    slug: "mobile-repair",
    seoTitle: "All-Brand Mobile Repair in Old Pallavaram, Chennai | BLS Laptop Service",
    seoDescription:
      "All-brand smartphone diagnostics, display, battery, charging and general mobile repair solutions at BLS Laptop Service, Old Pallavaram.",
    eyebrow: "SERVICE 04 · ALL SMARTPHONE BRANDS",
    headline: "Dependable all-brand mobile service right in Pallava Garden.",
    intro:
      "Alongside laptops and desktops, BLS Laptop Service handles everyday smartphones across all brands—addressing display or touch faults, battery and charging problems, and general hardware or software troubleshooting.",
    diagramTitle: "Illustrative Smartphone Internal Stack",
    diagramSubtitle:
      "OLED/LCD display assembly, battery pack, main logic PCB, charging port daughterboard, and rear housing.",
    focusHeading: "Smartphone Service Coverage",
    focusPoints: [
      {
        label: "Display & Touch Diagnostics",
        detail: "Evaluation and servicing guidance for cracked glass, blank panels, or unresponsive touch areas.",
      },
      {
        label: "Battery & Charging Faults",
        detail: "Troubleshooting rapid drain, loose charging ports, and power-delivery interruptions.",
      },
      {
        label: "General Troubleshooting",
        detail: "Hardware inspection and general software stability support across all major phone brands.",
      },
      {
        label: "Direct Local Communication",
        detail: "Message or call Plot No. 78 ahead with your phone brand and symptom to confirm check-in options.",
      },
    ],
    whenToEnquireHeading: "Helpful Details for Mobile Enquiries",
    enquiryPreparation: [
      "Smartphone brand and exact model name",
      "Visible issue (screen damage, charging fault, battery drain, or software issue)",
      "Whether the phone still powers on and responds to charging",
    ],
  },
  {
    id: "tablet",
    slug: "tablet-repair",
    seoTitle: "All-Brand Tablet Repair in Old Pallavaram, Chennai | BLS Laptop Service",
    seoDescription:
      "All-brand tablet repair, screen/touch diagnostics, charging/battery troubleshooting and general tablet servicing at BLS Laptop Service, Old Pallavaram.",
    eyebrow: "SERVICE 05 · ALL TABLET BRANDS",
    headline: "Practical all-brand repair and troubleshooting for tablets.",
    intro:
      "From study and family tablets to compact work slates, BLS provides all-brand tablet repair and general service solutions at our Old Pallavaram workshop—with straightforward evaluation before any repair moves forward.",
    diagramTitle: "Illustrative Tablet Hardware Architecture",
    diagramSubtitle:
      "Wide touch-digitizer display, thin dual-cell battery frame, compact logic strip, and charging connector.",
    focusHeading: "Tablet Service Coverage",
    focusPoints: [
      {
        label: "Screen & Digitizer Issues",
        detail: "Checking cracked outer glass, display blackout, or inconsistent touch response.",
      },
      {
        label: "Charging Port & Battery Health",
        detail: "Diagnosing intermittent USB/charging connectors, slow charging, and worn tablet cells.",
      },
      {
        label: "All-Brand Support",
        detail: "Service enquiries welcome across Android, iPad, and Windows-based tablet devices.",
      },
      {
        label: "Clear Check-In Workflow",
        detail: "Physical inspection precedes repair approval—zero unconfirmed guarantees or surprise charges.",
      },
    ],
    whenToEnquireHeading: "Helpful Details for Tablet Enquiries",
    enquiryPreparation: [
      "Tablet brand and model number (often found in Settings or rear casing)",
      "Symptom summary (screen, charging connector, battery, or boot behavior)",
      "Backup reminder if your tablet contains un-synced personal or work files",
    ],
  },
];

export function getServiceCategoryBySlug(slug: ServiceRouteSlug) {
  return BUSINESS.serviceCategories.find((cat) => cat.routeSlug === slug);
}

export function getServiceDetailBySlug(slug: ServiceRouteSlug) {
  return SERVICE_DETAILS.find((detail) => detail.slug === slug);
}
