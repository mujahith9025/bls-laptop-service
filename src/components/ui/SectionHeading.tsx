import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  headingId?: string;
  label?: string;
  title: string;
  description?: string;
  tone?: "dark" | "light";
  className?: string;
}

export function SectionHeading({
  headingId,
  label,
  title,
  description,
  tone = "dark",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-2xl", className)}>
      {label && <TechnicalLabel tone={tone}>{label}</TechnicalLabel>}
      <h2
        id={headingId}
        className={cn(
          "mt-3 font-display text-[1.625rem] font-semibold leading-[1.14] tracking-[-0.02em] sm:text-3xl lg:text-[2.625rem]",
          tone === "dark" ? "text-ink-light" : "text-ink-dark",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-3 text-[0.9375rem] leading-relaxed sm:text-base",
            tone === "dark" ? "text-ink-muted" : "text-ink-dark-muted",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
