"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Download, Menu, X } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
] as const;

/**
 * PRD v2.1 S1 — Minimal Sticky Glass Navbar + Scroll-Spy Underline
 * - Transparent at top, frosted glass after scroll > 24px
 * - Left: "[Nama Lengkap]" (White) + "Portfolio" (Cyan)
 * - Right: Strictly 5 clean text links with animated cyan active underline
 * - Mobile drawer: 5 links + quick "Unduh CV" button
 */
export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { openCvModal } = useApp();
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
    const sections = NAV_ITEMS.map((i) => document.getElementById(i.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: "-22% 0px -58% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome]);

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
          <span className="text-[#0EA5E9]">Portfolio</span>
        </Link>

        {/* Desktop 5-Link Scroll-Spy Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => {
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

        {/* Minimal Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          className="grid h-11 w-11 place-items-center rounded-xl border border-white/[0.12] bg-[#0C1220]/80 text-[#F8FAFC] backdrop-blur-md transition-colors hover:border-[#0EA5E9]/50 md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Drawer: 5 Links + Quick Unduh CV Button (PRD v2.1 §6 S1) */}
      {mobileOpen ? (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="border-t border-white/10 bg-[#050814]/95 px-6 pt-4 pb-5 backdrop-blur-xl md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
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
              <span>Unduh CV</span>
            </button>
          </div>
        </nav>
      ) : null}
    </header>
  );
}
