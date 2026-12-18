export type RevealZoneId =
  | "screen-hinges"
  | "keyboard"
  | "cooling"
  | "motherboard"
  | "battery-storage";

export interface RevealZone {
  id: RevealZoneId;
  num: string;
  label: string;
  shortHint: string;
  summary: string;
  service: string;
  enquirySymptom: string;
}

export const REVEAL_ZONES: readonly RevealZone[] = [
  {
    id: "screen-hinges",
    num: "01",
    label: "Screen & Hinges",
    shortHint: "Display panel, eDP cable & twin torque hinges",
    summary:
      "Clear LCD/LED display panel, backlight cable, and twin lid hinges. Helps fix cracked screens, flicker, lines, or loose lids.",
    service: "Screen replacement & hinge/chassis repair (all brands)",
    enquirySymptom: "Cracked or flickering display",
  },
  {
    id: "keyboard",
    num: "02",
    label: "Keyboard & Trackpad",
    shortHint: "Top input deck, key matrix & glass trackpad",
    summary:
      "Top input deck, key matrix, and trackpad module. Helps fix unresponsive keys, phantom presses, or spill-affected keys.",
    service: "Keyboard replacement & input deck service",
    enquirySymptom: "Keyboard or battery issue",
  },
  {
    id: "cooling",
    num: "03",
    label: "Cooling Fan & Vents",
    shortHint: "Radial blower, fin stack & copper heatpipes",
    summary:
      "Blower fan, fin stack, and copper heatpipes pulling heat away from processor and graphics. Stops overheating and noisy fans.",
    service: "Thermal repaste and cooling service",
    enquirySymptom: "Overheating / loud fan",
  },
  {
    id: "motherboard",
    num: "04",
    label: "Motherboard",
    shortHint: "Power rails, charging IC & silicon dies",
    summary:
      "Main circuit board managing power rails, charging circuitry, processor, and ports. Essential when a laptop shows no power or after liquid spills.",
    service: "Chip-level motherboard repair & liquid damage recovery",
    enquirySymptom: "No power / motherboard fault",
  },
  {
    id: "battery-storage",
    num: "05",
    label: "Battery, RAM & Storage",
    shortHint: "3-cell battery pack, SSD drive & memory modules",
    summary:
      "Multi-cell battery pack paired with fast SSD storage and RAM memory modules. Solves rapid battery drain, slow startup, or data recovery.",
    service: "Battery swaps, SSD & RAM upgrades, and data recovery",
    enquirySymptom: "SSD / RAM upgrade",
  },
];
