"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface MagneticWrapProps {
  children: React.ReactNode;
  className?: string;
  strength?: number; // 0.10 - 0.15 subtle pull per PRD v2.1 §5.2 (4)
}

/**
 * PRD v2.1 §5.2 (4) — Magnetic Pill CTA wrapper
 * Gently follows cursor within 10-15% offset (max ~8px) and springs back on leave.
 * Auto-disabled on touch devices & prefers-reduced-motion.
 */
export function MagneticWrap({
  children,
  className,
  strength = 0.14,
}: MagneticWrapProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "touch") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    const clampedX = Math.max(-8, Math.min(8, dx));
    const clampedY = Math.max(-6, Math.min(6, dy));
    el.style.transform = `translate3d(${clampedX.toFixed(1)}px, ${clampedY.toFixed(1)}px, 0)`;
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "inline-flex transition-transform duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform",
        className
      )}
    >
      {children}
    </div>
  );
}
