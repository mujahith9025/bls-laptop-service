"use client";

import { Moon, Sun } from "lucide-react";
import { useStudioTheme } from "@/components/theme/ThemeProvider";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  variant?: "icon" | "labeled";
  className?: string;
  testId?: string;
}

export function ThemeToggle({
  variant = "icon",
  className,
  testId = "theme-toggle",
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useStudioTheme();
  const isDark = theme === "dark";
  const accessibleLabel = isDark ? "Switch to light mode" : "Switch to dark mode";

  if (variant === "labeled") {
    return (
      <button
        type="button"
        onClick={toggleTheme}
        aria-pressed={isDark}
        aria-label={accessibleLabel}
        data-testid={testId}
        className={cn(
          "inline-flex min-h-[44px] w-full items-center justify-between rounded-lg border border-hairline bg-surface-recessed px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-field-border cursor-pointer touch-manipulation",
          className,
        )}
      >
        <span>Appearance</span>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-link">
          {isDark ? (
            <>
              <Moon className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Dark Mode</span>
            </>
          ) : (
            <>
              <Sun className="h-4 w-4 text-gold-text" aria-hidden="true" />
              <span>Light Mode</span>
            </>
          )}
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-pressed={isDark}
      aria-label={accessibleLabel}
      title={accessibleLabel}
      data-testid={testId}
      className={cn(
        "inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-ink transition-colors hover:border-field-border hover:bg-surface-recessed cursor-pointer touch-manipulation",
        className,
      )}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-gold" aria-hidden="true" />
      ) : (
        <Moon className="h-4 w-4 text-ink" aria-hidden="true" />
      )}
    </button>
  );
}
