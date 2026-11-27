"use client";

import { motion, useScroll, useSpring } from "motion/react";

/**
 * PRD v2.1 §5.2 (1) — Top 2.5px Electric Cyan Scroll-Progress Bar (z-50)
 * GPU-accelerated scaleX transform tracking 0% -> 100% page scroll.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      data-testid="scroll-progress-bar"
      style={{ scaleX }}
      className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-[2.5px] origin-left bg-gradient-to-r from-[#0EA5E9] via-[#38BDF8] to-[#7DD3FC]"
    />
  );
}
