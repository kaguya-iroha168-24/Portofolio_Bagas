"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { trackEvent } from "@/lib/analytics";

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  className?: string;
  showAddress?: boolean;
}

/**
 * UI Moments "Copy Button" micro-interaction:
 * - Animated clipboard -> checkmark SVG stroke draw
 * - Vertical spring text swap
 * - Global accessible toast + aria-live confirmation
 * - Zero dependency on OS mailto: handlers
 */
export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  className,
  showAddress = true,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);
  const { showToast } = useApp();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    showToast(`${copiedLabel} (${email})`);
    trackEvent("click_copy_email", { email });
    window.setTimeout(() => setCopied(false), 2200);
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      data-done={copied ? "true" : "false"}
      aria-label={`${label}: ${email}`}
      className={cn(
        "group inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all duration-200 active:scale-[0.97]",
        copied
          ? "border-emerald-600/40 bg-emerald-50 text-emerald-800 dark:border-emerald-400/40 dark:bg-emerald-950/50 dark:text-emerald-300"
          : "border-[var(--border-strong)] bg-[var(--bg-card)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]",
        className
      )}
    >
      <span className="relative grid h-[18px] w-[18px] shrink-0 place-items-center" aria-hidden="true">
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={1.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "col-start-1 row-start-1 h-[18px] w-[18px] transition-all duration-300",
            copied ? "scale-50 opacity-0" : "scale-100 opacity-100"
          )}
        >
          <rect x="6.5" y="6.5" width="10" height="10" rx="2.5" />
          <path d="M13.5 6.5V5a1.5 1.5 0 0 0-1.5-1.5H5A1.5 1.5 0 0 0 3.5 5v7A1.5 1.5 0 0 0 5 13.5h1.5" />
        </svg>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.2}
          strokeLinecap="round"
          strokeLinejoin="round"
          className="col-start-1 row-start-1 h-[18px] w-[18px]"
        >
          <path
            d="M4.5 10.5l3.5 3.5 7.5-8"
            style={{
              strokeDasharray: 18,
              strokeDashoffset: copied ? 0 : 18,
              transition: "stroke-dashoffset 0.32s cubic-bezier(0.16, 1, 0.3, 1) 0.08s",
            }}
          />
        </svg>
      </span>
      <span className="ui-swap text-left">
        <span>{showAddress ? `${label} · ${email}` : label}</span>
        <span aria-hidden={!copied}>{copiedLabel}</span>
      </span>
    </button>
  );
}
