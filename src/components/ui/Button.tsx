import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "whatsapp" | "ghost";
type ButtonSize = "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-cobalt-action text-white border border-cobalt-hover/60 hover:bg-cobalt-hover active:scale-[0.98]",
  secondary:
    "bg-slate-deep text-ink-light border border-border-dark hover:border-cyan-bright/70 hover:bg-charcoal-elevated active:scale-[0.98]",
  whatsapp:
    "bg-whatsapp text-obsidian font-semibold border border-whatsapp hover:brightness-105 active:scale-[0.98]",
  ghost:
    "bg-transparent text-ink-muted border border-transparent hover:text-ink-light hover:bg-charcoal-elevated/60",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-4 py-2.5 text-sm",
  lg: "min-h-[48px] px-5 py-3 text-[0.9375rem]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-lg font-sans font-semibold transition-[transform,background-color,border-color,color,filter] duration-200 ease-out cursor-pointer touch-manipulation select-none";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
  className?: string;
}

export function ActionButton({
  variant = "primary",
  size = "lg",
  children,
  className,
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type={type}
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </button>
  );
}

export function ActionLink({
  variant = "primary",
  size = "lg",
  children,
  className,
  ...rest
}: CommonProps & AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a
      className={cn(BASE_CLASSES, VARIANT_CLASSES[variant], SIZE_CLASSES[size], className)}
      {...rest}
    >
      {children}
    </a>
  );
}
