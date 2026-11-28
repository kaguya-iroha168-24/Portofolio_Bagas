import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowUpRight, Smartphone } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { ProjectCategory } from "@/types/portfolio";
import { NotFoundPage } from "./NotFoundPage";
import { cn } from "@/lib/cn";

/**
 * Sub-Page 2: Category & Brand-Colored Campaign Showcase (/portfolio/:category)
 * PRDPortofolio.md §5 Sub-Halaman 2 (Ref 2)
 */
export function CategoryShowcasePage() {
  const { category } = useParams<{ category: string }>();
  const discipline = PORTFOLIO_CONFIG.disciplines.find(
    (d) => d.slug === (category as ProjectCategory)
  );

  const [activeSubFilter, setActiveSubFilter] = useState("All");

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setActiveSubFilter("All");
    if (discipline) {
      document.title = `${discipline.title} — ${PORTFOLIO_CONFIG.owner.fullName}`;
    }
  }, [category, discipline]);

  if (!discipline) {
    return <NotFoundPage />;
  }

  const categoryProjects = PORTFOLIO_CONFIG.projects.filter(
    (p) => p.category === discipline.slug
  );
  const visibleProjects =
    activeSubFilter === "All"
      ? categoryProjects
      : categoryProjects.filter(
          (p) => p.subCategory.toLowerCase() === activeSubFilter.toLowerCase()
        );

  return (
    <main className="bg-topo-dark relative min-h-screen pt-28 pb-24 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        {/* Top Bar: Back + Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/#portfolio"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/80 px-5 py-2 text-xs font-bold text-white transition-colors hover:border-[#2C67ED] hover:bg-[#2C67ED]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </Link>

          <nav aria-label="Breadcrumb" className="font-mono text-xs text-[#94A3B8]">
            <Link to="/#portfolio" className="hover:text-white">
              Portfolio
            </Link>
            <span className="mx-2 text-[#64748B]">&gt;</span>
            <span className="text-[#60A5FA]">{discipline.title}</span>
          </nav>
        </div>

        {/* Header */}
        <div className="mt-10 max-w-3xl">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#60A5FA]">
            {discipline.eyebrow}
          </span>
          <h1 className="mt-2 text-[clamp(2rem,4.5vw,3.5rem)] leading-[1.08] font-extrabold tracking-tight text-white">
            {discipline.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#CBD5E1]">
            {discipline.description}
          </p>
        </div>

        {/* Sub-Filter Pill Bar */}
        <div className="mt-8 flex flex-wrap gap-2">
          {discipline.subFilters.map((filter) => {
            const active = activeSubFilter === filter;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActiveSubFilter(filter)}
                aria-pressed={active}
                className={cn(
                  "min-h-[40px] rounded-full border px-5 py-1.5 font-mono text-xs font-semibold transition-colors",
                  active
                    ? "border-[#2C67ED] bg-[#2C67ED] text-white"
                    : "border-white/15 bg-[#0B1120] text-[#94A3B8] hover:border-[#2C67ED]/60 hover:text-white"
                )}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Full-Width Brand-Colored Campaign Banners + Device Mockups (Ref 2) */}
        <div className="mt-12 space-y-10">
          {visibleProjects.length === 0 ? (
            <div className="rounded-3xl border border-white/10 bg-[#0B1120] p-10 text-center">
              <p className="text-base font-semibold text-white">
                Belum ada proyek pada sub-filter &ldquo;{activeSubFilter}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setActiveSubFilter("All")}
                className="mt-4 rounded-full bg-[#2C67ED] px-5 py-2 text-xs font-bold text-white"
              >
                Tampilkan Semua
              </button>
            </div>
          ) : (
            visibleProjects.map((project) => (
              <section
                key={project.id}
                style={{
                  background: `linear-gradient(135deg, ${project.brandColor} 0%, #050510 85%)`,
                }}
                className="overflow-hidden rounded-[2rem] border border-white/15 p-6 shadow-2xl sm:p-10"
              >
                <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                  {/* Asymmetric Left: Client Identity, Highlights & CTA */}
                  <div className="lg:col-span-5">
                    <span className="inline-block rounded-full border border-white/25 bg-black/30 px-3.5 py-1 font-mono text-xs font-bold text-white backdrop-blur-md">
                      {project.client} · {project.subCategory}
                    </span>

                    <h2 className="mt-4 text-2xl leading-tight font-extrabold text-white sm:text-3xl">
                      {project.title}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-white/85">
                      {project.shortDescription}
                    </p>

                    <ul className="mt-5 space-y-2 text-xs text-white/90">
                      {project.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span aria-hidden="true">✦</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      to={`/project/${project.slug}`}
                      className="mt-7 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-extrabold text-[#050510] transition-transform hover:-translate-y-0.5"
                    >
                      <span>Buka Case Study</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Asymmetric Right: Desktop Showcase + Smartphone Device Mockup */}
                  <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-12 lg:col-span-7">
                    <div className="overflow-hidden rounded-2xl border border-white/20 bg-[#050510] shadow-2xl sm:col-span-8">
                      <img
                        src={project.thumbnailUrl}
                        alt={project.title}
                        loading="lazy"
                        className="aspect-[16/10] w-full object-cover"
                      />
                    </div>

                    {/* Smartphone Mockup Frame */}
                    <div className="mx-auto w-[180px] rounded-[2rem] border-4 border-zinc-800 bg-[#050510] p-2 shadow-2xl sm:col-span-4 sm:w-full">
                      <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-zinc-700" />
                      <div className="overflow-hidden rounded-[1.25rem] border border-white/10 bg-[#0B1120]">
                        <img
                          src={project.thumbnailUrl}
                          alt={`Mobile mockup ${project.title}`}
                          loading="lazy"
                          className="aspect-[9/14] w-full object-cover object-left"
                        />
                        <div className="flex items-center justify-between px-2.5 py-2 font-mono text-[10px] text-[#60A5FA]">
                          <span className="inline-flex items-center gap-1">
                            <Smartphone className="h-3 w-3" aria-hidden="true" />
                            Mobile
                          </span>
                          <span>{project.year}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
