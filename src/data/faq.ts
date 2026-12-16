import { BUSINESS } from "@/data/business";
import type { FaqItem } from "@/types/business";

const HOURS_INLINE = BUSINESS.operatingHours.map((h) => `${h.days} (${h.hours})`).join(" and ");

export const BLS_FAQS: readonly FaqItem[] = [
  {
    id: "services-offered",
    question: "What services does BLS Laptop Service handle?",
    answer:
      "BLS Laptop Service handles all-brand laptop repair (including chip-level motherboard work, screen, keyboard, battery, thermal repaste, SSD/RAM upgrades, hinge repair, liquid damage recovery, and data recovery), desktop computer repair and upgrades, custom PC builds tailored to user requirements, and all-brand mobile and tablet servicing.",
  },
  {
    id: "workshop-location",
    question: "Where is the BLS workshop located?",
    answer: `Our workshop is located at ${BUSINESS.location.fullAddress} (Plus Code: ${BUSINESS.location.plusCode}). You can open turn-by-turn directions directly via Google Maps from the Visit section or Contact page.`,
  },
  {
    id: "how-to-contact",
    question: "How can I contact BLS and what are your operating hours?",
    answer: `Call or message WhatsApp Business on our primary number ${BUSINESS.contacts.primary.displayNumber}, or reach our secondary voice and WhatsApp line on ${BUSINESS.contacts.secondary.displayNumber}. Operating hours are ${HOURS_INLINE}.`,
  },
  {
    id: "laptop-and-desktop",
    question: "Can I enquire about both laptop and desktop computer service?",
    answer:
      "Yes. Both all-brand laptops and desktop PCs are serviced—spanning hardware diagnostics, motherboard and power-rail work, thermal maintenance, display troubleshooting, and SSD, memory, or graphics card upgrades.",
  },
  {
    id: "custom-pc-enquiry",
    question: "Can I request a custom desktop PC built to my workload and budget?",
    answer:
      "Yes. We configure custom desktop builds around your intended workload (gaming, editing/3D, office/programming, or specialized multi-display workflows), performance targets, and budget notes. Reach out on WhatsApp or via the Enquiry Builder with your requirements rather than fixed pre-priced packages.",
  },
  {
    id: "mobile-and-tablet",
    question: "Do you handle mobile phone and tablet repairs too?",
    answer:
      "Yes. Despite the laptop-focused shop name, BLS repairs smartphones and tablets across all major brands—covering screen/display issues, batteries, charging diagnostics, and general service problems.",
  },
  {
    id: "share-issue-details",
    question: "How should I share details about my device issue?",
    answer:
      "Select your device category in our Enquiry Builder on the homepage or Contact page, choose an issue or enter notes (plus brand/model if known), and launch WhatsApp or copy the structured summary before calling or visiting Plot No. 78 in Old Pallavaram.",
  },
];
