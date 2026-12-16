import { BUSINESS } from "@/data/business";
import type { FaqItem } from "@/types/business";

const HOURS_INLINE = BUSINESS.operatingHours.map((h) => `${h.days} (${h.hours})`).join(" and ");

export const BLS_FAQS: readonly FaqItem[] = [
  {
    id: "services-offered",
    question: "What devices do you repair?",
    answer:
      "We repair all brands of laptops, desktops, mobile phones, and tablets—from screens, batteries, and keyboards to chip-level motherboard work, SSD/RAM upgrades, and data recovery.",
  },
  {
    id: "workshop-location",
    question: "Where is your workshop and what are the hours?",
    answer: `Visit us at ${BUSINESS.location.fullAddress}. We are open 7 days a week: ${HOURS_INLINE}.`,
  },
  {
    id: "how-to-contact",
    question: "How can I contact BLS Laptop Service?",
    answer: `Call or message us on WhatsApp at ${BUSINESS.contacts.primary.displayNumber} (or our secondary number ${BUSINESS.contacts.secondary.displayNumber}).`,
  },
  {
    id: "custom-pc-enquiry",
    question: "Can I enquire about a Custom PC build?",
    answer:
      "Yes. We build custom desktop PCs tailored to your exact work, gaming, editing, or office needs—select Custom PC above to share your requirements on WhatsApp.",
  },
  {
    id: "mobile-and-tablet",
    question: "Do you service mobile phones and tablets of all brands?",
    answer:
      "Yes. All major smartphone and tablet brands are serviced at our Old Pallavaram workshop.",
  },
];
