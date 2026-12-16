import { ServiceCategoryView } from "@/components/sections/ServiceCategoryView";
import { getServiceCategoryBySlug, getServiceDetailBySlug } from "@/data/services-detail";
import { buildRouteMetadata } from "@/lib/seo";

const SLUG = "mobile-repair" as const;
const detail = getServiceDetailBySlug(SLUG)!;
const category = getServiceCategoryBySlug(SLUG)!;

export const metadata = buildRouteMetadata({
  title: detail.seoTitle,
  description: detail.seoDescription,
  path: category.routeHref,
  keywords: [
    "Mobile service in Old Pallavaram",
    "All-brand smartphone repair Pallavaram",
    "Mobile repair Chennai 600117",
  ],
});

export default function MobileRepairPage() {
  return <ServiceCategoryView category={category} detail={detail} />;
}
