import { motion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { TechLogo } from "@/components/ui/TechLogo";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

/**
 * Act 3C: Skills & Software Proficiency Bar + Official Brand Logo Marquee
 */
export function SkillsMatrix() {
  const reduced = useReducedMotionPref();
  const marqueeTools = [...PORTFOLIO_CONFIG.toolMarquee, ...PORTFOLIO_CONFIG.toolMarquee];

  return (
    <section
      aria-labelledby="skills-matrix-heading"
      className="bg-topo-dark relative overflow-hidden py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#60A5FA]">
            TOOLS &amp; PROFICIENCY
          </span>
          <h2
            id="skills-matrix-heading"
            className="mt-3 text-[clamp(1.875rem,3.4vw,2.85rem)] font-extrabold tracking-tight text-white"
          >
            Tech Stack &amp;{" "}
            <span className="font-editorial-serif font-normal text-[#60A5FA]">
              Software Mastery
            </span>
          </h2>
        </div>

        {/* Top Row: Official Multicolor Brand Logo Marquee (pause on hover) */}
        <div className="marquee-wrap relative mt-10 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1120]/75 py-5 backdrop-blur-md">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0B1120] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0B1120] to-transparent"
          />

          <div
            className={
              reduced
                ? "flex flex-wrap justify-center gap-3 px-4"
                : "animate-tool-marquee flex w-max items-center gap-4 px-4"
            }
          >
            {(reduced ? PORTFOLIO_CONFIG.toolMarquee : marqueeTools).map((tool, idx) => (
              <div
                key={`${tool.name}-${idx}`}
                className="flex shrink-0 items-center gap-3 rounded-xl border border-white/10 bg-[#050510]/85 px-4 py-2.5 transition-colors hover:border-[#2C67ED]/60"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-white/[0.04]">
                  <TechLogo name={tool.name} className="h-5 w-5" />
                </span>
                <span className="text-sm font-semibold text-white">{tool.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Brand-Matched Color-Coded Gradient Progress Bars */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PORTFOLIO_CONFIG.skillBars.map((skill, idx) => (
            <div
              key={skill.id}
              className="rounded-2xl border border-white/10 bg-[#0B1120]/85 p-5 backdrop-blur-md"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold tracking-tight text-white sm:text-base">
                    {skill.name}
                  </h3>
                  <p className="font-mono text-[11px] text-[#94A3B8]">{skill.category}</p>
                </div>
                <span className="font-mono text-xs font-semibold text-[#60A5FA]">
                  {skill.levelLabel}
                </span>
              </div>

              <div
                role="progressbar"
                aria-label={skill.name}
                aria-valuenow={skill.level}
                aria-valuemin={0}
                aria-valuemax={100}
                className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-white/10"
              >
                <motion.div
                  initial={reduced ? { width: `${skill.level}%` } : { width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.75,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ backgroundImage: skill.gradient }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
