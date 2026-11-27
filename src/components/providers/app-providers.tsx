"use client";

import React, { createContext, useCallback, useContext, useMemo, useState } from "react";
import { MotionConfig } from "motion/react";
import { Toaster, toast } from "sonner";
import type { Locale } from "@content/types";

interface AppContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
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

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    document.documentElement.lang = next;
  }, []);

  const showToast = useCallback((message: string) => {
    toast.success(message);
  }, []);

  const value = useMemo<AppContextValue>(
    () => ({ locale, setLocale, showToast }),
    [locale, setLocale, showToast]
  );

  return (
    <MotionConfig reducedMotion="user">
      <AppContext.Provider value={value}>
        {children}
        <Toaster
          theme="dark"
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#0C1220",
              border: "1px solid rgba(14, 165, 233, 0.3)",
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
