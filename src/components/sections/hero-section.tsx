"use client";

import { ArrowDown, ArrowRight, Download } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { dict, tr } from "@content/i18n-v2";
import { BlurFade } from "@/components/magicui/blur-fade";
import { MagneticWrap } from "@/components/ui/magnetic-button";
import { useApp } from "@/components/providers/app-providers";

/**
 * PRD v2.3 S2 — Ultra-Clean Centered Hero (100% Synced ID / EN)
 */
export function HeroSection() {
  const { locale, openCvModal } = useApp();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 pt-20 pb-16 text-center"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[min(780px,92vw)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(5,8,20,0.68)_0%,rgba(5,8,20,0.28)_55%,transparent_75%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* 1. Thin Glass Status Badge */}
        <BlurFade delay={0} offset={6}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.12] bg-[#0C1220]/75 px-4 py-1.5 text-xs font-medium text-[#CBD5E1] backdrop-blur-md">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-55 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>{tr(dict.hero.status, locale)}</span>
          </span>
        </BlurFade>

        {/* 2. Main Headline with Cyan Gradient & Hover Sheen */}
        <BlurFade delay={0.05} offset={8}>
          <h1
            id="hero-heading"
            className="mt-6 text-4xl leading-[1.12] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl"
          >
            {tr(dict.hero.greeting, locale)}{" "}
            <span className="hero-name-sheen inline-block">
              {candidateProfile.fullName}
            </span>
          </h1>
        </BlurFade>

        {/* 3. Concise 2-Line Subheadline */}
        <BlurFade delay={0.1} offset={8}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#CBD5E1] sm:text-lg">
            {tr(dict.hero.subheadline, locale)}
          </p>
        </BlurFade>

        {/* 4. Two Magnetic Pill CTA Buttons */}
        <BlurFade delay={0.14} offset={8}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <MagneticWrap>
              <a
                href="#projects"
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0EA5E9] px-7 py-3 text-sm font-bold text-[#050814] shadow-[0_0_28px_rgba(14,165,233,0.34)] transition-colors duration-200 hover:bg-[#38BDF8]"
              >
                <span>{tr(dict.hero.ctaPrimary, locale)}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0EA5E9]/45 bg-[#0C1220]/70 px-7 py-3 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8] hover:bg-[#0EA5E9]/15"
              >
                <Download className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>{tr(dict.hero.ctaSecondary, locale)}</span>
              </button>
            </MagneticWrap>
          </div>
        </BlurFade>
      </div>

      {/* 5. Bottom Scroll Indicator */}
      <a
        href="#about"
        aria-label={tr(dict.hero.scrollAria, locale)}
        className="animate-gentle-float absolute bottom-8 left-1/2 z-10 inline-flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
      >
        <span>{tr(dict.hero.scroll, locale)}</span>
        <ArrowDown className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
      </a>
    </section>
  );
}
