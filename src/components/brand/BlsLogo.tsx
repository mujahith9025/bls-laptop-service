import { BlsMark } from "@/components/brand/BlsMark";
import { cn } from "@/lib/utils";

export type BlsLogoVariant = "horizontal" | "stacked" | "compact" | "icon";
export type BlsLogoTone = "dark" | "light" | "mono";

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
    titleClass: string;
    subtitleClass: string;
    plateClass: string;
  }
> = {
  dark: {
    monogram: "#F4F6FA",
    device: "#F2C924",
    accent: "#0095D9",
    titleClass: "text-ink-light",
    subtitleClass: "text-ink-muted",
    plateClass: "bg-cobalt/25 border-cobalt/60",
  },
  light: {
    monogram: "#0D4A8F",
    device: "#9A7400",
    accent: "#0095D9",
    titleClass: "text-ink-dark",
    subtitleClass: "text-ink-dark-muted",
    plateClass: "bg-cobalt/8 border-cobalt/25",
  },
  mono: {
    monogram: "currentColor",
    device: "currentColor",
    accent: "currentColor",
    titleClass: "text-current",
    subtitleClass: "text-current opacity-75",
    plateClass: "border-current/25 bg-transparent",
  },
};

export function BlsLogo({
  variant = "horizontal",
  tone = "dark",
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
          showDevices={true}
          className="h-8 w-auto"
        />
      </span>
    );
  }

  if (variant === "compact") {
    return (
      <span translate="no" className={cn("inline-flex items-center gap-2.5", className)}>
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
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
          showDevices={true}
          className="h-24 w-auto"
        />
        <span
          className={cn(
            "mt-3 font-display text-sm font-semibold tracking-[0.22em] uppercase",
            colors.titleClass,
          )}
        >
          Laptop · Mobile · Custom PC
        </span>
        <span className={cn("mt-1 font-mono text-[11px] tracking-widest uppercase", colors.subtitleClass)}>
          Old Pallavaram · Chennai
        </span>
      </div>
    );
  }

  // Default: Horizontal lockup
  return (
    <span translate="no" className={cn("inline-flex items-center gap-3", className)}>
      <span className={cn("inline-flex items-center rounded-lg border px-2 py-1", colors.plateClass)}>
        <BlsMark
          monogramColor={colors.monogram}
          deviceColor={colors.device}
          accentColor={colors.accent}
          showDevices={true}
          className="h-7 w-auto"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("whitespace-nowrap font-display text-sm font-bold tracking-tight sm:text-base", colors.titleClass)}>
          BLS Laptop Service
        </span>
        <span className={cn("mt-0.5 hidden font-mono text-[10px] tracking-wider uppercase lg:block", colors.subtitleClass)}>
          Laptop · Desktop · Mobile · Custom PC
        </span>
      </span>
    </span>
  );
}
