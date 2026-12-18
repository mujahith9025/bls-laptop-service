import { BUSINESS } from "@/data/business";
import type { FaqItem } from "@/types/business";

const HOURS_INLINE = BUSINESS.operatingHours.map((h) => `${h.days} (${h.hours})`).join(" and ");

export const BLS_FAQS: readonly FaqItem[] = [
  {
    id: "services-offered",
    question: "What devices and brands do you repair?",
    answer:
      "We repair all brands of laptops, desktops, mobile phones, and tablets, and assemble custom desktop PCs tailored to your exact work, gaming, or office needs.",
  },
  {
    id: "workshop-location",
    question: "Where are you located and when are you open?",
    answer: `Visit us at ${BUSINESS.location.fullAddress}. We are open 7 days a week: ${HOURS_INLINE}.`,
  },
  {
    id: "how-to-contact",
    question: "How can I contact BLS Laptop Service?",
    answer: `Call or message us on WhatsApp at ${BUSINESS.contacts.primary.displayNumber} (primary) or ${BUSINESS.contacts.secondary.displayNumber} (secondary).`,
  },
  {
    id: "custom-pc-enquiry",
    question: "Can you upgrade a slow laptop or build a Custom PC?",
    answer:
      "Yes. We handle SSD and RAM upgrades, cooling maintenance, and custom desktop PC builds planned around your apps, games, and comfortable budget.",
  },
  {
    id: "mobile-and-tablet",
    question: "Do I confirm repair options before work begins?",
    answer:
      "Yes. We inspect your device at our Old Pallavaram workshop first and confirm findings and repair options with you before any repair work proceeds.",
  },
];
