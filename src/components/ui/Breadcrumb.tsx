import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/lib/seo";

interface BreadcrumbProps {
  items: readonly BreadcrumbItem[];
  tone?: "dark" | "light";
}

export function Breadcrumb({ items, tone = "dark" }: BreadcrumbProps) {
  const isDark = tone === "dark";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.href} className="inline-flex items-center gap-1.5">
              {idx > 0 && (
                <ChevronRight
                  className={isDark ? "h-3.5 w-3.5 text-ink-muted" : "h-3.5 w-3.5 text-ink-dark-muted"}
                  aria-hidden="true"
                />
              )}
              {isLast ? (
                <span
                  aria-current="page"
                  className={isDark ? "text-cyan-bright" : "font-medium text-cobalt"}
                >
                  {item.label}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className={
                    isDark
                      ? "text-ink-muted hover:text-ink-light"
                      : "text-ink-dark-muted hover:text-ink-dark"
                  }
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
