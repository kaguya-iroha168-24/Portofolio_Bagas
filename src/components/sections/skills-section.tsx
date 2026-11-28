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
import { dict, tr } from "@content/i18n-v2";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { BlurFade } from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";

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
  Production: {
    badge: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    barWidth: "w-2/3",
  },
  Familiar: {
    badge: "border-white/[0.14] bg-white/[0.05] text-[#CBD5E1]",
    barWidth: "w-1/2",
  },
};

/**
 * Restored Compact v2.2 Skills Section (Filterable 3-Column Spotlight Glass Grid)
 * - Staggered smooth reveal on tab switch
 * - Objective badges only (Core Stack / Production / Familiar) — ZERO subjective "%"
 * - Synced with global ID | EN locale toggle
 */
export function SkillsSection() {
  const { locale } = useApp();
  const [activeTab, setActiveTab] = useState<"All" | SkillFilterCategory>("All");

  const visibleSkills =
    activeTab === "All"
      ? skillCards
      : skillCards.filter((s) => s.category === activeTab);

  const tabLabelMap: Record<"All" | SkillFilterCategory, string> = {
    All: tr(dict.skills.tabs.all, locale),
    Frontend: tr(dict.skills.tabs.frontend, locale),
    Backend: tr(dict.skills.tabs.backend, locale),
    Tools: tr(dict.skills.tabs.tools, locale),
  };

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
          {tr(dict.skills.headingFirst, locale)}{" "}
          <span className="text-[#0EA5E9]">
            {tr(dict.skills.headingSecond, locale)}
          </span>
        </h2>
      </BlurFade>

      {/* Centered Glass Pill Filter Bar */}
      <div className="mt-8 flex justify-center">
        <div
          role="tablist"
          aria-label={tr(dict.skills.filterAria, locale)}
          className="inline-flex flex-wrap justify-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass-surface)] p-1.5 backdrop-blur-md"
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
                    ? "text-[#050814]"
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
                <span className="relative z-10">{tabLabelMap[tab]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3-Column Spotlight Glass Cards with Stagger Transition */}
      <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map((skill, idx) => {
          const Icon = SKILL_ICON_MAP[skill.icon];
          const levelStyle = LEVEL_STYLES[skill.level];
          return (
            <motion.div
              key={`${activeTab}-${skill.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.22,
                delay: Math.min(idx * 0.03, 0.18),
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <SpotlightCard as="article" className="group h-full p-5">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]"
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

                <p className="mt-3.5 text-xs leading-relaxed text-[#94A3B8]">
                  {skill.usage[locale]}
                </p>
                <div
                  aria-hidden="true"
                  className="mt-3.5 h-[2px] w-full overflow-hidden rounded-full bg-white/[0.06]"
                >
                  <div
                    className={cn(
                      "h-full rounded-full bg-[#0EA5E9]/70 transition-all duration-300 group-hover:bg-[#38BDF8]",
                      levelStyle.barWidth
                    )}
                  />
                </div>
              </SpotlightCard>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
