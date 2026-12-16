import { ServiceCategoryView } from "@/components/sections/ServiceCategoryView";
import { getServiceCategoryBySlug, getServiceDetailBySlug } from "@/data/services-detail";
import { buildRouteMetadata } from "@/lib/seo";

const SLUG = "laptop-repair" as const;
const detail = getServiceDetailBySlug(SLUG)!;
const category = getServiceCategoryBySlug(SLUG)!;

export const metadata = buildRouteMetadata({
  title: detail.seoTitle,
  description: detail.seoDescription,
  path: category.routeHref,
  keywords: [
    "Laptop service in Old Pallavaram",
    "Laptop repair in Pallavaram",
    "Chip-level motherboard repair Chennai",
    "Laptop screen battery keyboard repair Pallavaram",
  ],
});

export default function LaptopRepairPage() {
  return <ServiceCategoryView category={category} detail={detail} />;
}
