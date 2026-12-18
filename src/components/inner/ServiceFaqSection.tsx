import { Container } from "@/components/layout/Container";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { FaqItem } from "@/types/business";

interface ServiceFaqSectionProps {
  headingId?: string;
  title?: string;
  description?: string;
  items: readonly FaqItem[];
}

export function ServiceFaqSection({
  headingId = "service-faq-heading",
  title = "Common questions.",
  description = "Clear answers grounded in our confirmed workshop capabilities.",
  items,
}: ServiceFaqSectionProps) {
  return (
    <section
      aria-labelledby={headingId}
      className="border-b border-hairline bg-canvas py-12 sm:py-16"
    >
      <Container>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <SectionHeading
              headingId={headingId}
              tone="auto"
              label="FAQ"
              title={title}
              description={description}
            />
          </div>
          <div className="lg:col-span-8">
            <FaqAccordion items={items} tone="auto" />
          </div>
        </div>
      </Container>
    </section>
  );
}
