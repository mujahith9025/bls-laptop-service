"use client";

import { useSearchParams } from "next/navigation";
import { ContactEnquiryForm } from "@/components/inner/ContactEnquiryForm";
import type { DeviceCategoryId } from "@/types/business";

const VALID_CATEGORIES = new Set<DeviceCategoryId>([
  "laptop",
  "desktop",
  "custom-pc",
  "mobile",
  "tablet",
]);

export function ContactEnquirySlot() {
  const searchParams = useSearchParams();
  const rawDevice = searchParams.get("device") as DeviceCategoryId | null;
  const initialCategory: DeviceCategoryId =
    rawDevice && VALID_CATEGORIES.has(rawDevice) ? rawDevice : "laptop";

  return <ContactEnquiryForm key={initialCategory} initialCategory={initialCategory} />;
}
