import type { MetadataRoute } from "next";
import { BUSINESS } from "@/data/business";
import { getConfiguredSiteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getConfiguredSiteUrl() ?? "";
  const staticRoutes = [
    "",
    "/services",
    ...BUSINESS.serviceCategories.map((cat) => cat.routeHref),
    "/about",
    "/contact",
  ];

  return staticRoutes.map((route, idx) => ({
    url: `${baseUrl}${route || "/"}`,
    changeFrequency: "monthly",
    priority: idx === 0 ? 1.0 : route === "/services" || route === "/contact" ? 0.9 : 0.8,
  }));
}
