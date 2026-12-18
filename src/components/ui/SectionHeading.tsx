import { TechnicalLabel } from "@/components/ui/TechnicalLabel";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  headingId?: string;
  label?: string;
  title: string;
  description?: string;
  tone?: "auto" | "dark" | "light";
  align?: "left" | "center";
  headingAs?: "h2" | "h3";
  className?: string;
}

export function SectionHeading({
  headingId,
  label,
  title,
  description,
  tone = "auto",
  align = "left",
  headingAs = "h2",
  className,
}: SectionHeadingProps) {
  const HeadingTag = headingAs;

  const headingColor =
    tone === "dark"
      ? "text-ink-light"
      : tone === "light"
        ? "text-ink-dark"
        : "text-ink";

  const bodyColor =
    tone === "dark"
      ? "text-ink-muted"
      : tone === "light"
        ? "text-ink-dark-muted"
        : "text-ink-secondary";

  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {label && <TechnicalLabel tone={tone}>{label}</TechnicalLabel>}
      <HeadingTag
        id={headingId}
        className={cn(
          "mt-3 font-display text-[1.625rem] font-semibold leading-[1.14] tracking-[-0.02em] sm:text-3xl lg:text-[2.25rem]",
          headingColor,
        )}
      >
        {title}
      </HeadingTag>
      {description && (
        <p
          className={cn(
            "mt-3 text-[0.9375rem] leading-relaxed sm:text-base",
            align === "center" && "mx-auto max-w-[54ch]",
            bodyColor,
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
