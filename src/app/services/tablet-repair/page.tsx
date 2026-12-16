import { ServiceCategoryView } from "@/components/sections/ServiceCategoryView";
import { getServiceCategoryBySlug, getServiceDetailBySlug } from "@/data/services-detail";
import { buildRouteMetadata } from "@/lib/seo";

const SLUG = "tablet-repair" as const;
const detail = getServiceDetailBySlug(SLUG)!;
const category = getServiceCategoryBySlug(SLUG)!;

export const metadata = buildRouteMetadata({
  title: detail.seoTitle,
  description: detail.seoDescription,
  path: category.routeHref,
  keywords: [
    "Tablet service in Chennai",
    "All-brand tablet repair Old Pallavaram",
    "iPad Android tablet service Pallavaram",
  ],
});

export default function TabletRepairPage() {
  return <ServiceCategoryView category={category} detail={detail} />;
}
