"use client";

import { ArrowDown, Download } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { BlurFade } from "@/components/magicui/blur-fade";
import { trackEvent } from "@/lib/analytics";
import { useApp } from "@/components/providers/app-providers";

/**
 * PRD v2.0 S2 — Ultra-Clean Centered Hero
 * - min-h-screen centered layout, high whitespace, zero KPI boxes, zero sidebars
 * - Calm static starfield + soft radial glow (no meteors crossing text)
 * - Order: Subtle Status Pill -> Headline -> 2-line Subheadline -> Max 2 Pill Buttons -> Scroll Down
 */
export function HeroSection() {
  const { showToast } = useApp();

  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[#050811] px-6 pt-20 pb-16 text-center"
    >
      {/* Subtle static ambient starfield (opacity ~0.22, strictly no moving streaks over text) */}
      <div
        aria-hidden="true"
        className="ambient-starfield pointer-events-none absolute inset-0 opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0EA5E9]/[0.07] blur-[110px]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center">
        {/* 1. Optional Subtle Status Pill */}
        <BlurFade delay={0} offset={6}>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0C1220]/80 px-3.5 py-1.5 text-xs font-medium text-[#94A3B8]">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-50 motion-reduce:hidden" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span>Tersedia untuk Full-Time / Remote</span>
          </span>
        </BlurFade>

        {/* 2. Main Headline */}
        <BlurFade delay={0.05} offset={8}>
          <h1
            id="hero-heading"
            className="mt-6 text-4xl leading-[1.12] font-bold tracking-tight text-[#F8FAFC] sm:text-5xl lg:text-6xl"
          >
            Saya{" "}
            <span className="text-[#0EA5E9]">{candidateProfile.fullName}</span>
          </h1>
        </BlurFade>

        {/* 3. Subheadline (Max 2 Lines, Concrete & Professional) */}
        <BlurFade delay={0.1} offset={8}>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg">
            Full-Stack &amp; Front-End Web Developer yang membangun antarmuka cepat,
            responsif, dan berpusat pada pengguna dengan teknologi web modern.
          </p>
        </BlurFade>

        {/* 4. Max 2 Full-Pill CTA Buttons */}
        <BlurFade delay={0.14} offset={8}>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#0EA5E9] px-7 py-3 text-sm font-bold text-[#050811] shadow-[0_0_24px_rgba(14,165,233,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8]"
            >
              Explore My Work
            </a>

            <a
              href={`/${candidateProfile.cvFileName}`}
              download={candidateProfile.cvFileName}
              onClick={() => {
                trackEvent("click_download_cv", {
                  source: "hero",
                  fileName: candidateProfile.cvFileName,
                });
                showToast(`Mengunduh ${candidateProfile.cvFileName}`);
              }}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#0EA5E9]/40 bg-transparent px-7 py-3 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9] hover:bg-[#0EA5E9]/10"
            >
              <Download className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
              <span>Unduh CV</span>
            </a>
          </div>
        </BlurFade>
      </div>

      {/* 5. Bottom Scroll Indicator */}
      <a
        href="#about"
        aria-label="Gulir ke bagian About Me"
        className="animate-gentle-float absolute bottom-8 left-1/2 z-10 inline-flex -translate-x-1/2 flex-col items-center gap-1.5 text-xs font-medium text-[#94A3B8] transition-colors hover:text-[#0EA5E9]"
      >
        <span>Scroll</span>
        <ArrowDown className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
      </a>
    </section>
  );
}
