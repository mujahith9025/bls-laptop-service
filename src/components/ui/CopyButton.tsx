"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel?: string;
  tone?: "dark" | "light";
  className?: string;
  testId?: string;
}

export function CopyButton({
  text,
  label,
  copiedLabel = "Copied",
  tone = "dark",
  className,
  testId,
}: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-testid={testId}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer touch-manipulation",
        tone === "dark"
          ? "border-border-dark bg-obsidian text-ink-light hover:border-cyan-bright/60"
          : "border-border-light bg-surface-white text-ink-dark hover:border-cobalt",
        className,
      )}
    >
      {copied ? (
        <Check className="h-4 w-4 text-whatsapp" aria-hidden="true" />
      ) : (
        <Copy className="h-4 w-4" aria-hidden="true" />
      )}
      <span>{copied ? copiedLabel : label}</span>
      <span className="sr-only" aria-live="polite">
        {copied ? copiedLabel : ""}
      </span>
    </button>
  );
}
