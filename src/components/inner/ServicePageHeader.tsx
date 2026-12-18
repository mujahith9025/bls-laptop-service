import Link from "next/link";
import type { ReactNode } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ActionLink } from "@/components/ui/Button";
import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import type { BreadcrumbItem } from "@/lib/seo";

interface ServicePageHeaderProps {
  breadcrumbs: readonly BreadcrumbItem[];
  eyebrow: string;
  title: string;
  description: string;
  whatsappCategory: string;
  whatsappIssue?: string;
  primaryCtaLabel?: string;
  secondaryAction?: {
    href: string;
    label: string;
  };
  visual?: ReactNode;
  centered?: boolean;
}

export function ServicePageHeader({
  breadcrumbs,
  eyebrow,
  title,
  description,
  whatsappCategory,
  whatsappIssue,
  primaryCtaLabel = "Chat on WhatsApp",
  secondaryAction,
  visual,
  centered = false,
}: ServicePageHeaderProps) {
  const whatsappHref = buildWhatsAppUrl({
    deviceCategory: whatsappCategory,
    issueSummary: whatsappIssue,
  });

  return (
    <section className="border-b border-hairline bg-canvas py-12 sm:py-16 lg:py-20">
      <Container>
        {centered ? (
          <div className="mx-auto max-w-3xl text-center">
            <div className="flex justify-center">
              <Breadcrumb items={breadcrumbs} tone="auto" />
            </div>
            <TechnicalLabel tone="auto">{eyebrow}</TechnicalLabel>
            <h1 className="mt-4 font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.75rem] lg:text-[3rem]">
              {title}
            </h1>
            <p className="mx-auto mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
              {description}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <ActionLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
                data-testid="service-whatsapp-cta"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>{primaryCtaLabel}</span>
              </ActionLink>
              {secondaryAction ? (
                <Link
                  href={secondaryAction.href}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-field-border bg-surface px-5 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-surface-recessed"
                >
                  {secondaryAction.label}
                </Link>
              ) : (
                <ActionLink href={getPhoneHref(false)} variant="secondary" size="lg">
                  <Phone className="h-4 w-4 text-brand-link" aria-hidden="true" />
                  <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
                </ActionLink>
              )}
            </div>
            {visual && <div className="mt-9">{visual}</div>}
          </div>
        ) : (
          <div>
            <Breadcrumb items={breadcrumbs} tone="auto" />
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
              <div className={visual ? "lg:col-span-6" : "lg:col-span-8"}>
                <TechnicalLabel tone="auto">{eyebrow}</TechnicalLabel>
                <h1 className="mt-4 max-w-[18ch] font-display text-[2rem] font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-[2.625rem] lg:text-[3rem]">
                  {title}
                </h1>
                <p className="mt-4 max-w-[54ch] text-base leading-relaxed text-ink-secondary sm:text-[1.0625rem]">
                  {description}
                </p>

                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <ActionLink
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    variant="whatsapp"
                    size="lg"
                    data-testid="service-whatsapp-cta"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{primaryCtaLabel}</span>
                  </ActionLink>
                  {secondaryAction ? (
                    <Link
                      href={secondaryAction.href}
                      className="inline-flex min-h-[48px] items-center justify-center rounded-lg border border-field-border bg-surface px-5 py-3 text-[0.9375rem] font-semibold text-ink transition-colors hover:bg-surface-recessed"
                    >
                      {secondaryAction.label}
                    </Link>
                  ) : (
                    <ActionLink href={getPhoneHref(false)} variant="secondary" size="lg">
                      <Phone className="h-4 w-4 text-brand-link" aria-hidden="true" />
                      <span>Call {BUSINESS.contacts.primary.displayNumber}</span>
                    </ActionLink>
                  )}
                </div>
              </div>

              {visual && <div className="lg:col-span-6">{visual}</div>}
            </div>
          </div>
        )}
      </Container>
    </section>
  );
}
