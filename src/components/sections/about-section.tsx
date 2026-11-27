"use client";

import { Code2, FileText, GitBranch, LayoutGrid } from "lucide-react";
import { competencyPillars } from "@content/skills";
import { BlurFade } from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticWrap } from "@/components/ui/magnetic-button";
import { useApp } from "@/components/providers/app-providers";

const PILLAR_ICONS = {
  code: Code2,
  layout: LayoutGrid,
  git: GitBranch,
};

/**
 * PRD v2.1 S3 — About Me Section (Balanced 2-Column + Spotlight Glass Pillars)
 */
export function AboutSection() {
  const { openCvModal } = useApp();

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-28"
    >
      <BlurFade inView>
        <h2
          id="about-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          About <span className="text-[#0EA5E9]">Me</span>
        </h2>
      </BlurFade>

      <div className="mt-14 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Role Subtitle + 2 Concise Paragraphs + 2 Pill Buttons */}
        <BlurFade inView delay={0.04} className="lg:col-span-6">
          <p className="font-mono text-xs font-semibold tracking-wider text-[#38BDF8] uppercase">
            Full-Stack &amp; Front-End Web Developer
          </p>

          <h3 className="mt-3 text-2xl leading-snug font-bold text-[#F8FAFC]">
            Mengubah alur bisnis kompleks menjadi aplikasi web yang cepat dan terukur.
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
            Lulusan Teknik Informatika ITB dengan pengalaman 5+ tahun membangun aplikasi
            web produksi untuk platform B2B SaaS, sistem desain multi-brand, dan dashboard
            logistik real-time yang digunakan oleh puluhan ribu pengguna aktif.
          </p>

          <p className="mt-3.5 text-base leading-relaxed text-[#94A3B8]">
            Saya mengutamakan kode yang mudah dirawat, aksesibilitas WCAG 2.1 AA, dan
            keputusan arsitektur berbasis data nyata agar kolaborasi antara desain,
            produk, dan engineering berjalan tanpa hambatan.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <MagneticWrap>
              <a
                href="#contact"
                className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0EA5E9] px-7 py-2.5 text-sm font-bold text-[#050814] shadow-[0_0_20px_rgba(14,165,233,0.26)] transition-colors duration-200 hover:bg-[#38BDF8]"
              >
                Contact Me
              </a>
            </MagneticWrap>

            <MagneticWrap>
              <button
                type="button"
                onClick={openCvModal}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0EA5E9]/45 bg-[#0C1220]/70 px-6 py-2.5 text-sm font-semibold text-[#F8FAFC] backdrop-blur-md transition-colors duration-200 hover:border-[#38BDF8] hover:bg-[#0EA5E9]/15"
              >
                <FileText className="h-4 w-4 text-[#38BDF8]" aria-hidden="true" />
                <span>Lihat Pendidikan &amp; Pengalaman</span>
              </button>
            </MagneticWrap>
          </div>
        </BlurFade>

        {/* Right Column: 3 Stacked Spotlight Glass Pillar Cards */}
        <div className="space-y-4 lg:col-span-6">
          {competencyPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <BlurFade key={pillar.id} inView delay={0.06 + idx * 0.04}>
                <SpotlightCard as="article" className="p-5">
                  <div className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]"
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-[#F8FAFC]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#94A3B8]">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </SpotlightCard>
              </BlurFade>
            );
          })}
        </div>
      </div>
    </section>
  );
}
