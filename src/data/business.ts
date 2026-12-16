import type { BusinessConfig } from "@/types/business";

/**
 * Single centralized source of truth for BLS Laptop Service.
 * All phone numbers, Google Maps details, confirmed capabilities, and editable
 * standard terms live here and must not be duplicated in UI components.
 */
export const BUSINESS: BusinessConfig = {
  identity: {
    name: "BLS Laptop Service",
    mapsListedTitle: "BLS Laptop service",
    badgeSubtitle: "LAPTOP · DESKTOP · MOBILE · CUSTOM PC",
    category: "Computer repair service",
    tagline:
      "Laptop, desktop, custom PC, mobile and tablet service in Old Pallavaram, Chennai.",
  },
  contacts: {
    primary: {
      id: "primary",
      label: "Primary Voice & WhatsApp Business",
      displayNumber: "+91 97898 60286",
      e164: "+919789860286",
      telHref: "tel:+919789860286",
      whatsappDigits: "919789860286",
      whatsappHref: "https://wa.me/919789860286",
      supportsVoice: true,
      supportsWhatsAppBusiness: true,
      isPrimary: true,
    },
    secondary: {
      id: "secondary",
      label: "Secondary Voice & WhatsApp",
      displayNumber: "+91 84281 86305",
      e164: "+918428186305",
      telHref: "tel:+918428186305",
      whatsappDigits: "918428186305",
      whatsappHref: "https://wa.me/918428186305",
      supportsVoice: true,
      supportsWhatsAppBusiness: true,
      isPrimary: false,
    },
  },
  location: {
    addressLine1: "Plot No. 78, 3rd Main Road",
    addressLine2: "Pallava Garden, Old Pallavaram",
    cityStatePostal: "Tambaram, Chennai, Tamil Nadu 600117",
    fullAddress:
      "Plot No. 78, 3rd Main Road, Pallava Garden, Old Pallavaram, Tambaram, Chennai, Tamil Nadu 600117",
    plusCode: "X54C+4G Tambaram, Tamil Nadu",
    coordinates: {
      lat: 12.9553337,
      lng: 80.1713548,
    },
    googleMapsUrl:
      "https://www.google.com/maps/place/BLS+Laptop+service/@12.9868891,80.1041825,12927m/data=!3m1!1e3!4m6!3m5!1s0x3a525fd72f6ff183:0xadd05c0c0af7c9f2!8m2!3d12.9553337!4d80.1713548!16s%2Fg%2F11jybn_nn1?entry=ttu",
    surroundingAreas: [
      "Old Pallavaram",
      "Pallavaram",
      "Tirusulam",
      "Chromepet",
      "Kovilambakkam",
      "Madipakkam",
      "Nanganallur",
      "Pammal",
      "Tambaram",
    ],
  },
  operatingHours: [
    { days: "Monday – Saturday", hours: "10:00 AM – 9:00 PM" },
    { days: "Sunday", hours: "10:30 AM – 9:00 PM" },
  ],
  reviewSnapshot: {
    rating: 4.9,
    reviewCount: 84,
    snapshotDate: "2026-12-13",
    sourceLabel: "Google Maps listing snapshot",
    attributionNote:
      "Sourced snapshot from Google Maps listing (not a live synced review feed).",
  },
  serviceCategories: [
    {
      id: "laptop",
      routeSlug: "laptop-repair",
      routeHref: "/services/laptop-repair",
      title: "Laptop Services",
      shortLabel: "Laptop",
      summary:
        "All-brand laptop diagnostics, chip-level motherboard work, hardware replacements and performance upgrades.",
      brandsNote: "All major laptop brands serviced",
      capabilities: [
        "Chip-level motherboard repair",
        "Screen and display replacement",
        "Keyboard replacement",
        "Battery replacement",
        "Thermal repaste and cooling",
        "SSD and RAM upgrades",
        "Hinge and chassis repair",
        "Liquid damage recovery",
        "Data recovery",
        "General hardware and software troubleshooting",
      ],
      triageSymptoms: [
        "No power / motherboard fault",
        "Cracked or flickering display",
        "Overheating / loud fan",
        "Keyboard or battery issue",
        "SSD / RAM upgrade",
        "Broken hinge or liquid spill",
      ],
    },
    {
      id: "desktop",
      routeSlug: "desktop-repair",
      routeHref: "/services/desktop-repair",
      title: "Desktop Services",
      shortLabel: "Desktop",
      summary:
        "Complete desktop hardware diagnostics, board-level repairs, component upgrades and thermal maintenance.",
      brandsNote: "All desktop brands and assembled systems",
      capabilities: [
        "Full hardware diagnostics",
        "Motherboard and component repair",
        "Storage, memory and GPU upgrades",
        "Thermal maintenance and cleaning",
        "Power and display troubleshooting",
      ],
      triageSymptoms: [
        "No display / won't POST",
        "Power supply / motherboard issue",
        "Storage, RAM or GPU upgrade",
        "Thermal maintenance",
      ],
    },
    {
      id: "custom-pc",
      routeSlug: "custom-pc-builds",
      routeHref: "/services/custom-pc-builds",
      title: "Custom PC Builds",
      shortLabel: "Custom PC",
      summary:
        "Custom desktop PCs configured and assembled to your workload, performance goals and budget requirements.",
      brandsNote: "Built to customer specifications",
      capabilities: [
        "Custom desktop PC configuration",
        "Workload-based component matching",
        "Performance-oriented assembly & cable management",
        "Budget-aligned build consultation",
      ],
      triageSymptoms: [
        "Gaming build",
        "Editing / 3D workstation",
        "Office / programming setup",
        "Budget-specific custom build",
      ],
    },
    {
      id: "mobile",
      routeSlug: "mobile-repair",
      routeHref: "/services/mobile-repair",
      title: "Mobile Services",
      shortLabel: "Mobile",
      summary:
        "All-brand smartphone diagnostics, hardware repair and general service solutions.",
      brandsNote: "All smartphone brands handled",
      capabilities: [
        "All-brand mobile repair",
        "Display, battery and charging troubleshooting",
        "General hardware and software service",
      ],
      triageSymptoms: [
        "Display or touch issue",
        "Battery or charging fault",
        "General mobile service",
      ],
    },
    {
      id: "tablet",
      routeSlug: "tablet-repair",
      routeHref: "/services/tablet-repair",
      title: "Tablet Services",
      shortLabel: "Tablet",
      summary:
        "All-brand tablet repair and maintenance solutions for everyday and work devices.",
      brandsNote: "All tablet brands handled",
      capabilities: [
        "All-brand tablet repair",
        "Screen, battery and port diagnostics",
        "General tablet service solutions",
      ],
      triageSymptoms: [
        "Screen or touch fault",
        "Charging or battery issue",
        "General tablet service",
      ],
    },
  ],
  anatomyModules: [
    {
      id: "display",
      code: "MOD-01",
      name: "Display Panel",
      shortLabel: "Display",
      cameraPreset: "display-hinge",
      functionSummary:
        "High-contrast LCD/LED panel, backlight driver and display cable assembly.",
      commonSymptoms: [
        "Cracked glass or black ink spots",
        "Flickering, dim backlight or vertical lines",
        "No image output on internal panel",
      ],
      confirmedService: "Screen and display replacement (all laptop brands)",
      serviceCategory: "laptop",
    },
    {
      id: "keyboard",
      code: "MOD-02",
      name: "Keyboard & Input Deck",
      shortLabel: "Keyboard",
      cameraPreset: "full-chassis",
      functionSummary:
        "Top C-deck keycap matrix, ribbon interface and precision glass trackpad.",
      commonSymptoms: [
        "Unresponsive or repeating keys",
        "Liquid-damaged key matrix",
        "Erratic or stuck trackpad click",
      ],
      confirmedService: "Keyboard replacement & liquid damage recovery",
      serviceCategory: "laptop",
    },
    {
      id: "battery",
      code: "MOD-03",
      name: "Battery Pack",
      shortLabel: "Battery",
      cameraPreset: "exploded-overview",
      functionSummary:
        "Multi-cell lithium-polymer internal power pack and charging bus connection.",
      commonSymptoms: [
        "Sudden shutoffs under battery load",
        "Battery not charging or rapid drain",
        "Swollen pack pushing trackpad upward",
      ],
      confirmedService: "Battery replacement & power diagnostics",
      serviceCategory: "laptop",
    },
    {
      id: "cooling",
      code: "MOD-04",
      name: "Thermal Fan & Copper Heatpipe",
      shortLabel: "Thermal & Fan",
      cameraPreset: "thermal-fan",
      functionSummary:
        "Radial blower fan, fin stack and copper heatpipes transferring CPU/GPU heat.",
      commonSymptoms: [
        "Laptop running hot or thermal throttling",
        "Grinding or constantly loud fan noise",
        "Thermal shutdown during heavy work",
      ],
      confirmedService: "Thermal repaste and cooling service",
      serviceCategory: "laptop",
    },
    {
      id: "motherboard",
      code: "MOD-05",
      name: "Motherboard",
      shortLabel: "Motherboard",
      cameraPreset: "logic-board",
      functionSummary:
        "Multi-layer logic board housing CPU/GPU package, VRM power stages, ICs and ports.",
      commonSymptoms: [
        "Completely dead / no power LED",
        "Power rails shorting or charging IC fault",
        "Corrosion after water or coffee spill",
      ],
      confirmedService: "Chip-level motherboard repair & liquid damage recovery",
      serviceCategory: "laptop",
    },
    {
      id: "storage",
      code: "MOD-06",
      name: "SSD & Storage",
      shortLabel: "SSD",
      cameraPreset: "logic-board",
      functionSummary:
        "M.2 NVMe solid-state module storing the operating system and user data.",
      commonSymptoms: [
        "Boot device not found error",
        "Slow startup or low storage space",
        "Critical files stuck on failing drive",
      ],
      confirmedService: "SSD upgrades and data recovery",
      serviceCategory: "laptop",
    },
    {
      id: "ram",
      code: "MOD-07",
      name: "Memory (RAM)",
      shortLabel: "RAM",
      cameraPreset: "logic-board",
      functionSummary:
        "High-speed system memory modules supporting multitasking and creative apps.",
      commonSymptoms: [
        "Heavy lag with multiple apps open",
        "Blue-screen memory errors or beep codes",
        "Need capacity upgrade for work or study",
      ],
      confirmedService: "RAM upgrades and memory diagnostics",
      serviceCategory: "laptop",
    },
    {
      id: "hinge",
      code: "MOD-08",
      name: "Hinge Assembly",
      shortLabel: "Hinges",
      cameraPreset: "display-hinge",
      functionSummary:
        "Twin torque barrels anchoring the display lid cleanly to the aluminum base chassis.",
      commonSymptoms: [
        "Loose or wobbly laptop lid",
        "Chassis corner separating when opening",
        "Stiff hinge straining the screen bezel",
      ],
      confirmedService: "Hinge and chassis repair",
      serviceCategory: "laptop",
    },
  ],
  standardProcess: {
    sectionTitle: "Standard Repair Workflow",
    editablePolicyDisclaimer:
      "Standard process wording is centralized in business config and can be updated anytime by the owner.",
    steps: [
      {
        stepNumber: "01",
        title: "Check-in",
        description:
          "Visit our Old Pallavaram workshop or message your device details on WhatsApp before dropping in.",
      },
      {
        stepNumber: "02",
        title: "Diagnostic Quote",
        description:
          "Hardware inspection identifies the fault and shares clear options for your approval prior to repair.",
        editableOwnerNote: "Confirm inspection policy directly at check-in.",
      },
      {
        stepNumber: "03",
        title: "Precision Repair / Build",
        description:
          "Approved repairs, component replacements, or custom PC builds are carried out using proper bench tooling.",
      },
      {
        stepNumber: "04",
        title: "Verification",
        description:
          "Completed devices undergo functional verification checks across affected subsystems before handover.",
      },
    ],
    standardTerms: [
      "Repair or upgrade work proceeds only after customer confirmation on diagnostic findings.",
      "Customers are encouraged to back up important data prior to device submission where possible.",
      "Specific part availability and service terms are confirmed transparently during check-in.",
    ],
  },
};
