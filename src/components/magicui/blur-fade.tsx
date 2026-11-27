"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useReducedMotion,
  type UseInViewOptions,
} from "motion/react";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  delay?: number;
  offset?: number;
  direction?: "up" | "down" | "left" | "right";
  inView?: boolean;
  inViewMargin?: UseInViewOptions["margin"];
  blur?: string;
}

/**
 * Magic UI BlurFade adapted with explicit prefers-reduced-motion fallback
 * so reduced-motion users see the crisp final state immediately.
 */
export function BlurFade({
  children,
  className,
  duration = 0.22,
  delay = 0,
  offset = 8,
  direction = "up",
  inView = false,
  inViewMargin = "120px 0px",
}: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inViewResult = useInView(ref, { once: true, margin: inViewMargin });
  const prefersReduced = useReducedMotion();
  const isInView = !inView || inViewResult;

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const initialShift =
    direction === "right" || direction === "down" ? -offset : offset;

  return (
    <motion.div
      ref={ref}
      initial={{
        [axis]: initialShift,
        opacity: 0,
      }}
      animate={
        isInView
          ? { [axis]: 0, opacity: 1 }
          : { [axis]: initialShift, opacity: 0 }
      }
      transition={{
        delay: Math.min(delay, 0.14),
        duration,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
