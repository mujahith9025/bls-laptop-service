"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface IstStatus {
  isOpen: boolean;
  label: string;
}

function computeIstWorkshopStatus(): IstStatus {
  try {
    const formatter = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    });
    const parts = formatter.formatToParts(new Date());
    const weekday = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
    const hourRaw = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
    const minuteRaw = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
    const hour = hourRaw === 24 ? 0 : hourRaw;
    const totalMinutes = hour * 60 + minuteRaw;

    const isSunday = weekday === "Sun";
    const openMinutes = isSunday ? 10 * 60 + 30 : 10 * 60;
    const closeMinutes = 21 * 60;

    if (totalMinutes >= openMinutes && totalMinutes < closeMinutes) {
      return { isOpen: true, label: "Open Now · Closes 9:00 PM IST" };
    }
    if (totalMinutes < openMinutes) {
      return {
        isOpen: false,
        label: isSunday ? "Opens Today 10:30 AM IST" : "Opens Today 10:00 AM IST",
      };
    }
    const nextOpens = weekday === "Sat" ? "10:30 AM IST Sun" : "10:00 AM IST";
    return { isOpen: false, label: `Closed · Opens ${nextOpens}` };
  } catch {
    return { isOpen: true, label: "Open 7 Days · Until 9:00 PM IST" };
  }
}

interface WorkshopStatusBadgeProps {
  variant?: "pill" | "inline";
  tone?: "auto" | "dark";
  className?: string;
}

export function WorkshopStatusBadge({
  variant = "pill",
  tone = "dark",
  className,
}: WorkshopStatusBadgeProps) {
  const [status, setStatus] = useState<IstStatus | null>(null);

  useEffect(() => {
    const update = () => setStatus(computeIstWorkshopStatus());
    const raf = window.requestAnimationFrame(update);
    const timer = window.setInterval(update, 60_000);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearInterval(timer);
    };
  }, []);

  const displayText = status?.label ?? "Mon–Sat 10 AM · Sun 10:30 AM – 9 PM IST";
  const isOpen = status?.isOpen ?? true;
  const isAuto = tone === "auto";

  if (variant === "inline") {
    return (
      <span
        data-testid="workshop-status-inline"
        className={cn("inline-flex items-center gap-1.5 font-mono text-xs tabular-nums", className)}
      >
        <span
          className={cn(
            "h-2 w-2 shrink-0 rounded-full",
            status === null
              ? isAuto
                ? "bg-brand-link"
                : "bg-cyan-bright"
              : isOpen
                ? isAuto
                  ? "bg-success-ink"
                  : "bg-whatsapp"
                : "bg-warning-ink",
          )}
          aria-hidden="true"
        />
        <span
          className={
            status && isOpen
              ? isAuto
                ? "text-success-ink font-medium"
                : "text-whatsapp"
              : isAuto
                ? "text-ink-muted-ui"
                : "text-ink-muted"
          }
        >
          {displayText}
        </span>
      </span>
    );
  }

  return (
    <span
      data-testid="workshop-status-pill"
      className={cn(
        "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-xs font-medium tabular-nums",
        isAuto
          ? status && !isOpen
            ? "border-warning-ink/30 bg-warning-surface text-warning-ink"
            : "border-success-ink/30 bg-success-surface text-success-ink"
          : status && !isOpen
            ? "border-amber-500/40 bg-amber-500/10 text-amber-300"
            : "border-whatsapp/40 bg-whatsapp/10 text-whatsapp",
        className,
      )}
    >
      <span
        className={cn(
          "h-2 w-2 shrink-0 rounded-full",
          isAuto
            ? status && !isOpen
              ? "bg-warning-ink"
              : "bg-success-ink"
            : status && !isOpen
              ? "bg-amber-400"
              : "bg-whatsapp",
        )}
        aria-hidden="true"
      />
      <span>{displayText}</span>
    </span>
  );
}
