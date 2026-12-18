import { Container } from "@/components/layout/Container";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BLS_FAQS } from "@/data/faq";

export function HomeFAQ() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      data-testid="section-faq"
      className="border-b border-hairline bg-canvas py-14 sm:py-20"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              headingId="faq-heading"
              tone="auto"
              label="Quick Answers"
              title="Common questions."
              description="Everything you need to know about our devices covered, hours, location, and check-in process."
            />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={BLS_FAQS} tone="auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
