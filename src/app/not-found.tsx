import Link from "next/link";
import { ArrowLeft, MessageCircle, Wrench } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ActionLink } from "@/components/ui/Button";
import { buildWhatsAppUrl } from "@/lib/contact";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata = {
  ...buildRouteMetadata({
    title: "Page Not Found | BLS Laptop Service",
    description:
      "The page you requested could not be found. Browse BLS Laptop Service categories or message our Old Pallavaram workshop directly.",
    path: "/404",
  }),
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-canvas text-ink">
      <SiteHeader />

      <main
        id="main-content"
        data-testid="not-found-page"
        className="flex flex-1 items-center py-16 sm:py-24"
      >
        <Container>
          <div className="mx-auto max-w-xl rounded-2xl border border-hairline bg-surface p-7 shadow-[var(--shadow-card)] sm:p-10">
            <div className="font-mono text-xs text-brand-link uppercase">Error 404</div>
            <h1 className="mt-2 font-display text-3xl font-bold text-ink sm:text-4xl">
              Page not found.
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
              That page may have moved or no longer exists. Explore our device repair &amp; custom PC
              services below or reach us directly on WhatsApp.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                href="/"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-brand px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Homepage</span>
              </Link>
              <Link
                href="/services"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-field-border bg-canvas px-5 py-3 text-sm font-semibold text-ink transition-colors hover:bg-surface-recessed"
              >
                <Wrench className="h-4 w-4 text-brand-link" aria-hidden="true" />
                <span>All Services</span>
              </Link>
              <ActionLink
                href={buildWhatsAppUrl({
                  deviceCategory: "General Enquiry",
                  issueSummary: "Service assistance",
                })}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="lg"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp BLS</span>
              </ActionLink>
            </div>
          </div>
        </Container>
      </main>

      <SiteFooter />
      <MobileActionBar />
    </div>
  );
}
