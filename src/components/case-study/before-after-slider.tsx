"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";
import type { BeforeAfterSpec, Locale } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";

export function BeforeAfterSlider({
  spec,
  locale,
}: {
  spec: BeforeAfterSpec;
  locale: Locale;
}) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  function updateFromPointer(clientX: number) {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = Math.max(5, Math.min(95, ((clientX - rect.left) / rect.width) * 100));
    setPosition(Math.round(pct));
  }

  return (
    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-2 pb-4 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-base font-bold text-[var(--ink-primary)]">
            {t(spec.title, locale)}
          </h3>
          <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
            {t(spec.summary, locale)}
          </p>
        </div>
        <span className="font-mono text-xs font-semibold text-[var(--accent)]">
          {position}%
        </span>
      </div>

      {/* Interactive Slider Viewport */}
      <div
        ref={containerRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateFromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons !== 1) return;
          updateFromPointer(e.clientX);
        }}
        className="relative aspect-[16/10] w-full select-none overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-muted)] touch-none"
      >
        {/* After Image (Full Background) */}
        <Image
          src={spec.afterSrc}
          alt={t(spec.afterAlt, locale)}
          width={1200}
          height={750}
          unoptimized={spec.afterSrc.endsWith(".svg")}
          className="h-full w-full object-cover"
        />

        {/* Before Image (Clipped Overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <Image
            src={spec.beforeSrc}
            alt={t(spec.beforeAlt, locale)}
            width={1200}
            height={750}
            unoptimized={spec.beforeSrc.endsWith(".svg")}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Labels */}
        <span className="pointer-events-none absolute top-3 left-3 rounded-lg bg-zinc-950/85 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
          {t(spec.beforeLabel, locale)}
        </span>
        <span className="pointer-events-none absolute top-3 right-3 rounded-lg bg-blue-600/95 px-2.5 py-1 font-mono text-[11px] font-bold text-white">
          {t(spec.afterLabel, locale)}
        </span>

        {/* Divider Line & Handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 w-0.5 bg-[var(--accent)] shadow-[0_0_0_1px_rgba(255,255,255,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="absolute top-1/2 left-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-[var(--accent)] text-white shadow-md">
            <MoveHorizontal className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* Accessible Range Input Fallback (Keyboard & Screen-Reader Friendly per WCAG 2.5.7 Dragging Movements) */}
      <div className="mt-3 flex items-center gap-3">
        <label htmlFor="before-after-range" className="text-xs font-medium text-[var(--ink-muted)]">
          {t(uiCopy.caseStudy.sliderInstruction, locale)}
        </label>
        <input
          id="before-after-range"
          type="range"
          min={5}
          max={95}
          value={position}
          aria-label={t(spec.title, locale)}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="ml-auto h-2 w-40 cursor-pointer accent-[var(--accent)]"
        />
      </div>
    </div>
  );
}
