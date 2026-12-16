import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import {
  FaqSection,
  FinalCtaSection,
  HardwareBridgeAndTriageSection,
  LocationSection,
  ProcessAndTrustSection,
  ServicesShowcaseSection,
} from "@/components/sections/HomepageSections";
import {
  HardwareAnatomySection,
  PrecisionHeroSection,
} from "@/components/sections/LaptopExperience";
import { BLS_FAQS } from "@/data/faq";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = buildRouteMetadata({
  title:
    "BLS Laptop Service — Precision Laptop, Desktop, Mobile & Custom PC Studio | Old Pallavaram",
  description:
    "All-brand laptop & desktop repair, custom PC builds, and mobile & tablet service at Plot No. 78, Pallava Garden, Old Pallavaram, Chennai.",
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
    <div className="flex min-h-screen flex-col bg-obsidian text-ink-light">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <SiteHeader />

      <main id="main-content" className="flex-1">
        {/* Band 1: Dark Minimal Studio Hero + Platform CAD Workbench */}
        <PrecisionHeroSection />

        {/* Band 2: Clean Light Asymmetric 5-Category Service Bento */}
        <ServicesShowcaseSection />

        {/* Band 3: Interactive Multi-Plane Hardware Layer X-Ray (#anatomy) */}
        <HardwareAnatomySection />

        {/* Band 4: Multi-Device Triage & Live WhatsApp Enquiry Builder (#triage) */}
        <HardwareBridgeAndTriageSection />

        {/* Band 5: Direct Enquiry Workflow + Verified Google Maps Snapshot */}
        <ProcessAndTrustSection />

        {/* Band 6: Old Pallavaram Location & Direct Contact Lines */}
        <LocationSection />

        {/* Band 7: Accessible FAQ Accordion */}
        <FaqSection />

        {/* Band 8: Final Conversion CTA */}
        <FinalCtaSection />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
