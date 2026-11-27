"use client";

import React, { useRef } from "react";
import { cn } from "@/lib/utils";

interface SpotlightCardProps {
  children: React.ReactNode;
  className?: string;
  tilt?: boolean;
  as?: "div" | "article";
}

/**
 * PRD v2.1 §5.2 (5 & 6) — Mouse-Tracking Spotlight Glass Card + Optional 3D Micro-Tilt (±5.5deg)
 * Uses direct DOM CSS variables (--mx, --my) & transform for 60 FPS with ZERO React re-renders.
 */
export function SpotlightCard({
  children,
  className,
  tilt = false,
  as: Tag = "div",
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);

  function handlePointerMove(e: React.PointerEvent<HTMLElement>) {
    if (e.pointerType === "touch") return;
    const el = ref.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);

    if (tilt && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const nx = x / Math.max(rect.width, 1) - 0.5;
      const ny = y / Math.max(rect.height, 1) - 0.5;
      const rotateY = (nx * 11).toFixed(2); // max ±5.5 deg
      const rotateX = (-ny * 11).toFixed(2);
      el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(0)`;
    }
  }

  function handlePointerLeave() {
    const el = ref.current;
    if (!el) return;
    if (tilt) {
      el.style.transform = "";
    }
  }

  return (
    <Tag
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={cn(
        "spotlight-card relative rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-glass-surface)] backdrop-blur-md transition-[border-color,background-color,transform,box-shadow] duration-200 ease-out hover:border-[#0EA5E9]/40",
        tilt && "will-change-transform",
        className
      )}
    >
      {children}
    </Tag>
  );
}
