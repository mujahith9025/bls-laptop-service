import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TechnicalLabelProps {
  children: ReactNode;
  tone?: "auto" | "dark" | "light";
  className?: string;
}

export function TechnicalLabel({
  children,
  tone = "auto",
  className,
}: TechnicalLabelProps) {
  const toneClasses =
    tone === "dark"
      ? "border-border-dark bg-slate-deep/90 text-cyan-bright"
      : tone === "light"
        ? "border-border-light bg-surface-white text-cobalt"
        : "border-hairline bg-surface-recessed text-brand-link";

  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold tracking-wide",
        toneClasses,
        className,
      )}
    >
      {children}
    </span>
  );
}
