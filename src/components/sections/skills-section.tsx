"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  Atom,
  Boxes,
  Code2,
  Container,
  Database,
  Figma,
  GitBranch,
  Globe,
  Layers,
  Server,
  ShieldCheck,
  Zap,
} from "lucide-react";
import {
  skillCards,
  type ObjectiveSkillLevel,
  type SkillCardItem,
  type SkillFilterCategory,
} from "@content/skills";
import { cn } from "@/lib/utils";
import { BlurFade } from "@/components/magicui/blur-fade";

const FILTER_TABS: Array<"All" | SkillFilterCategory> = [
  "All",
  "Frontend",
  "Backend",
  "Tools",
];

const SKILL_ICON_MAP: Record<SkillCardItem["icon"], typeof Code2> = {
  react: Atom,
  nextjs: Globe,
  typescript: Code2,
  tailwind: Layers,
  nodejs: Server,
  postgresql: Database,
  api: ShieldCheck,
  redis: Zap,
  git: GitBranch,
  playwright: Boxes,
  figma: Figma,
  docker: Container,
};

const LEVEL_STYLES: Record<
  ObjectiveSkillLevel,
  { badge: string; barWidth: string }
> = {
  "Core Stack": {
    badge: "border-[#0EA5E9]/35 bg-[#0EA5E9]/[0.12] text-[#38BDF8]",
    barWidth: "w-full",
  },
  Proficient: {
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    barWidth: "w-2/3",
  },
  Familiar: {
    badge: "border-white/[0.12] bg-white/[0.04] text-[#CBD5E1]",
    barWidth: "w-1/2",
  },
};

/**
 * PRD v2.0 S4 — My Skills Section (Filterable 3-Column Grid)
 * - Centered Two-Tone Heading: "My Skills"
 * - Centered Pill Filter Bar: All, Frontend, Backend, Tools
 * - Sleek dark cards with Objective Experience Labels (Core Stack / Proficient / Familiar)
 *   and ZERO subjective percentage bars (no "95%").
 */
export function SkillsSection() {
  const [activeTab, setActiveTab] = useState<"All" | SkillFilterCategory>("All");

  const visibleSkills =
    activeTab === "All"
      ? skillCards
      : skillCards.filter((s) => s.category === activeTab);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-28"
    >
      <BlurFade inView>
        <h2
          id="skills-heading"
          className="text-center text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          My <span className="text-[#0EA5E9]">Skills</span>
        </h2>
      </BlurFade>

      {/* Centered Pill Filter Bar */}
      <div className="mt-8 flex justify-center">
        <div
          role="tablist"
          aria-label="Filter kategori keahlian"
          className="inline-flex flex-wrap justify-center gap-2 rounded-full border border-white/[0.08] bg-[#0C1220] p-1.5"
        >
          {FILTER_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "relative min-h-[40px] rounded-full px-5 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "text-[#050811]"
                    : "text-[#94A3B8] hover:text-[#F8FAFC]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="skills-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0EA5E9]"
                  />
                ) : null}
                <span className="relative z-10">{tab}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Sleek Skill Cards Grid */}
      <motion.div
        layout
        className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {visibleSkills.map((skill) => {
          const Icon = SKILL_ICON_MAP[skill.icon];
          const levelStyle = LEVEL_STYLES[skill.level];
          return (
            <motion.article
              key={skill.id}
              layout
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-2xl border border-white/[0.08] bg-[#0C1220] p-5 transition-all duration-200 hover:border-[#0EA5E9]/40 hover:bg-[#111A2E]"
            >
              {/* Top Row: Cyan Icon + Tech Name + Objective Tier Pill */}
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#0EA5E9]"
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="text-base font-semibold text-[#F8FAFC]">
                    {skill.name}
                  </h3>
                </div>

                <span
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-semibold",
                    levelStyle.badge
                  )}
                >
                  {skill.level}
                </span>
              </div>

              {/* Bottom Row: Concrete Production Usage + Hairline Accent */}
              <p className="mt-3.5 text-xs leading-relaxed text-[#94A3B8]">
                {skill.usage}
              </p>
              <div
                aria-hidden="true"
                className="mt-3.5 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]"
              >
                <div
                  className={cn(
                    "h-full rounded-full bg-[#0EA5E9]/70 transition-all duration-300 group-hover:bg-[#0EA5E9]",
                    levelStyle.barWidth
                  )}
                />
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}
