import { Suspense, lazy, useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Github, Instagram, Linkedin, Send, Video } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { StarfieldCanvas } from "@/components/canvas/StarfieldCanvas";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const Lanyard3DCanvas = lazy(() => import("@/components/canvas/Lanyard3DCanvas"));

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  tiktok: Video,
};

function useTypewriter(words: readonly string[], reduced: boolean) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charCount, setCharCount] = useState(words[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || words.length <= 1) return;
    const current = words[wordIndex] ?? "";
    let delay = deleting ? 36 : 64;

    if (!deleting && charCount === current.length) {
      delay = 1900;
    } else if (deleting && charCount === 0) {
      delay = 280;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < current.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === current.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, reduced, wordIndex, words]);

  if (reduced) return words[0] ?? "";
  return (words[wordIndex] ?? "").slice(0, charCount);
}

/**
 * Mode B Alternative: 4-Layer Illustrated Nature Parallax Hero (Ref 1)
 */
function NatureParallaxHero({ onExplore }: { onExplore: () => void }) {
  const reduced = useReducedMotionPref();
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    if (reduced) return;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrollY(Math.min(window.scrollY, 900));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, [reduced]);

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050510] pt-24 pb-20"
    >
      {/* Layer 0: Sky + Moon */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${scrollY * 0.15}px, 0)` }}
        className="pointer-events-none absolute inset-0"
      >
        <div className="absolute top-24 right-[18%] h-28 w-28 rounded-full bg-gradient-to-br from-[#93C5FD] to-[#2C67ED] opacity-80 blur-[1px] shadow-[0_0_90px_rgba(44,103,237,0.7)]" />
      </div>

      {/* Layer 1: Distant Mountain Ridge */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        style={{ transform: `translate3d(0, ${scrollY * 0.3}px, 0)` }}
        className="pointer-events-none absolute right-0 bottom-24 left-0 h-72 w-full"
      >
        <path
          d="M0 320 L220 140 L460 250 L740 90 L1030 240 L1260 120 L1440 240 L1440 420 L0 420 Z"
          fill="#0B1120"
        />
      </svg>

      {/* Layer 2: Mega Typography "PORTOFOLIO" */}
      <div
        aria-hidden="true"
        style={{ transform: `translate3d(0, ${scrollY * 0.45}px, 0)` }}
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 text-center select-none"
      >
        <p className="text-[clamp(3.8rem,14vw,11rem)] font-black tracking-tighter text-white/10">
          PORTOFOLIO
        </p>
      </div>

      {/* Layer 3: Foreground Content */}
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/80 px-4 py-1.5 font-mono text-xs text-slate-200 backdrop-blur-md">
          <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
          {PORTFOLIO_CONFIG.owner.statusText}
        </span>
        <h1
          id="hero-heading"
          className="mt-6 text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.05] font-extrabold tracking-tight text-white"
        >
          <span className="bg-gradient-to-r from-[#2C67ED] to-[#60A5FA] bg-clip-text text-transparent">
            {PORTFOLIO_CONFIG.owner.fullName}
          </span>
        </h1>
        <p className="mt-4 text-base text-[#94A3B8] sm:text-lg">
          {PORTFOLIO_CONFIG.owner.heroIntro}
        </p>
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            onClick={onExplore}
            className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2C67ED] px-7 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(44,103,237,0.45)] hover:bg-[#1D4ED8]"
          >
            <span>Lihat Projek</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Layer 4: Foreground Trees + Bottom Alpha Fade Mask into #030712 */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#030712] via-[#030712]/80 to-transparent"
      />
    </section>
  );
}

function useIsDesktopViewport() {
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.matchMedia("(min-width: 1024px)").matches : true
  );

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => setIsDesktop(e.matches);
    setIsDesktop(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isDesktop;
}

/**
 * Act 1: Flagship Hero Section (PRDPortofolio.md §5 Act 1)
 * - Mode A (Default): Cosmic Starfield + Shooting Stars + Typewriter + Full-Bleed Interactive 3D Swinging Lanyard
 * - Mode B (Configurable): 4-Layer Nature Parallax
 */
export function HeroSection() {
  const reduced = useReducedMotionPref();
  const isDesktop = useIsDesktopViewport();
  const typedRole = useTypewriter(PORTFOLIO_CONFIG.owner.typewriterRoles, reduced);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (PORTFOLIO_CONFIG.heroMode === "nature-parallax") {
    return <NatureParallaxHero onExplore={() => scrollTo("portfolio")} />;
  }

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen items-center overflow-hidden bg-[#050510] pt-28 pb-16 lg:pt-24"
    >
      {/* Lightweight 2D Cosmic Starfield + Shooting Stars */}
      <StarfieldCanvas />

      {/* Top-Left Cobalt Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -left-24 h-[460px] w-[460px] rounded-full bg-[#2C67ED]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-12">
        {/* Left Column (7 cols): Intro Copy, Typewriter, Dual CTA & Find Me */}
        <motion.div
          initial={reduced ? false : { opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-center lg:col-span-7 lg:text-left"
        >
          {/* Status Badge Pill */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0B1120]/80 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-65 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{PORTFOLIO_CONFIG.owner.statusText}</span>
          </div>

          {/* Split-Color Display H1 with Editorial Typographic Pairing */}
          <h1
            id="hero-heading"
            className="mt-6 text-[clamp(2.75rem,5.8vw,5rem)] leading-[1.03] font-extrabold tracking-[-0.035em]"
          >
            <span className="block bg-gradient-to-r from-[#2C67ED] via-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
              Welcome to
            </span>
            <span className="block text-white">
              My{" "}
              <span className="font-editorial-serif font-normal tracking-normal text-white">
                Portfolio
              </span>
            </span>
          </h1>

          {/* Dynamic Typewriter Role Cycler + Pipe Tag */}
          <div className="mt-5 flex flex-col items-center gap-2 lg:items-start">
            <p className="min-h-[32px] font-mono text-base font-semibold text-[#60A5FA] sm:text-lg">
              <span>{typedRole}</span>
              <span
                aria-hidden="true"
                className="ml-0.5 inline-block h-5 w-[2px] translate-y-1 animate-pulse bg-[#60A5FA]"
              />
            </p>
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#94A3B8]">
              {PORTFOLIO_CONFIG.owner.pipeRoles}
            </p>
          </div>

          {/* Concise Intro Paragraph */}
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#CBD5E1] lg:mx-0">
            {PORTFOLIO_CONFIG.owner.heroIntro}
          </p>

          {/* Dual Pill CTA */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <button
              type="button"
              onClick={() => scrollTo("portfolio")}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2C67ED] px-7 py-3 text-sm font-bold text-white shadow-[0_0_28px_rgba(44,103,237,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
            >
              <span>Lihat Projek</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-7 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#2C67ED]/70 hover:bg-[#2C67ED]/10"
            >
              <Send className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              <span>Hubungi Saya</span>
            </button>
          </div>

          {/* FIND ME Social Row (strictly separated in Left Col -> zero overlap with 3D Lanyard!) */}
          <div className="mt-9 flex flex-col items-center gap-3 lg:items-start">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#60A5FA]">
              FIND ME
            </span>
            <div className="flex items-center gap-2.5">
              {PORTFOLIO_CONFIG.socials.map((soc) => {
                const Icon = SOCIAL_ICONS[soc.id];
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Kunjungi ${soc.name} ${PORTFOLIO_CONFIG.owner.fullName}`}
                    title={`${soc.name} (${soc.handle})`}
                    className="grid h-11 w-11 place-items-center rounded-xl border border-white/15 bg-[#0B1120]/85 text-slate-200 transition-all hover:-translate-y-0.5 hover:border-[#2C67ED] hover:text-white hover:shadow-[0_0_20px_rgba(44,103,237,0.35)]"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Right Column (5 cols): Mobile/Tablet inline 3D Lanyard; Desktop reserves clean breathing room for full-bleed stage */}
        {!isDesktop ? (
          <div className="relative z-20 lg:col-span-5">
            <Suspense
              fallback={
                <div className="flex h-[380px] items-center justify-center sm:h-[480px]">
                  <div className="h-[320px] w-[224px] animate-pulse rounded-3xl border border-white/15 bg-[#0B1120]/80" />
                </div>
              }
            >
              <Lanyard3DCanvas layoutMode="inline" />
            </Suspense>
          </div>
        ) : (
          <div aria-hidden="true" className="hidden lg:col-span-5 lg:block" />
        )}
      </div>

      {/* Desktop Full-Bleed 3D Lanyard Stage: Strap descends from top: 0 & swings freely across full viewport! */}
      {isDesktop ? (
        <Suspense fallback={null}>
          <Lanyard3DCanvas layoutMode="full-bleed" />
        </Suspense>
      ) : null}

      {/* Smooth Bottom Gradient Blend into Dark Topographic About Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#030712] to-transparent"
      />
    </section>
  );
}
