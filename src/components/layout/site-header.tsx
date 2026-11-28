"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { dict, tr } from "@content/i18n-v2";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";

const NAV_IDS = ["home", "about", "skills", "projects", "contact"] as const;

/**
 * PRD v2.3 S1 — Minimal Sticky Glass Navbar + Scroll-Spy Underline + Synced ID|EN Toggle
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { locale, toggleLocale, openCvModal } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) return;
    let rafId = 0;

    const updateActiveSection = () => {
      const triggerY = window.innerHeight * 0.35;
      let current: string = NAV_IDS[0];
      for (const id of NAV_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = id;
        }
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const onScrollSpy = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        updateActiveSection();
      });
    };

    updateActiveSection();
    window.addEventListener("scroll", onScrollSpy, { passive: true });
    window.addEventListener("resize", onScrollSpy, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollSpy);
      window.removeEventListener("resize", onScrollSpy);
    };
  }, [isHome]);

  const navItems = [
    { id: "home", label: tr(dict.nav.home, locale) },
    { id: "about", label: tr(dict.nav.about, locale) },
    { id: "skills", label: tr(dict.nav.skills, locale) },
    { id: "projects", label: tr(dict.nav.projects, locale) },
    { id: "contact", label: tr(dict.nav.contact, locale) },
  ];

  return (
    <header
      className={cn(
        "no-print fixed top-0 right-0 left-0 z-40 transition-all duration-300",
        scrolled || mobileOpen
          ? "border-b border-white/10 bg-[#050814]/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href={isHome ? "#home" : "/"}
          onClick={() => setMobileOpen(false)}
          className="inline-flex min-h-[44px] items-center gap-1.5 text-base font-bold tracking-tight"
        >
          <span className="text-[#F8FAFC]">{candidateProfile.fullName}</span>
          <span className="text-[#0EA5E9]">{tr(dict.brandSuffix, locale)}</span>
        </Link>

        {/* Desktop: 5 Synced Scroll-Spy Links + Compact ID|EN Switch */}
        <div className="hidden items-center gap-6 md:flex">
          <nav aria-label="Primary navigation" className="flex items-center gap-6">
            {navItems.map((item) => {
              const href = isHome ? `#${item.id}` : `/#${item.id}`;
              const active =
                (isHome && activeSection === item.id) ||
                (!isHome && item.id === "projects" && pathname.startsWith("/projects"));
              return (
                <Link
                  key={item.id}
                  href={href}
                  aria-current={active ? "true" : undefined}
                  className={cn(
                    "relative py-1.5 text-sm font-medium transition-colors duration-200",
                    active ? "text-[#38BDF8]" : "text-[#94A3B8] hover:text-[#F8FAFC]"
                  )}
                >
                  <span>{item.label}</span>
                  {active ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] rounded-full bg-[#0EA5E9]"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          {/* Compact Synced ID | EN Toggle Pill (PRD v2.3 §4.3 #1 & §6 S1) */}
          <button
            type="button"
            data-testid="lang-toggle"
            onClick={toggleLocale}
            aria-label={tr(dict.nav.langToggleAria, locale)}
            className="inline-flex h-8 items-center rounded-full border border-white/[0.12] bg-[#0C1220]/75 p-0.5 font-mono text-[11px] font-bold backdrop-blur-md transition-colors hover:border-[#0EA5E9]/50"
          >
            <span
              className={cn(
                "rounded-full px-2 py-0.5 transition-colors",
                locale === "id" ? "bg-[#0EA5E9] text-[#050814]" : "text-[#94A3B8]"
              )}
            >
              ID
            </span>
            <span
              className={cn(
                "rounded-full px-2 py-0.5 transition-colors",
                locale === "en" ? "bg-[#0EA5E9] text-[#050814]" : "text-[#94A3B8]"
              )}
            >
              EN
            </span>
          </button>
        </div>

        {/* Mobile Controls: Compact ID|EN + Minimal Hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label={tr(dict.nav.langToggleAria, locale)}
            className="inline-flex h-10 items-center rounded-full border border-white/[0.12] bg-[#0C1220]/80 px-3 font-mono text-xs font-bold text-[#38BDF8] backdrop-blur-md"
          >
            {locale.toUpperCase()}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={
              mobileOpen ? tr(dict.nav.closeMenu, locale) : tr(dict.nav.openMenu, locale)
            }
            className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.12] bg-[#0C1220]/80 text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#0EA5E9]/50"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer: 5 Menu Links + Quick Download CV Button */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#050814]/95 px-6 pt-4 pb-5 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {navItems.map((item) => {
              const href = isHome ? `#${item.id}` : `/#${item.id}`;
              return (
                <li key={item.id}>
                  <Link
                    href={href}
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-medium text-[#E2E8F0] transition-colors hover:bg-[#0C1220] hover:text-[#38BDF8]"
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          <div className="mt-4 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                openCvModal();
              }}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2.5 text-sm font-bold text-[#050814] transition-colors hover:bg-[#38BDF8]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>{tr(dict.nav.downloadCv, locale)}</span>
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
