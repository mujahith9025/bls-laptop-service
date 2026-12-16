import { ServiceCategoryView } from "@/components/sections/ServiceCategoryView";
import { getServiceCategoryBySlug, getServiceDetailBySlug } from "@/data/services-detail";
import { buildRouteMetadata } from "@/lib/seo";

const SLUG = "desktop-repair" as const;
const detail = getServiceDetailBySlug(SLUG)!;
const category = getServiceCategoryBySlug(SLUG)!;

export const metadata = buildRouteMetadata({
  title: detail.seoTitle,
  description: detail.seoDescription,
  path: category.routeHref,
  keywords: [
    "Desktop service in Old Pallavaram",
    "Desktop computer repair Pallavaram",
    "Desktop SSD GPU RAM upgrades Chennai",
  ],
});

export default function DesktopRepairPage() {
  return <ServiceCategoryView category={category} detail={detail} />;
}
