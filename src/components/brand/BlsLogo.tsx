import { BlsMark } from "@/components/brand/BlsMark";
import { cn } from "@/lib/utils";

export type BlsLogoVariant = "horizontal" | "stacked" | "compact" | "icon";
export type BlsLogoTone = "auto" | "dark" | "light" | "mono";

interface BlsLogoProps {
  variant?: BlsLogoVariant;
  tone?: BlsLogoTone;
  className?: string;
}

const TONE_MAP: Record<
  BlsLogoTone,
  {
    monogram: string;
    device: string;
    accent: string;
    cutoutFill: string;
    titleClass: string;
    subtitleClass: string;
    plateClass: string;
  }
> = {
  auto: {
    monogram: "var(--color-text-primary)",
    device: "var(--color-accent-gold)",
    accent: "var(--color-accent-signal)",
    cutoutFill: "var(--color-surface)",
    titleClass: "text-ink",
    subtitleClass: "text-ink-muted-ui",
    plateClass: "bg-surface border-hairline",
  },
  dark: {
    monogram: "var(--raw-obsidian-text-100)",
    device: "var(--raw-gold-400)",
    accent: "var(--raw-cyan-400)",
    cutoutFill: "var(--raw-obsidian-900)",
    titleClass: "text-white",
    subtitleClass: "text-[#B8C5D8]",
    plateClass: "bg-white/5 border-white/15",
  },
  light: {
    monogram: "var(--raw-navy-900)",
    device: "var(--raw-gold-700)",
    accent: "var(--raw-cobalt-600)",
    cutoutFill: "var(--raw-alabaster-50)",
    titleClass: "text-[#182235]",
    subtitleClass: "text-[#525D70]",
    plateClass: "bg-white border-[#DFDBD2]",
  },
  mono: {
    monogram: "currentColor",
    device: "currentColor",
    accent: "currentColor",
    cutoutFill: "var(--color-surface)",
    titleClass: "text-current",
    subtitleClass: "text-current opacity-80",
    plateClass: "border-current/25 bg-transparent",
  },
};

export function BlsLogo({
  variant = "horizontal",
  tone = "auto",
  className,
}: BlsLogoProps) {
  const colors = TONE_MAP[tone];

  if (variant === "icon") {
    return (
      <span
        translate="no"
        className={cn(
          "inline-flex items-center justify-center rounded-lg border p-1.5",
          colors.plateClass,
          className,
        )}
      >
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
          cutoutFill={colors.cutoutFill}
          showDevices={true}
          className="h-8 w-auto"
        />
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <span translate="no" className={cn("inline-flex items-center gap-2", className)}>
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
          cutoutFill={colors.cutoutFill}
          showDevices={false}
          className="h-6 w-auto"
        />
        <span
          className={cn(
            "font-display text-xs font-semibold tracking-wider uppercase",
            colors.subtitleClass,
          )}
        >
          Service
        </span>
      </span>
    );
  }

  if (variant === "stacked") {
    return (
      <div
        translate="no"
        className={cn(
          "inline-flex flex-col items-center rounded-2xl border px-6 py-5 text-center",
          colors.plateClass,
          className,
        )}
      >
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
          cutoutFill={colors.cutoutFill}
          showDevices={true}
          className="h-20 w-auto"
        />
        <span
          className={cn(
            "mt-3 font-display text-sm font-semibold tracking-wide",
            colors.titleClass,
          )}
        >
          BLS Laptop Service
        </span>
        <span className={cn("mt-1 font-mono text-xs", colors.subtitleClass)}>
          Old Pallavaram, Chennai
        </span>
      </div>
    );
  }

  return (
    <span translate="no" className={cn("inline-flex items-center gap-2.5", className)}>
      <span className={cn("inline-flex items-center rounded-lg border px-2 py-1", colors.plateClass)}>
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
          cutoutFill={colors.cutoutFill}
          showDevices={true}
          className="h-7 w-auto"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display text-sm font-bold tracking-tight sm:text-base",
            colors.titleClass,
          )}
        >
          BLS Laptop Service
        </span>
        <span className={cn("mt-0.5 hidden text-xs font-medium xl:block", colors.subtitleClass)}>
          The Modern Precision Studio
        </span>
      </span>
    </span>
  );
}
