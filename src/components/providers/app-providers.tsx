"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { MotionConfig } from "motion/react";
import { Toaster, toast } from "sonner";
import type { Locale } from "@content/types";
import { ExperienceCvModal } from "@/components/modals/experience-cv-modal";

export type GalaxyMode = "galaxy" | "warp" | "calm";

interface AppContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  bgMode: GalaxyMode;
  setBgMode: (mode: GalaxyMode) => void;
  cvModalOpen: boolean;
  openCvModal: () => void;
  closeCvModal: () => void;
  showToast: (message: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProviders({
  initialLocale = "id",
  children,
}: {
  initialLocale?: Locale;
  children: React.ReactNode;
}) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);
  const [bgMode, setBgModeState] = useState<GalaxyMode>("galaxy");
  const [cvModalOpen, setCvModalOpen] = useState(false);

  // PRD v2.1 §5.1 (5): Automatically default to "calm" when prefers-reduced-motion: reduce
  useEffect(() => {
    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setBgModeState("calm");
      return;
    }
    try {
      const saved = localStorage.getItem("bp_bg_mode");
      if (saved === "galaxy" || saved === "warp" || saved === "calm") {
        setBgModeState(saved);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
  }, []);

  const setBgMode = useCallback((mode: GalaxyMode) => {
    setBgModeState(mode);
    try {
      localStorage.setItem("bp_bg_mode", mode);
    } catch {
      // Storage unavailable
    }
  }, []);

  const openCvModal = useCallback(() => setCvModalOpen(true), []);
  const closeCvModal = useCallback(() => setCvModalOpen(false), []);

  const showToast = useCallback((message: string) => {
    toast.success(message);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      bgMode,
      setBgMode,
      cvModalOpen,
      openCvModal,
      closeCvModal,
      showToast,
    }),
    [locale, setLocale, bgMode, setBgMode, cvModalOpen, openCvModal, closeCvModal, showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>
        {children}
        <ExperienceCvModal open={cvModalOpen} onClose={closeCvModal} />
        <Toaster
          theme="dark"
          position="top-right"
          offset={{ top: 84, right: 20 }}
          mobileOffset={{ top: 76, right: 16 }}
          toastOptions={{
            style: {
              background: "rgba(12, 18, 32, 0.94)",
              backdropFilter: "blur(12px)",
              border: "1px solid rgba(14, 165, 233, 0.35)",
              color: "#F8FAFC",
              borderRadius: "14px",
            },
          }}
        />
      </AppContext.Provider>
    </MotionConfig>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error("useApp must be used inside AppProviders");
  }
  return ctx;
}
