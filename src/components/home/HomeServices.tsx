import Link from "next/link";
import { ArrowRight, Check, Cpu, Laptop, Monitor, Smartphone, Tablet } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";
import type { DeviceCategoryId } from "@/types/business";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<DeviceCategoryId, typeof Laptop> = {
  laptop: Laptop,
  desktop: Monitor,
  "custom-pc": Cpu,
  mobile: Smartphone,
  tablet: Tablet,
};

const CARD_HIGHLIGHTS: Record<DeviceCategoryId, readonly string[]> = {
  laptop: [
    "Chip-level motherboard & liquid recovery",
    "Screens, keyboards, hinges & batteries",
    "SSD, RAM speed upgrades & data recovery",
  ],
  desktop: [
    "Power supply & no-display checks",
    "Motherboard, GPU, RAM & SSD upgrades",
    "Thermal cleaning & airflow maintenance",
  ],
  "custom-pc": [
    "Tailored gaming, editing & office builds",
    "Clean airflow & structured cabling",
    "Balanced around your real budget",
  ],
  mobile: [
    "Cracked display glass & touch faults",
    "Battery & charging port repairs",
    "All smartphone brands handled",
  ],
  tablet: [
    "Screen & touch digitizer repairs",
    "Battery & USB charging port checks",
    "iPad, Android & 2-in-1 tablets",
  ],
};

export function HomeServices() {
  const [laptop, desktop, customPc, mobile, tablet] = BUSINESS.serviceCategories;
  const topRow = [laptop, desktop, customPc];
  const bottomRow = [mobile, tablet];

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      data-testid="home-services"
      className="border-b border-hairline bg-canvas-alt py-14 sm:py-20"
    >
      <Container>
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            headingId="services-heading"
            tone="auto"
            label="All Brands Serviced"
            title="What we repair & build."
            description="Practical hardware repairs, speed upgrades, and bespoke custom PC builds under one neighborhood roof."
          />
          <Link
            href="/services"
            data-testid="view-all-services-link"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed touch-manipulation"
          >
            <span>All Services</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Balanced 3 + 2 Asymmetric Editorial Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {topRow.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id];
            const isCustom = cat.id === "custom-pc";
            const colSpan =
              idx === 0
                ? "md:col-span-2 lg:col-span-5"
                : idx === 1
                  ? "md:col-span-1 lg:col-span-4"
                  : "md:col-span-1 lg:col-span-3";

            return (
              <article
                key={cat.id}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border p-6 shadow-[var(--shadow-card)] transition-colors",
                  isCustom
                    ? "border-hairline bg-surface-recessed text-ink"
                    : "border-hairline bg-canvas text-ink",
                  colSpan,
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-hairline bg-surface text-brand-link">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-ink-muted-ui">{cat.brandsNote}</span>
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                    {cat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{cat.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-hairline pt-4 text-sm text-ink">
                    {CARD_HIGHLIGHTS[cat.id].map((point) => (
                      <li key={point} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand-link"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-2">
                  <Link
                    href={cat.routeHref}
                    data-testid={`service-link-${cat.id}`}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg text-sm font-semibold text-brand-link transition-colors hover:underline"
                  >
                    <span>Explore {cat.shortLabel} Services</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}

          {bottomRow.map((cat) => {
            const Icon = CATEGORY_ICONS[cat.id];
            return (
              <article
                key={cat.id}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-canvas p-6 shadow-[var(--shadow-card)] md:col-span-1 lg:col-span-6"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-brand-link">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      <span>{cat.brandsNote}</span>
                    </div>
                    <h3 className="mt-2 font-display text-xl font-semibold text-ink">
                      {cat.title}
                    </h3>
                    <p className="mt-1.5 max-w-[44ch] text-sm leading-relaxed text-ink-secondary">
                      {cat.summary}
                    </p>
                  </div>

                  <Link
                    href={cat.routeHref}
                    data-testid={`service-link-${cat.id}`}
                    className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-lg border border-field-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed"
                  >
                    <span>{cat.shortLabel} Guide</span>
                    <ArrowRight className="h-4 w-4 text-brand-link" aria-hidden="true" />
                  </Link>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-hairline pt-4">
                  {CARD_HIGHLIGHTS[cat.id].map((point) => (
                    <span
                      key={point}
                      className="rounded-lg border border-hairline bg-surface px-3 py-1.5 text-xs font-medium text-ink"
                    >
                      {point}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
