import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "whatsapp"
  | "ghost"
  | "icon";
export type ButtonSize = "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-brand text-white border border-brand hover:bg-brand-hover active:scale-[0.98]",
  secondary:
    "bg-surface text-ink border border-field-border hover:bg-surface-recessed active:scale-[0.98]",
  outline:
    "bg-transparent text-ink border border-field-border hover:bg-surface-recessed active:scale-[0.98]",
  whatsapp:
    "bg-whatsapp-fill text-whatsapp-ink border border-whatsapp-fill hover:bg-whatsapp-hover active:scale-[0.98]",
  ghost:
    "bg-transparent text-ink-secondary border border-transparent hover:text-ink hover:bg-surface-recessed",
  icon:
    "bg-surface text-ink border border-hairline hover:border-field-border hover:bg-surface-recessed active:scale-[0.98]",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  md: "min-h-[44px] px-4 py-2.5 text-sm",
  lg: "min-h-[48px] px-5 py-3 text-[0.9375rem]",
};

const BASE_CLASSES =
  "inline-flex items-center justify-center gap-2 rounded-lg font-sans font-semibold transition-[transform,background-color,border-color,color] duration-150 ease-out cursor-pointer touch-manipulation select-none disabled:opacity-60 disabled:cursor-not-allowed disabled:pointer-events-none";

interface CommonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  children: ReactNode;
  className?: string;
}

export function ActionButton({
  variant = "primary",
  size = "lg",
  loading = false,
  disabled,
  children,
  className,
  type = "button",
  ...rest
}: CommonProps & ButtonHTMLAttributes<HTMLButtonElement>) {
  const isIcon = variant === "icon";
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        isIcon ? "h-11 w-11 p-0" : SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin shrink-0" aria-hidden="true" />}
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
}: Omit<CommonProps, "loading"> & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const isIcon = variant === "icon";
  return (
    <a
      className={cn(
        BASE_CLASSES,
        VARIANT_CLASSES[variant],
        isIcon ? "h-11 w-11 p-0" : SIZE_CLASSES[size],
        className,
      )}
      {...rest}
    >
      {children}
    </a>
  );
}
