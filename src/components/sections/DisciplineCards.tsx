import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

/**
 * Act 5B: Stacked Discipline Feature Cards (Ref 2 — PRDPortofolio.md §5 Act 5B)
 * - Left: Bold uppercase discipline title, 3-line value description, blue "View Project" CTA -> /portfolio/:category
 * - Right: Contrasted dark mockup frame preview
 */
export function DisciplineCards() {
  const reduced = useReducedMotionPref();

  return (
    <section
      aria-labelledby="disciplines-heading"
      className="relative py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#2C67ED]">
            CORE DISCIPLINES
          </span>
          <h2
            id="disciplines-heading"
            className="mt-2 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-extrabold tracking-tight text-zinc-950"
          >
            Bidang Keahlian &amp;{" "}
            <span className="font-editorial-serif font-normal text-[#2C67ED]">
              Layanan Utama
            </span>
          </h2>
        </div>

        <div className="mt-12 space-y-6">
          {PORTFOLIO_CONFIG.disciplines.map((disc, idx) => (
            <motion.article
              key={disc.slug}
              initial={reduced ? false : { opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-center gap-8 overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-xl sm:p-8 lg:grid-cols-12 lg:p-10"
            >
              {/* Left Narrative Column */}
              <div className="flex flex-col items-start lg:col-span-6">
                <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#2C67ED]">
                  {disc.eyebrow}
                </span>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-zinc-950 sm:text-3xl">
                  {disc.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
                  {disc.description}
                </p>
                <p className="mt-4 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1 font-mono text-xs font-semibold text-zinc-700">
                  {disc.stats}
                </p>

                <Link
                  to={`/portfolio/${disc.slug}`}
                  className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2C67ED] px-6 py-2.5 text-sm font-bold text-white shadow-[0_8px_24px_rgba(44,103,237,0.3)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
                >
                  <span>View Project</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              {/* Right Mockup Visual Frame */}
              <div
                className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${disc.brandGradient} p-3 lg:col-span-6`}
              >
                <div className="aspect-[16/10] overflow-hidden rounded-xl border border-white/10 bg-[#050510]">
                  <img
                    src={disc.previewImage}
                    alt={`Pratinjau ${disc.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
