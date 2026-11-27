"use client";

import { useState } from "react";
import { Code2, FileText, GitBranch, LayoutGrid } from "lucide-react";
import { competencyPillars } from "@content/skills";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ExperienceCvModal } from "@/components/modals/experience-cv-modal";

const PILLAR_ICONS = {
  code: Code2,
  layout: LayoutGrid,
  git: GitBranch,
};

/**
 * PRD v2.0 S3 — About Me Section (Balanced 2-Column)
 * - Centered Two-Tone Heading: "About Me"
 * - Left: Role subtitle, concise 3-4 line narrative, 2 pill buttons ("Contact Me" + "Pengalaman & CV")
 * - Right: 3 stacked dark cards (#0C1220) with cyan icon in soft circle & distinct descriptions
 */
export function AboutSection() {
  const [modalOpen, setModalOpen] = useState(false);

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
        {/* Left Column: Profile & Career Motivation */}
        <BlurFade inView delay={0.05} className="lg:col-span-6">
          <p className="text-sm font-semibold tracking-wide text-[#0EA5E9] uppercase">
            Full-Stack &amp; Front-End Web Developer
          </p>

          <h3 className="mt-3 text-2xl leading-snug font-bold text-[#F8FAFC]">
            Mengubah alur bisnis kompleks menjadi aplikasi web yang cepat dan mudah digunakan.
          </h3>

          <p className="mt-4 text-base leading-relaxed text-[#94A3B8]">
            Lulusan Teknik Informatika ITB dengan pengalaman 5+ tahun membangun aplikasi
            web produksi untuk produk B2B SaaS, sistem desain multi-brand, dan dashboard
            logistik real-time. Fokus kerja saya menggabungkan ketelitian antarmuka,
            aksesibilitas WCAG 2.1 AA, dan keandalan backend agar setiap fitur memberi
            dampak terukur bagi pengguna nyata.
          </p>

          {/* 2 Side-by-Side Full-Pill Buttons */}
          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#0EA5E9] px-7 py-2.5 text-sm font-bold text-[#050811] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8]"
            >
              Contact Me
            </a>

            <button
              type="button"
              onClick={() => setModalOpen(true)}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-[#0EA5E9]/40 bg-transparent px-6 py-2.5 text-sm font-semibold text-[#F8FAFC] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0EA5E9] hover:bg-[#0EA5E9]/10"
            >
              <FileText className="h-4 w-4 text-[#0EA5E9]" aria-hidden="true" />
              <span>Pengalaman &amp; CV</span>
            </button>
          </div>
        </BlurFade>

        {/* Right Column: 3 Distinct Competency Cards */}
        <div className="space-y-4 lg:col-span-6">
          {competencyPillars.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <BlurFade key={pillar.id} inView delay={0.08 + idx * 0.05}>
                <article className="flex items-start gap-4 rounded-2xl border border-white/[0.08] bg-[#0C1220] p-5 transition-all duration-200 hover:border-[#0EA5E9]/40 hover:bg-[#111A2E]">
                  <span
                    aria-hidden="true"
                    className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#0EA5E9]"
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
                </article>
              </BlurFade>
            );
          })}
        </div>
      </div>

      <ExperienceCvModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </section>
  );
}
