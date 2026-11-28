"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Moon, Orbit, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { dict, tr } from "@content/i18n-v2";
import { useApp, type GalaxyMode } from "@/components/providers/app-providers";

const MODE_OPTIONS: Array<{
  id: GalaxyMode;
  label: string;
  desc: string;
  icon: typeof Sparkles;
}> = [
  { id: "galaxy", label: "Galaxy", desc: "Nebula & konstelasi", icon: Sparkles },
  { id: "warp", label: "Warp", desc: "3D star drift", icon: Orbit },
  { id: "calm", label: "Calm", desc: "Statis tanpa gerak", icon: Moon },
];

/**
 * PRD v2.2 §5.1 (5) — Collapsible Single-Icon Speed-Dial FAB (48x48px, bottom-5 right-5, z-40)
 * - Closed (default): Single circular glass button showing ONLY the active mode icon
 * - Expanded: Opens 3 options VERTICALLY upward (never horizontally left into footer links)
 * - Auto-collapses on selection, morphing the single button icon with a subtle pop/rotate
 * - Closes on outside click or Escape key; full ARIA menu/menuitemradio semantics
 */
export function BgModeSpeedDial() {
  const { locale, bgMode, setBgMode } = useApp();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const activeMeta =
    MODE_OPTIONS.find((m) => m.id === bgMode) ?? MODE_OPTIONS[0];
  const ActiveIcon = activeMeta.icon;

  // Close on click outside or Escape key
  useEffect(() => {
    if (!open) return;

    function handlePointerDown(e: PointerEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    }

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function handleSelect(mode: GalaxyMode) {
    setBgMode(mode);
    setOpen(false);
    triggerRef.current?.focus();
  }

  return (
    <div
      ref={containerRef}
      data-no-galaxy-click
      className="no-print fixed right-5 bottom-5 z-40 flex flex-col items-end"
    >
      {/* Vertical Upward Expanding Speed-Dial Menu */}
      <AnimatePresence>
        {open ? (
          <motion.div
            id="bg-mode-menu"
            role="menu"
            aria-label={tr(dict.speedDial.menuAria, locale)}
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="mb-3 flex flex-col items-end gap-2.5"
          >
            {MODE_OPTIONS.map((option, idx) => {
              const Icon = option.icon;
              const checked = bgMode === option.id;
              return (
                <motion.button
                  key={option.id}
                  role="menuitemradio"
                  aria-checked={checked}
                  type="button"
                  onClick={() => handleSelect(option.id)}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{
                    duration: 0.16,
                    delay: (MODE_OPTIONS.length - 1 - idx) * 0.03,
                  }}
                  className="group flex items-center gap-2.5 focus-visible:outline-none"
                >
                  {/* Compact label pill to the left of the circular icon */}
                  <span
                    className={cn(
                      "rounded-full border px-3 py-1 text-xs font-semibold shadow-lg backdrop-blur-xl transition-colors",
                      checked
                        ? "border-[#0EA5E9]/50 bg-[#0EA5E9]/20 text-[#38BDF8]"
                        : "border-white/[0.12] bg-[#0C1220]/90 text-[#CBD5E1] group-hover:border-[#0EA5E9]/40 group-hover:text-[#F8FAFC]"
                    )}
                  >
                    {option.label}
                  </span>

                  {/* Circular 44x44px option icon */}
                  <span
                    className={cn(
                      "grid h-11 w-11 place-items-center rounded-full border shadow-lg backdrop-blur-xl transition-all duration-200 group-focus-visible:ring-2 group-focus-visible:ring-[#0EA5E9]",
                      checked
                        ? "border-[#38BDF8] bg-[#0EA5E9] text-[#050814] shadow-[0_0_18px_rgba(14,165,233,0.45)]"
                        : "border-white/[0.14] bg-[#0C1220]/90 text-[#CBD5E1] group-hover:border-[#0EA5E9]/60 group-hover:text-[#38BDF8]"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                </motion.button>
              );
            })}
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Single Circular 48x48px Speed-Dial Trigger FAB */}
      <button
        ref={triggerRef}
        type="button"
        data-testid="bg-mode-fab"
        data-active-mode={bgMode}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? "bg-mode-menu" : undefined}
        aria-label={`${tr(dict.speedDial.fabLabelPrefix, locale)} ${activeMeta.label}. ${tr(dict.speedDial.fabLabelSuffix, locale)}`}
        onClick={() => setOpen((prev) => !prev)}
        className={cn(
          "grid h-12 w-12 place-items-center rounded-full border shadow-[0_8px_28px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-200 active:scale-95",
          open
            ? "border-[#38BDF8] bg-[#0EA5E9] text-[#050814] shadow-[0_0_24px_rgba(14,165,233,0.45)]"
            : "border-[#0EA5E9]/40 bg-[#0C1220]/88 text-[#38BDF8] hover:border-[#38BDF8] hover:bg-[#111A2E]"
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={bgMode}
            initial={{ scale: 0.6, rotate: -35, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.6, rotate: 35, opacity: 0 }}
            transition={{ duration: 0.2, ease: [0.3, 1.45, 0.5, 1] }}
            className="grid place-items-center"
          >
            <ActiveIcon className="h-5 w-5" aria-hidden="true" />
          </motion.span>
        </AnimatePresence>
      </button>
    </div>
  );
}
