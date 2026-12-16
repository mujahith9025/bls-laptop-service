"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from "lucide-react";
import { BlsLogo } from "@/components/brand/BlsLogo";
import { Container } from "@/components/layout/Container";
import { ActionLink } from "@/components/ui/Button";
import { BUSINESS } from "@/data/business";
import { buildWhatsAppUrl, getPhoneHref } from "@/lib/contact";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { href: "/", label: "Home", matchExact: true },
  { href: "/services", label: "Services", matchPrefix: "/services" },
  { href: "/about", label: "About BLS", matchExact: true },
  { href: "/#how-it-works", label: "How It Works", matchExact: false },
  { href: "/contact", label: "Contact", matchExact: true },
] as const;

export function SiteHeader() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
    <header className="sticky top-0 z-50 border-b border-border-dark bg-obsidian/92 backdrop-blur-md">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4 lg:h-[72px]">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center"
            onClick={() => setMenuOpen(false)}
          >
            <span className="hidden sm:inline-flex">
              <BlsLogo variant="horizontal" tone="dark" />
            </span>
            <span className="inline-flex sm:hidden">
              <span className="sr-only">BLS Laptop </span>
              <BlsLogo variant="compact" tone="dark" />
            </span>
          </Link>

          {/* Desktop & Tablet Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-3 md:flex lg:gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-md px-2 py-1.5 text-sm font-medium transition-colors",
                    active
                      ? "text-cyan-bright"
                      : "text-ink-muted hover:text-ink-light",
                  )}
                >
                  {item.label}
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2 -bottom-[1px] h-[2px] rounded-full bg-cyan-bright"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary CTA + Mobile Controls */}
          <div className="flex items-center gap-2">
            <div className="hidden md:flex md:items-center md:gap-2">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="header-whatsapp-cta"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-whatsapp/45 bg-whatsapp/10 px-3.5 py-2 text-sm font-semibold text-whatsapp transition-colors hover:bg-whatsapp/20"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span className="hidden lg:inline">WhatsApp</span>
              </a>
              <Link
                href="/contact"
                data-testid="header-enquire-cta"
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-cobalt-hover/60 bg-cobalt-action px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cobalt-hover"
              >
                <span>Enquire / Visit</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            <a
              href={primaryTel}
              aria-label={`Call ${BUSINESS.contacts.primary.displayNumber}`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-dark bg-slate-deep text-ink-light transition-colors hover:border-cyan-bright md:hidden"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-drawer"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              data-testid="mobile-menu-toggle"
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-border-dark bg-slate-deep text-ink-light transition-colors hover:border-cyan-bright md:hidden cursor-pointer"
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
        <div
          id="mobile-nav-drawer"
          data-testid="mobile-nav-drawer"
          className="max-h-[calc(100svh-64px)] overflow-y-auto border-t border-border-dark bg-obsidian px-5 py-5 md:hidden overscroll-contain"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const active = isItemActive(item);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center justify-between rounded-lg border px-3 text-base font-medium",
                    active
                      ? "border-cyan-bright/50 bg-slate-deep text-cyan-bright"
                      : "border-transparent text-ink-light hover:border-border-dark hover:bg-slate-deep",
                  )}
                >
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 border-t border-border-dark pt-4">
            <div className="mb-2 font-mono text-[11px] tracking-wider text-ink-muted uppercase">
              Service Categories
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {BUSINESS.serviceCategories.map((cat, idx) => (
                <Link
                  key={cat.id}
                  href={cat.routeHref}
                  onClick={() => setMenuOpen(false)}
                  className={cn(
                    "flex min-h-[44px] items-center rounded-md border border-border-dark bg-slate-deep/70 px-3 text-xs font-medium text-ink-light hover:border-cyan-bright/50",
                    idx === BUSINESS.serviceCategories.length - 1 &&
                      BUSINESS.serviceCategories.length % 2 === 1 &&
                      "col-span-2",
                  )}
                >
                  {cat.title}
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5 border-t border-border-dark pt-4">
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
      )}
    </header>
  );
}
