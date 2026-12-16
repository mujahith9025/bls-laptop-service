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
import { LaptopExperience } from "@/components/sections/LaptopExperience";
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
        {/* Section 2 + 4 Core: Unified 6-Scene Precision Bench 3D Studio */}
        <LaptopExperience />

        {/* Section 3: Varied 5-Category Service Introduction */}
        <ServicesShowcaseSection />

        {/* Section 4 Bridge + Section 5: Hardware Exploration & Live Multi-Device Triage */}
        <HardwareBridgeAndTriageSection />

        {/* Section 6 + Section 8: Direct Enquiry Workflow + Verified Maps Snapshot */}
        <ProcessAndTrustSection />

        {/* Section 7: Physical Workshop Address, Phone Channels & Chennai Areas */}
        <LocationSection />

        {/* Section 9: Accessible Frequently Asked Questions */}
        <FaqSection />

        {/* Section 10: Final Conversion CTA */}
        <FinalCtaSection />
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
