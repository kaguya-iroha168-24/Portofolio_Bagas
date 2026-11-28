import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { TechLogo } from "@/components/ui/TechLogo";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

/**
 * Act 5A: Sticky Horizontal Featured Showcase Rail
 * Upgraded per user feedback (Image 10):
 * - Keeps the crisp horizontal rail layout
 * - Replaces text tech tags (Node.js, React, Redis, etc.) with sleek Official Brand Logos
 * - Upgraded Bricolage Grotesque + DM Sans editorial card typography
 */
export function HorizontalGallery() {
  const reduced = useReducedMotionPref();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const featured = PORTFOLIO_CONFIG.projects.filter((p) => p.isFeatured);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px)", () => {
      const getScrollAmount = () =>
        Math.max(0, track.scrollWidth - section.clientWidth + 96);

      if (getScrollAmount() <= 40) return;

      gsap.to(track, {
        x: () => -getScrollAmount(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top 16%",
          end: () => `+=${getScrollAmount()}`,
          pin: true,
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-rail-heading"
      className="relative overflow-hidden py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2C67ED]">
              CURATED HIGHLIGHTS
            </span>
            <h2
              id="featured-rail-heading"
              className="mt-2 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-extrabold tracking-tight text-zinc-950"
            >
              Featured{" "}
              <span className="font-editorial-serif font-normal text-[#2C67ED]">
                Showcase Rail
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-zinc-600">
            Gulir horizontal untuk menelusuri karya unggulan dengan dampak terukur di
            produksi.
          </p>
        </div>
      </div>

      {/* Horizontal Track */}
      <div
        ref={trackRef}
        className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto px-4 pb-6 sm:px-6 lg:overflow-visible lg:px-12"
      >
        {featured.map((project, idx) => (
          <article
            key={project.id}
            className="group flex w-[84vw] max-w-[440px] shrink-0 snap-center flex-col overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl lg:w-[440px]"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#050510]">
              <img
                src={project.thumbnailUrl}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-3 left-3 rounded-full bg-[#050510]/85 px-3 py-1 font-mono text-[11px] font-semibold text-[#60A5FA] backdrop-blur-md">
                0{idx + 1} · {project.categoryLabel}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <p className="font-mono text-xs text-zinc-500">
                {project.role} · {project.year}
              </p>
              <h3 className="mt-1.5 text-xl leading-snug font-bold tracking-tight text-zinc-950">
                {project.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                {project.shortDescription}
              </p>

              {/* Official Tech Logos Only + Case Study CTA */}
              <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                <ul className="flex items-center gap-2" aria-label="Teknologi yang digunakan">
                  {project.techStack.map((t) => (
                    <li
                      key={t.name}
                      title={t.name}
                      className="grid h-9 w-9 place-items-center rounded-xl border border-zinc-200 bg-zinc-50/90 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2C67ED]/50 hover:bg-white hover:shadow-sm"
                    >
                      <span role="img" aria-label={t.name}>
                        <TechLogo name={t.name} className="h-5 w-5" />
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/project/${project.slug}`}
                  className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-full bg-[#2C67ED] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
