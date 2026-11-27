"use client";

import { useEffect, useRef } from "react";
import {
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

interface NumberTickerProps {
  value: number;
  prefix?: string;
  suffix?: string;
  decimalPlaces?: number;
  delay?: number;
  className?: string;
}

/**
 * Magic UI NumberTicker enhanced for ATS/SEO SSR readability:
 * renders the final formatted metric on initial HTML so crawlers and
 * reduced-motion users always see exact real figures, then animates smoothly in view.
 */
export function NumberTicker({
  value,
  prefix = "",
  suffix = "",
  decimalPlaces = 0,
  delay = 0,
  className,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReduced = useReducedMotion();
  const isInView = useInView(ref, { once: true, margin: "-20px" });
  const hasAnimated = useRef(false);

  const motionValue = useMotionValue(value);
  const springValue = useSpring(motionValue, {
    damping: 42,
    stiffness: 160,
  });

  const formatNum = (n: number) =>
    `${prefix}${Intl.NumberFormat("en-US", {
      minimumFractionDigits: decimalPlaces,
      maximumFractionDigits: decimalPlaces,
    }).format(Number(n.toFixed(decimalPlaces)))}${suffix}`;

  useEffect(() => {
    if (prefersReduced || !isInView || hasAnimated.current) return;
    hasAnimated.current = true;
    const startFrom = value > 10 ? Math.floor(value * 0.65) : 0;
    motionValue.jump(startFrom);
    const timer = window.setTimeout(() => {
      motionValue.set(value);
    }, delay * 1000);
    return () => window.clearTimeout(timer);
  }, [isInView, prefersReduced, motionValue, value, delay]);

  useEffect(() => {
    if (prefersReduced) return;
    return springValue.on("change", (latest) => {
      if (ref.current) {
        ref.current.textContent = formatNum(latest);
      }
    });
  }, [springValue, prefersReduced, prefix, suffix, decimalPlaces]);

  return (
    <span ref={ref} className={cn("inline-block tabular-nums", className)}>
      {formatNum(value)}
    </span>
  );
}
