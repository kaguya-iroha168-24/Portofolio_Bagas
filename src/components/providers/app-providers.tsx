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
import { getProjectBySlug } from "@content/projects";
import type { Locale, Project } from "@content/types";
import { ExperienceCvModal } from "@/components/modals/experience-cv-modal";
import { ProjectDetailModal } from "@/components/modals/project-detail-modal";

export type GalaxyMode = "galaxy" | "warp" | "calm";

interface AppContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  toggleLocale: () => void;
  bgMode: GalaxyMode;
  setBgMode: (mode: GalaxyMode) => void;
  cvModalOpen: boolean;
  openCvModal: () => void;
  closeCvModal: () => void;
  activeProject: Project | null;
  openProjectModal: (projectOrSlug: Project | string) => void;
  closeProjectModal: () => void;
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
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  // Sync saved locale + auto-enable Calm mode when prefers-reduced-motion: reduce
  useEffect(() => {
    try {
      const savedLocale = localStorage.getItem("bp_locale");
      if (savedLocale === "id" || savedLocale === "en") {
        setLocaleState(savedLocale);
        document.documentElement.lang = savedLocale;
      }
    } catch {
      // Storage unavailable
    }

    const prefersReduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setBgModeState("calm");
      return;
    }
    try {
      const savedMode = localStorage.getItem("bp_bg_mode");
      if (savedMode === "galaxy" || savedMode === "warp" || savedMode === "calm") {
        setBgModeState(savedMode);
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("bp_locale", next);
      document.cookie = `bp_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Storage unavailable
    }
  }, []);

  const toggleLocale = useCallback(() => {
    setLocaleState((prev) => {
      const next: Locale = prev === "id" ? "en" : "id";
      document.documentElement.lang = next;
      try {
        localStorage.setItem("bp_locale", next);
        document.cookie = `bp_locale=${next}; path=/; max-age=31536000; SameSite=Lax`;
      } catch {
        // Storage unavailable
      }
      return next;
    });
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

  const openProjectModal = useCallback((projectOrSlug: Project | string) => {
    if (typeof projectOrSlug === "string") {
      const found = getProjectBySlug(projectOrSlug);
      if (found) setActiveProject(found);
    } else {
      setActiveProject(projectOrSlug);
    }
  }, []);

  const closeProjectModal = useCallback(() => setActiveProject(null), []);

  const showToast = useCallback((message: string) => {
    toast.success(message);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      bgMode,
      setBgMode,
      cvModalOpen,
      openCvModal,
      closeCvModal,
      activeProject,
      openProjectModal,
      closeProjectModal,
      showToast,
    }),
    [
      locale,
      setLocale,
      toggleLocale,
      bgMode,
      setBgMode,
      cvModalOpen,
      openCvModal,
      closeCvModal,
      activeProject,
      openProjectModal,
      closeProjectModal,
      showToast,
    ]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>
        {children}
        <ExperienceCvModal open={cvModalOpen} onClose={closeCvModal} />
        <ProjectDetailModal project={activeProject} onClose={closeProjectModal} />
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
