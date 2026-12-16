import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface TechnicalLabelProps {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}

export function TechnicalLabel({
  children,
  tone = "dark",
  className,
}: TechnicalLabelProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-md border px-2.5 py-1 font-mono text-xs font-medium",
        tone === "dark"
          ? "border-border-dark bg-slate-deep/90 text-cyan-bright"
          : "border-border-light bg-surface-white text-cobalt",
        className,
      )}
    >
      {children}
    </span>
  );
}
