"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BlsLogo } from "@/components/brand/BlsLogo";
import { Container } from "@/components/layout/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { ActionLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home", matchExact: true },
  { href: "/services", label: "Services", matchPrefix: "/services" },
  { href: "/about", label: "About", matchExact: true },
  { href: "/#how-it-works", label: "How It Works", matchExact: false },
  { href: "/contact", label: "Contact", matchExact: true },
] as const;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);
  const firstDrawerLinkRef = useRef<HTMLAnchorElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (menuOpen) {
      wasOpenRef.current = true;
      const frame = window.requestAnimationFrame(() => {
        firstDrawerLinkRef.current?.focus();
      });
      const onKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setMenuOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => {
        window.cancelAnimationFrame(frame);
        window.removeEventListener("keydown", onKeyDown);
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      toggleBtnRef.current?.focus();
    }
  }, [menuOpen]);

  const whatsappHref = buildWhatsAppUrl();
  const primaryTel = getPhoneHref(false);

  const isItemActive = (item: (typeof NAV_ITEMS)[number]) => {
    if ("matchPrefix" in item && item.matchPrefix) {
      return pathname === item.matchPrefix || pathname.startsWith(`${item.matchPrefix}/`);
    }
    if ("matchExact" in item && item.matchExact) {
      return pathname === item.href;
    }
    return false;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-surface-nav backdrop-blur-md">
      <Container className="md:px-6 lg:px-12">
        <div className="flex h-16 items-center justify-between gap-2 md:h-[72px] lg:gap-4">
          <Link
            href="/"
            className="inline-flex min-h-[44px] shrink-0 items-center rounded-lg"
            onClick={() => setMenuOpen(false)}
          >
            <span className="hidden lg:inline-flex">
              <BlsLogo variant="horizontal" tone="auto" />
            </span>
            <span className="hidden sm:inline-flex lg:hidden">
              <BlsLogo variant="compact" tone="auto" />
            </span>
            <span className="inline-flex sm:hidden">
              <span className="sr-only">BLS Laptop </span>
              <BlsLogo variant="compact" tone="auto" />
            </span>
          </Link>

          {/* Desktop & Tablet Navigation (fits single-row 768px -> 1440px+ without clipping) */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-0.5 md:flex lg:gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center whitespace-nowrap rounded-md px-2 py-1.5 text-[13px] font-medium transition-colors lg:px-2.5 lg:text-sm",
                    active
                      ? "text-brand-link font-semibold"
                      : "text-ink-secondary hover:text-ink",
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 bottom-1 h-[2px] rounded-full bg-brand-link"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Controls: Theme Toggle + CTAs + Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle variant="icon" testId="header-theme-toggle" />

            <div className="hidden md:flex md:items-center md:gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="header-whatsapp-cta"
                className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-whatsapp-fill px-3 py-2 text-xs font-semibold text-whatsapp-ink transition-colors hover:bg-whatsapp-hover lg:px-3.5 lg:text-sm"
              >
                <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <Link
                href="/contact"
                data-testid="header-enquire-cta"
                className="hidden min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover lg:inline-flex"
              >
                <span>Contact / Visit</span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </Link>
            </div>

            <a
              href={primaryTel}
              aria-label={`Call ${BUSINESS.contacts.primary.displayNumber}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:border-field-border md:hidden"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              data-testid="mobile-menu-toggle"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:border-field-border md:hidden cursor-pointer"
            >
              {menuOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-x-0 top-16 bottom-0 z-40 bg-black/40 md:hidden"
          />
          <div
            id="mobile-nav-drawer"
            role="dialog"
            aria-label="Mobile navigation drawer"
            data-testid="mobile-nav-drawer"
            className="relative z-50 max-h-[calc(100svh-64px)] overflow-y-auto border-t border-hairline bg-canvas px-5 py-5 shadow-lg md:hidden overscroll-contain"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => {
                const active = isItemActive(item);
                return (
                  <Link
                    key={item.href}
                    ref={idx === 0 ? firstDrawerLinkRef : undefined}
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-[44px] items-center justify-between rounded-lg border px-3.5 text-base font-medium transition-colors",
                      active
                        ? "border-brand-link bg-surface text-brand-link font-semibold"
                        : "border-transparent text-ink hover:border-hairline hover:bg-surface",
                    )}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Symmetrical 1-column service category links — zero orphan half-width tiles */}
            <div className="mt-4 border-t border-hairline pt-4">
              <div className="mb-2 text-xs font-semibold tracking-wider text-ink-muted-ui uppercase">
                Services
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {BUSINESS.serviceCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    href={cat.routeHref}
                    onClick={() => setMenuOpen(false)}
                    className="flex min-h-[44px] items-center justify-between rounded-lg border border-hairline bg-surface px-3.5 text-sm font-medium text-ink transition-colors hover:border-field-border"
                  >
                    <span>{cat.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-ink-secondary" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="mt-4 border-t border-hairline pt-4">
              <ThemeToggle variant="labeled" testId="drawer-theme-toggle" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <ActionLink
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                variant="whatsapp"
                size="md"
                onClick={() => setMenuOpen(false)}
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </ActionLink>
              <ActionLink
                href={primaryTel}
                variant="secondary"
                size="md"
                onClick={() => setMenuOpen(false)}
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                <span>Call Now</span>
              </ActionLink>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
