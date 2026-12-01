import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const SESSION_KEY = "bagas_preloader_seen_v1";

/**
 * Act 0: Cinematic Numeric Preloader (0% -> 100%, max 1100ms, 1x per session)
 * Includes immediate "Skip" escape hatch per PRDPortofolio.md §2.3 #6.
 */
export function Preloader() {
  const reduced = useReducedMotionPref();
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, "1");
    } catch {
      // Ignore storage error
    }
    setVisible(false);
  };

  useEffect(() => {
    if (!visible) return;
    if (reduced) {
      dismiss();
      return;
    }

    const start = performance.now();
    const duration = 950;
    let rafId = 0;

    const tick = (now: number) => {
      const ratio = Math.min(1, (now - start) / duration);
      // Ease-out cubic
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));
      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(dismiss, 140);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [visible, reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Memuat portofolio"
          data-testid="preloader-overlay"
          initial={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -24 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#050510] px-6"
        >
          <button
            type="button"
            onClick={dismiss}
            className="absolute top-6 right-6 inline-flex min-h-[40px] items-center gap-1 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 font-mono text-xs font-medium text-[#94A3B8] transition-colors hover:border-[#2C67ED] hover:text-white"
          >
            <span>Skip</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="flex flex-col items-center">
            <div className="h-20 w-20 overflow-hidden rounded-2xl border border-[#2C67ED]/50 bg-[#0B1120] shadow-[0_0_36px_rgba(44,103,237,0.4)]">
              <img
                src="/images/brand-avatar.jpg"
                alt={PORTFOLIO_CONFIG.owner.brandMark}
                className="h-full w-full object-cover"
              />
            </div>

            <p className="mt-4 font-mono text-xs font-semibold tracking-[0.22em] text-slate-200">
              {PORTFOLIO_CONFIG.owner.brandMark}
            </p>

            <div className="mt-6 h-[3px] w-[220px] overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2C67ED] to-[#60A5FA] shadow-[0_0_14px_rgba(44,103,237,0.85)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <span className="mt-3 font-mono text-sm font-bold text-white tabular-nums">
              {progress}%
            </span>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
