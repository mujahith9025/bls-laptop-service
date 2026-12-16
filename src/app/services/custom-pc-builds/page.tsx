import { ServiceCategoryView } from "@/components/sections/ServiceCategoryView";
import { getServiceCategoryBySlug, getServiceDetailBySlug } from "@/data/services-detail";
import { buildRouteMetadata } from "@/lib/seo";

const SLUG = "custom-pc-builds" as const;
const detail = getServiceDetailBySlug(SLUG)!;
const category = getServiceCategoryBySlug(SLUG)!;

export const metadata = buildRouteMetadata({
  title: detail.seoTitle,
  description: detail.seoDescription,
  path: category.routeHref,
  keywords: [
    "Custom PC builds in Chennai",
    "Custom gaming editing PC Old Pallavaram",
    "Workstation PC assembly Pallavaram",
  ],
});

export default function CustomPcBuildsPage() {
  return <ServiceCategoryView category={category} detail={detail} />;
}
