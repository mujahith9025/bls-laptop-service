import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/lib/seo";

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  tone?: "auto" | "dark" | "light";
}

export function Breadcrumb({ items, tone = "auto" }: BreadcrumbProps) {
  const separatorColor =
    tone === "dark"
      ? "text-ink-muted"
      : tone === "light"
        ? "text-ink-dark-muted"
        : "text-ink-muted-ui";

  const activeColor =
    tone === "dark"
      ? "text-cyan-bright"
      : tone === "light"
        ? "font-semibold text-cobalt"
        : "font-semibold text-brand-link";

  const linkColor =
    tone === "dark"
      ? "text-ink-muted hover:text-ink-light"
      : tone === "light"
        ? "text-ink-dark-muted hover:text-ink-dark"
        : "text-ink-secondary hover:text-ink";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 text-sm">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={`h-3.5 w-3.5 ${separatorColor}`}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span aria-current="page" className={activeColor}>
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={`inline-flex min-h-[36px] items-center rounded px-0.5 transition-colors ${linkColor}`}
                >
                  {item.label}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
