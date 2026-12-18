import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";
import type { DeviceCategoryId } from "@/types/business";

interface RelatedServicesGridProps {
  excludeId?: DeviceCategoryId;
  featuredIds?: readonly DeviceCategoryId[];
  heading?: string;
}

export function RelatedServicesGrid({
  excludeId,
  featuredIds,
  heading = "Other devices we care for.",
}: RelatedServicesGridProps) {
  const filtered = BUSINESS.serviceCategories.filter((cat) => {
    if (cat.id === excludeId) return false;
    if (featuredIds && featuredIds.length > 0) return featuredIds.includes(cat.id);
    return true;
  });

  return (
    <section
      aria-labelledby="related-services-heading"
      className="border-b border-hairline bg-canvas-alt py-12 sm:py-16"
    >
      <Container>
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            headingId="related-services-heading"
            tone="auto"
            label="Explore Related"
            title={heading}
          />
          <Link
            href="/services"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-brand-link hover:underline"
          >
            <span>View All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {filtered.map((item) => (
            <Link
              key={item.id}
              href={item.routeHref}
              className="group flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-5 shadow-[var(--shadow-card)] transition-colors hover:border-field-border"
            >
              <div>
                <h3 className="font-display text-lg font-semibold text-ink group-hover:text-brand-link">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{item.summary}</p>
              </div>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-brand-link">
                <span>View guide</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
