import { useState } from "react";
import { motion } from "framer-motion";
import {
  BookOpen,
  Briefcase,
  Building2,
  ChevronDown,
  ChevronUp,
  Compass,
  GraduationCap,
  Landmark,
  Layers,
  School,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { ExperienceItem } from "@/types/portfolio";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/cn";

const ORG_ICON_MAP: Record<string, typeof Landmark> = {
  "edu-ustb": Landmark,
  "edu-sma": School,
  "edu-smp": BookOpen,
  "edu-sd": GraduationCap,
  "exp-nusaniaga": Layers,
  "exp-armada": Compass,
  "exp-finantara": ShieldCheck,
  "exp-digimo": Building2,
};

/**
 * Act 3B: Education Stepper + 2-Column Bento Work Experience Cards
 * Upgraded with bespoke Lucide medallions & Bricolage Grotesque + DM Sans typography
 */
export function TimelineExperience() {
  const reduced = useReducedMotionPref();
  const [expandedId, setExpandedId] = useState<string | null>(
    PORTFOLIO_CONFIG.experiences[0]?.id ?? null
  );

  const toggleExpand = (item: ExperienceItem) => {
    setExpandedId((prev) => (prev === item.id ? null : item.id));
  };

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="bg-topo-dark relative overflow-x-clip py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#60A5FA]">
            JOURNEY &amp; CREDENTIALS
          </span>
          <h2
            id="experience-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-extrabold tracking-tight text-white"
          >
            Education &amp;{" "}
            <span className="font-editorial-serif font-normal text-[#60A5FA]">
              Work Experience
            </span>
          </h2>
          <p className="mt-3 text-base text-[#94A3B8]">
            Perpaduan rekam jejak akademik terstruktur dan pengalaman industri membangun
            produk digital skala produksi.
          </p>
        </div>

        {/* Sub-section 1: Numbered Vertical Stepper (Education + Career Milestones) */}
        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#2C67ED]/35 bg-[#2C67ED]/15 text-[#60A5FA]">
                <GraduationCap className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold tracking-tight text-white">
                Education History
              </h3>
            </div>

            <ol className="relative space-y-6 border-l border-white/15 pl-8">
              {PORTFOLIO_CONFIG.education.map((edu, idx) => {
                const OrgIcon = ORG_ICON_MAP[edu.id] ?? Landmark;
                return (
                  <motion.li
                    key={edu.id}
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[45px] top-1 grid h-8 w-8 place-items-center rounded-full font-mono text-xs font-bold transition-shadow",
                        idx === 0
                          ? "bg-white text-[#030712] shadow-[0_0_24px_rgba(255,255,255,0.65)]"
                          : "border border-white/20 bg-[#0B1120] text-[#94A3B8]"
                      )}
                    >
                      {idx + 1}
                    </span>

                    <div className="rounded-2xl border border-white/10 bg-[#0B1120]/85 p-5 transition-colors hover:border-[#2C67ED]/50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            style={{
                              backgroundColor: `${edu.accentColor}1E`,
                              color: edu.accentColor,
                              borderColor: `${edu.accentColor}45`,
                            }}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"
                          >
                            <OrgIcon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="text-base font-bold tracking-tight text-white">
                              {edu.organization}
                            </h4>
                            <p className="text-xs font-medium text-[#60A5FA]">
                              {edu.roleOrMajor}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                          {edu.period}
                        </span>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                        {edu.summary}
                      </p>

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-full border border-[#2C67ED]/35 bg-[#2C67ED]/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#60A5FA]">
                          {edu.employmentTag}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleExpand(edu)}
                          aria-expanded={expandedId === edu.id}
                          className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-slate-300 hover:text-white"
                        >
                          <span>
                            {expandedId === edu.id ? "Tutup Detail" : "Detail Kontribusi"}
                          </span>
                          {expandedId === edu.id ? (
                            <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                      </div>

                      {expandedId === edu.id ? (
                        <ul className="mt-4 space-y-2 border-t border-white/10 pt-3 text-xs leading-relaxed text-[#CBD5E1]">
                          {edu.responsibilities.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span className="text-[#60A5FA]" aria-hidden="true">
                                ✦
                              </span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-emerald-400/30 bg-emerald-500/15 text-emerald-400">
                <Briefcase className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="text-xl font-bold tracking-tight text-white">
                Career Milestones
              </h3>
            </div>

            <ol className="relative space-y-6 border-l border-white/15 pl-8">
              {PORTFOLIO_CONFIG.experiences.slice(0, 3).map((exp, idx) => {
                const OrgIcon = ORG_ICON_MAP[exp.id] ?? Building2;
                return (
                  <motion.li
                    key={`step-${exp.id}`}
                    initial={reduced ? false : { opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.06 }}
                    className="relative"
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "absolute -left-[45px] top-1 grid h-8 w-8 place-items-center rounded-full font-mono text-xs font-bold",
                        idx === 0
                          ? "bg-[#2C67ED] text-white shadow-[0_0_24px_rgba(44,103,237,0.7)]"
                          : "border border-white/20 bg-[#0B1120] text-[#94A3B8]"
                      )}
                    >
                      {idx + 1}
                    </span>

                    <div className="rounded-2xl border border-white/10 bg-[#0B1120]/85 p-5 transition-colors hover:border-[#2C67ED]/50">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-3">
                          <span
                            style={{
                              backgroundColor: `${exp.accentColor}1E`,
                              color: exp.accentColor,
                              borderColor: `${exp.accentColor}45`,
                            }}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"
                          >
                            <OrgIcon className="h-5 w-5" aria-hidden="true" />
                          </span>
                          <div>
                            <h4 className="text-base font-bold tracking-tight text-white">
                              {exp.roleOrMajor}
                            </h4>
                            <p className="text-xs font-semibold text-[#60A5FA]">
                              {exp.organization}
                            </p>
                          </div>
                        </div>
                        <span className="rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] text-slate-200">
                          {exp.period}
                        </span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[#94A3B8]">
                        {exp.summary}
                      </p>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </div>
        </div>

        {/* Sub-section 2: 2-Column Bento Work Experience Cards */}
        <div className="mt-16">
          <div className="mb-6 flex items-center gap-2.5">
            <Sparkles className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#60A5FA]">
              DETAIL PENGALAMAN KERJA (BENTO VIEW)
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {PORTFOLIO_CONFIG.experiences.map((exp, idx) => {
              const OrgIcon = ORG_ICON_MAP[exp.id] ?? Building2;
              return (
                <motion.article
                  key={exp.id}
                  initial={reduced ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.18 }}
                  transition={{ duration: 0.45, delay: idx * 0.05 }}
                  className="flex flex-col rounded-2xl border border-white/10 bg-[#0B1120]/85 p-6 shadow-xl backdrop-blur-md transition-colors hover:border-[#2C67ED]/55"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span
                        style={{
                          backgroundColor: `${exp.accentColor}1E`,
                          color: exp.accentColor,
                          borderColor: `${exp.accentColor}45`,
                        }}
                        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border"
                      >
                        <OrgIcon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h4 className="text-lg font-bold tracking-tight text-white">
                        {exp.roleOrMajor}
                      </h4>
                    </div>
                    {exp.durationBadge ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 font-mono text-xs font-semibold text-emerald-300">
                        <span
                          className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                          aria-hidden="true"
                        />
                        <span>{exp.durationBadge}</span>
                      </span>
                    ) : null}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <span className="text-base font-bold text-[#60A5FA]">
                      {exp.organization}
                    </span>
                    <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-[#CBD5E1]">
                      {exp.employmentTag}
                    </span>
                    <span className="font-mono text-xs text-[#94A3B8]">{exp.period}</span>
                  </div>

                  <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {exp.responsibilities.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-0.5 shrink-0 text-[#60A5FA]">
                          ✦
                        </span>
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
