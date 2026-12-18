import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BUSINESS } from "@/data/business";

const TRUST_PILLARS = [
  {
    num: "01",
    title: "All Brands Under One Roof",
    body: "Laptops, desktops, mobile phones, tablets, and custom towers across every major manufacturer are handled cleanly at one neighborhood workshop.",
  },
  {
    num: "02",
    title: "Board-Level Repairs to Simple Upgrades",
    body: "From precision motherboard diagnostics and liquid spill recovery to everyday battery swaps, display panels, SSDs, RAM, and cooling care.",
  },
  {
    num: "03",
    title: "Clear Approval Before Work Starts",
    body: "We inspect your device at our Old Pallavaram bench first and explain findings and available options before starting any repair.",
  },
  {
    num: "04",
    title: "Open 7 Days in Pallava Garden",
    body: `Walk in Monday–Saturday (${BUSINESS.operatingHours[0].hours}) or Sunday (${BUSINESS.operatingHours[1].hours}), or message directly on WhatsApp.`,
  },
] as const;

export function WhyChooseBls() {
  return (
    <section
      id="why-bls"
      aria-labelledby="why-bls-heading"
      data-testid="home-why-bls"
      className="border-b border-hairline bg-canvas py-14 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          {/* Editorial Left Column */}
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="why-bls-heading"
              tone="auto"
              label="Why BLS Studio"
              title="Technology deserves a second life."
              description="Whether your work laptop suddenly stopped powering on or an older computer just needs a fast upgrade, our goal is simple: honest bench inspection without intimidating jargon."
            />

            <div className="mt-6">
              <Link
                href="/about"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-field-border bg-surface px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed"
              >
                <span>About Our Workshop</span>
                <ArrowRight className="h-4 w-4 text-brand-link" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Right Divided Grid — Structured Hairline Rhythm (Not Repetitive Box Cards) */}
          <div className="grid grid-cols-1 divide-y divide-hairline border-y border-hairline sm:grid-cols-2 sm:divide-y-0 lg:col-span-7">
            {TRUST_PILLARS.map((pillar, idx) => (
              <div
                key={pillar.num}
                className={`py-6 sm:p-6 ${idx < 2 ? "sm:border-b sm:border-hairline" : ""} ${
                  idx % 2 === 0 ? "sm:border-r sm:border-hairline" : ""
                }`}
              >
                <div className="font-mono text-xs font-medium text-gold-text tabular-nums">
                  {pillar.num}
                </div>
                <h3 className="mt-2 font-display text-lg font-semibold text-ink">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-secondary">{pillar.body}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
