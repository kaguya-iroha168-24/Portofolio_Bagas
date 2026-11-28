import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Volume2, VolumeX, X } from "lucide-react";
import { toast } from "sonner";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useActiveSection } from "@/hooks/useActiveSection";
import { useThemeZone } from "@/hooks/useThemeZone";
import { ambientAudio } from "@/lib/ambientAudio";
import { cn } from "@/lib/cn";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "portfolio", label: "Portfolio" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
] as const;

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

/**
 * Cute Ghost/Mascot SVG with rosy cheeks peeking above the active navbar tab (Ref 1)
 */
function NavMascot() {
  return (
    <motion.span
      layoutId="activeNavMascot"
      aria-hidden="true"
      transition={{ type: "spring", stiffness: 420, damping: 28 }}
      className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2"
    >
      <svg width="22" height="18" viewBox="0 0 22 18" fill="none">
        <path
          d="M3 16V9C3 4.58 6.58 1 11 1C15.42 1 19 4.58 19 9V16L16.3 14.2L13.6 16L11 14.2L8.4 16L5.7 14.2L3 16Z"
          fill="#F8FAFC"
          stroke="#2C67ED"
          strokeWidth="1.2"
        />
        <circle cx="8.5" cy="8.3" r="1.2" fill="#09090B" />
        <circle cx="13.5" cy="8.3" r="1.2" fill="#09090B" />
        <ellipse cx="6.2" cy="10.2" rx="1.4" ry="0.8" fill="#FB7185" fillOpacity="0.8" />
        <ellipse cx="15.8" cy="10.2" rx="1.4" ry="0.8" fill="#FB7185" fillOpacity="0.8" />
      </svg>
    </motion.span>
  );
}

/**
 * Floating Adaptive Liquid-Glass Refractive Navbar (PRDPortofolio.md §5 Act 0)
 * - Strictly z-50 above all canvases and Spotify iframes
 * - Auto-morphs Dark Glass -> Light Pill upon entering Light Topographic Zone
 * - Cute Mascot SVG + Ambient Audio Toggle (default OFF) + Mobile Drawer
 */
export function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const activeSection = useActiveSection(SECTION_IDS);
  const isLightZone = useThemeZone(isHome && PORTFOLIO_CONFIG.enableLightPortal);
  const [audioOn, setAudioOn] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  function handleNavClick(sectionId: string) {
    setMobileOpen(false);
    if (isHome) {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    } else {
      navigate(`/#${sectionId}`);
    }
  }

  function handleAudioToggle() {
    const playing = ambientAudio.toggle();
    setAudioOn(playing);
    toast(playing ? "Audio ambient aktif" : "Audio ambient dimatikan", {
      duration: 1800,
    });
  }

  return (
    <header className="pointer-events-none fixed top-0 right-0 left-0 z-50">
      {/* Hidden SVG Refractive Filter Definition for Liquid-Glass enhancement */}
      <svg aria-hidden="true" className="hidden h-0 w-0">
        <defs>
          <filter id="liquid-glass-refract">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.012"
              numOctaves="2"
              result="noise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="noise"
              scale="4"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Desktop Floating Capsule Navbar (>= 768px) */}
      <nav
        aria-label="Navigasi utama"
        data-testid="desktop-navbar"
        data-theme-zone={isLightZone ? "light" : "dark"}
        className={cn(
          "pointer-events-auto mx-auto mt-5 hidden w-fit items-center gap-1.5 rounded-full px-3 py-2 transition-colors duration-300 md:flex",
          isLightZone ? "glass-pill-light text-zinc-900" : "glass-pill-dark text-slate-100"
        )}
      >
        <Link
          to="/"
          onClick={() => isHome && window.scrollTo({ top: 0, behavior: "smooth" })}
          className={cn(
            "mr-1.5 inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 font-mono text-xs font-bold tracking-tight transition-colors lg:mr-2 lg:px-3",
            isLightZone ? "text-zinc-950" : "text-white"
          )}
        >
          <span className="text-[#2C67ED]">&gt;_</span>
          <span>{PORTFOLIO_CONFIG.owner.brandMark}</span>
        </Link>

        <div className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => {
            const isActive =
              (isHome && activeSection === item.id) ||
              (!isHome &&
                item.id === "portfolio" &&
                (location.pathname.startsWith("/project") ||
                  location.pathname.startsWith("/portfolio")));
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "relative inline-flex min-h-[38px] items-center rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors",
                  isActive
                    ? "text-white"
                    : isLightZone
                      ? "text-zinc-600 hover:text-zinc-950"
                      : "text-slate-300 hover:text-white"
                )}
              >
                {isActive ? (
                  <>
                    <motion.span
                      layoutId="activeNavPill"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#2C67ED] shadow-[0_0_20px_rgba(44,103,237,0.45)]"
                    />
                    {PORTFOLIO_CONFIG.enableNavbarMascot ? <NavMascot /> : null}
                  </>
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </div>

        <span
          aria-hidden="true"
          className={cn(
            "mx-1.5 h-5 w-px",
            isLightZone ? "bg-zinc-200" : "bg-white/15"
          )}
        />

        {/* Audio Ambient Toggle (Ref 3 — default OFF) */}
        <button
          type="button"
          onClick={handleAudioToggle}
          aria-pressed={audioOn}
          aria-label={audioOn ? "Matikan audio ambient" : "Aktifkan audio ambient"}
          title={audioOn ? "Matikan audio ambient" : "Putar audio ambient"}
          className={cn(
            "grid h-9 w-9 place-items-center rounded-full border transition-colors",
            audioOn
              ? "border-[#2C67ED] bg-[#2C67ED]/20 text-[#60A5FA]"
              : isLightZone
                ? "border-zinc-200 bg-zinc-100 text-zinc-700 hover:border-[#2C67ED]"
                : "border-white/15 bg-white/5 text-slate-300 hover:border-[#2C67ED] hover:text-white"
          )}
        >
          {audioOn ? (
            <Volume2 className="h-4 w-4" aria-hidden="true" />
          ) : (
            <VolumeX className="h-4 w-4" aria-hidden="true" />
          )}
        </button>

        <button
          type="button"
          onClick={() => handleNavClick("contact")}
          className="ml-1 inline-flex min-h-[38px] shrink-0 items-center whitespace-nowrap rounded-full bg-[#2C67ED] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          Hire Me
        </button>
      </nav>

      {/* Mobile Full-Width Glass Pill (< 768px) */}
      <div className="pointer-events-auto mx-4 mt-4 md:hidden">
        <div
          className={cn(
            "flex items-center justify-between rounded-full px-4 py-2 transition-colors duration-300",
            isLightZone ? "glass-pill-light text-zinc-900" : "glass-pill-dark text-white"
          )}
        >
          <Link
            to="/"
            onClick={() => {
              setMobileOpen(false);
              if (isHome) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-mono text-sm font-bold"
          >
            <span className="text-[#2C67ED]">&gt;_</span>
            <span>{PORTFOLIO_CONFIG.owner.brandMark}</span>
          </Link>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleAudioToggle}
              aria-pressed={audioOn}
              aria-label={audioOn ? "Matikan audio ambient" : "Aktifkan audio ambient"}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border",
                audioOn
                  ? "border-[#2C67ED] bg-[#2C67ED]/20 text-[#60A5FA]"
                  : isLightZone
                    ? "border-zinc-200 bg-zinc-100 text-zinc-700"
                    : "border-white/15 bg-white/5 text-slate-200"
              )}
            >
              {audioOn ? (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              ) : (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={mobileOpen ? "Tutup menu" : "Buka menu navigasi"}
              className={cn(
                "grid h-10 w-10 place-items-center rounded-full border",
                isLightZone
                  ? "border-zinc-200 bg-zinc-100 text-zinc-900"
                  : "border-white/15 bg-white/5 text-white"
              )}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen ? (
            <motion.nav
              id="mobile-nav-sheet"
              aria-label="Navigasi mobile"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className={cn(
                "mt-2 rounded-3xl p-4",
                isLightZone ? "glass-pill-light text-zinc-900" : "glass-pill-dark text-white"
              )}
            >
              <ul className="space-y-1">
                {NAV_ITEMS.map((item) => {
                  const isActive = isHome && activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(item.id)}
                        className={cn(
                          "flex min-h-[44px] w-full items-center justify-between rounded-2xl px-4 text-left text-sm font-semibold transition-colors",
                          isActive
                            ? "bg-[#2C67ED] text-white"
                            : isLightZone
                              ? "text-zinc-700 hover:bg-zinc-100"
                              : "text-slate-200 hover:bg-white/10"
                        )}
                      >
                        <span>{item.label}</span>
                        {isActive ? (
                          <span className="h-2 w-2 rounded-full bg-white" aria-hidden="true" />
                        ) : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </div>
    </header>
  );
}
