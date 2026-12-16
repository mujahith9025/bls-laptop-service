"use client";

import { useSearchParams } from "next/navigation";
import { EnquiryBuilder } from "@/components/sections/EnquiryBuilder";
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

  return <EnquiryBuilder key={initialCategory} initialCategory={initialCategory} headingAs="h2" />;
}
