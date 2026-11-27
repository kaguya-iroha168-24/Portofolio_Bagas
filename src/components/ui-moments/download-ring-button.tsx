"use client";

import { useState } from "react";
import { Check, Download } from "lucide-react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { trackEvent, type PortfolioAnalyticsEvent } from "@/lib/analytics";

interface DownloadRingButtonProps {
  href: string;
  fileName: string;
  label: string;
  variant?: "primary" | "secondary" | "compact";
  analyticsEvent?: PortfolioAnalyticsEvent;
  source?: string;
  className?: string;
}

/**
 * UI Moments "Download Ring" inspired feedback on 1-click PDF downloads.
 * Opens/downloads the ATS-friendly selectable PDF immediately in 1 click,
 * while confirming completion with a crisp ring-to-check state transition.
 */
export function DownloadRingButton({
  href,
  fileName,
  label,
  variant = "secondary",
  analyticsEvent = "click_download_cv",
  source = "hero",
  className,
}: DownloadRingButtonProps) {
  const [state, setState] = useState<"idle" | "loading" | "done">("idle");
  const { locale, showToast } = useApp();

  const resolvedHref = `${href}${href.includes("?") ? "&" : "?"}lang=${locale}`;

  function handleClick() {
    trackEvent(analyticsEvent, { source, locale, fileName });
    setState("loading");
    window.setTimeout(() => {
      setState("done");
      showToast(
        locale === "id"
          ? `Mengunduh ${fileName}`
          : `Downloading ${fileName}`
      );
    }, 320);
    window.setTimeout(() => {
      setState("idle");
    }, 2200);
  }

  return (
    <a
      href={resolvedHref}
      download={fileName}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className={cn(
        "inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:scale-[0.98]",
        variant === "primary" &&
          "bg-[var(--accent)] px-5 py-2.5 text-sm text-[var(--on-accent)] shadow-sm hover:bg-[var(--accent-hover)]",
        variant === "secondary" &&
          "border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-sm text-[var(--ink-primary)] hover:border-[var(--ink-primary)]",
        variant === "compact" &&
          "border border-[var(--accent)] bg-[var(--accent)] px-3.5 py-2 text-xs text-[var(--on-accent)] hover:bg-[var(--accent-hover)]",
        className
      )}
    >
      <span className="relative grid h-4 w-4 place-items-center" aria-hidden="true">
        {state === "idle" && <Download className="h-4 w-4" />}
        {state === "loading" && (
          <svg viewBox="0 0 24 24" className="h-4 w-4 -rotate-90 animate-spin">
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeOpacity="0.25"
            />
            <circle
              cx="12"
              cy="12"
              r="9"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeDasharray="40 20"
              strokeLinecap="round"
            />
          </svg>
        )}
        {state === "done" && <Check className="h-4 w-4" />}
      </span>
      <span>{label}</span>
    </a>
  );
}
