import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { HomeFAQ } from "@/components/home/HomeFAQ";
import { HomeFinalCTA } from "@/components/home/HomeFinalCTA";
import { HomeHero } from "@/components/home/HomeHero";
import { HomeServices } from "@/components/home/HomeServices";
import { HomeTrustLocation } from "@/components/home/HomeTrustLocation";
import { HowItWorks } from "@/components/home/HowItWorks";
import { PrecisionRevealPreview } from "@/components/home/PrecisionRevealPreview";
import { QuickEnquiry } from "@/components/home/QuickEnquiry";
import { WhyChooseBls } from "@/components/home/WhyChooseBls";
import { WorkshopGallery } from "@/components/home/WorkshopGallery";
import { BLS_FAQS } from "@/data/faq";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title: "BLS Laptop Service — Your Technology. Our Precision. | Old Pallavaram",
  description:
    "All-brand laptop & desktop repair, custom PC builds, and mobile & tablet care at Plot No. 78, Pallava Garden, Old Pallavaram, Chennai.",
  path: "/",
  keywords: [
    "Laptop service in Old Pallavaram",
    "Laptop repair in Pallavaram",
    "Desktop service in Old Pallavaram",
    "Custom PC builds in Chennai",
    "Mobile service in Old Pallavaram",
    "Tablet service in Chennai",
  ],
});

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: BLS_FAQS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Section 01: Hero Experience */}
        <HomeHero />

        {/* Section 02: Five Services */}
        <HomeServices />

        {/* Section 03: Why Choose BLS */}
        <WhyChooseBls />

        {/* Section 04: How It Works + Quick Enquiry */}
        <section
          id="how-it-works"
          aria-labelledby="process-heading"
          data-testid="section-triage"
          className="border-b border-hairline bg-canvas-alt py-14 sm:py-20"
        >
          <Container>
            <div
              id="triage"
              className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12"
            >
              <div className="lg:col-span-5">
                <HowItWorks />
              </div>
              <div className="lg:col-span-7">
                <QuickEnquiry />
              </div>
            </div>
          </Container>
        </section>

        {/* Section 05: Precision Reveal Preview + Workshop Gallery */}
        <section
          id="workshop"
          aria-labelledby="precision-reveal-heading"
          className="border-b border-hairline bg-canvas py-14 sm:py-20"
        >
          <Container>
            <PrecisionRevealPreview />
            <WorkshopGallery />
          </Container>
        </section>

        {/* Section 06: Trust, Location & Quick FAQ */}
        <HomeTrustLocation />
        <HomeFAQ />

        {/* Section 07: Final CTA + Shared Site Footer */}
        <HomeFinalCTA />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
