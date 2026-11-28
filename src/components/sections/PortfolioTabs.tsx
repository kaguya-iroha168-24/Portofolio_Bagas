import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Award, Code2, Cpu, ExternalLink, Medal, ZoomIn } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { PortfolioTabKey } from "./ThreeDFolders";
import type { LightboxItem } from "@/components/ui/ModalLightbox";
import { TechLogo } from "@/components/ui/TechLogo";
import type { ProjectCategory } from "@/types/portfolio";
import { cn } from "@/lib/cn";

interface PortfolioTabsProps {
  activeTab: PortfolioTabKey;
  onChangeTab: (tab: PortfolioTabKey) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

const HUB_TABS: Array<{ id: PortfolioTabKey; label: string; icon: typeof Code2 }> = [
  { id: "projects", label: "Projects", icon: Code2 },
  { id: "certificates", label: "Certificates", icon: Medal },
  { id: "awards", label: "Awards", icon: Award },
  { id: "tech", label: "Tech Stack", icon: Cpu },
];

const PROJECT_FILTERS: Array<{ id: "all" | ProjectCategory; label: string }> = [
  { id: "all", label: "All" },
  { id: "web-dev", label: "Web App" },
  { id: "ui-ux", label: "UI/UX" },
  { id: "motion-3d", label: "3D & Motion" },
];

/**
 * Act 5C: Unified 4-Tab Portfolio Hub (Upgraded Image 13 — Authentic Multicolor Brand Logos!)
 */
export function PortfolioTabs({
  activeTab,
  onChangeTab,
  onOpenLightbox,
}: PortfolioTabsProps) {
  const [projectFilter, setProjectFilter] = useState<"all" | ProjectCategory>("all");

  const filteredProjects =
    projectFilter === "all"
      ? PORTFOLIO_CONFIG.projects
      : PORTFOLIO_CONFIG.projects.filter((p) => p.category === projectFilter);

  const certificates = PORTFOLIO_CONFIG.credentials.filter((c) => c.type === "certificate");
  const awards = PORTFOLIO_CONFIG.credentials.filter((c) => c.type === "award");

  return (
    <section
      id="portfolio"
      aria-labelledby="portfolio-hub-heading"
      className="relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2C67ED]">
            PORTFOLIO HUB
          </span>
          <h2
            id="portfolio-hub-heading"
            className="mt-2 text-[clamp(2.1rem,4vw,3.35rem)] font-extrabold tracking-tight text-zinc-950"
          >
            Portofolio
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Eksplorasi proyek produksi, sertifikasi profesional, penghargaan, dan seluruh
            teknologi inti.
          </p>
        </div>

        {/* Segmented Capsule Tab Bar */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label="Tab Portofolio Hub"
            className="inline-flex max-w-full flex-wrap justify-center gap-1.5 rounded-3xl border border-zinc-200 bg-white p-1.5 shadow-md sm:rounded-full"
          >
            {HUB_TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  id={`tab-${tab.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${tab.id}`}
                  onClick={() => onChangeTab(tab.id)}
                  className={cn(
                    "relative inline-flex min-h-[44px] items-center gap-2 rounded-full px-5 py-2 text-sm font-semibold transition-colors",
                    isActive ? "text-white" : "text-zinc-600 hover:text-zinc-950"
                  )}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="portfolioHubTabPill"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-[#2C67ED] shadow-[0_6px_18px_rgba(44,103,237,0.35)]"
                    />
                  ) : null}
                  <Icon className="relative z-10 h-4 w-4" aria-hidden="true" />
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Tab Panel 1: Projects */}
        {activeTab === "projects" ? (
          <div
            role="tabpanel"
            id="panel-projects"
            aria-labelledby="tab-projects"
            className="mt-10"
          >
            <div className="mb-8 flex flex-wrap justify-center gap-2">
              {PROJECT_FILTERS.map((f) => {
                const active = projectFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setProjectFilter(f.id)}
                    aria-pressed={active}
                    className={cn(
                      "min-h-[38px] rounded-full border px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                      active
                        ? "border-[#2C67ED] bg-[#2C67ED]/10 text-[#1D4ED8]"
                        : "border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400 hover:text-zinc-950"
                    )}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <article
                  key={project.id}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition-all hover:-translate-y-1 hover:border-[#2C67ED]/40 hover:shadow-xl"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onOpenLightbox({
                        title: project.title,
                        subtitle: `${project.role} · ${project.client} (${project.year})`,
                        badge: project.categoryLabel,
                        imageUrl: project.thumbnailUrl,
                      })
                    }
                    aria-label={`Perbesar pratinjau ${project.title}`}
                    className="relative aspect-[16/10] w-full overflow-hidden bg-[#050510] text-left"
                  >
                    <img
                      src={project.thumbnailUrl}
                      alt={project.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <span className="absolute right-3 bottom-3 grid h-9 w-9 place-items-center rounded-full bg-[#050510]/80 text-white opacity-0 backdrop-blur-md transition-opacity group-hover:opacity-100">
                      <ZoomIn className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-500">
                      <span>{project.categoryLabel}</span>
                      <span>{project.year}</span>
                    </div>

                    <h3 className="mt-1.5 text-lg leading-snug font-bold tracking-tight text-zinc-950">
                      {project.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-zinc-600">
                      {project.shortDescription}
                    </p>

                    {/* Official Tech Logos Row */}
                    <ul className="mt-4 mb-5 flex items-center gap-2" aria-label="Teknologi yang digunakan">
                      {project.techStack.map((t) => (
                        <li
                          key={t.name}
                          title={t.name}
                          className="grid h-8 w-8 place-items-center rounded-lg border border-zinc-200 bg-zinc-50 transition-colors hover:border-[#2C67ED]/50 hover:bg-white"
                        >
                          <span role="img" aria-label={t.name}>
                            <TechLogo name={t.name} className="h-4 w-4" />
                          </span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto flex items-center justify-between border-t border-zinc-100 pt-4">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-zinc-600 hover:text-[#2C67ED]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span />
                      )}

                      <Link
                        to={`/project/${project.slug}`}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#2C67ED] px-4 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                      >
                        <span>Details →</span>
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        ) : null}

        {/* Tab Panel 2: Certificates */}
        {activeTab === "certificates" ? (
          <div
            role="tabpanel"
            id="panel-certificates"
            aria-labelledby="tab-certificates"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
          >
            {certificates.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: cert.title,
                    subtitle: `${cert.issuer} · ${cert.issuedDate}`,
                    badge: cert.badgeLabel,
                    imageUrl: cert.imageUrl,
                    externalUrl: cert.credentialUrl,
                    externalLabel: "Verifikasi Sertifikat",
                  })
                }
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#2C67ED]/50 hover:shadow-xl"
              >
                <div className="aspect-[1200/850] overflow-hidden bg-[#050510]">
                  <img
                    src={cert.imageUrl}
                    alt={cert.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 p-5">
                  <div>
                    <p className="font-mono text-xs font-semibold text-[#1D4ED8]">
                      {cert.issuer} · {cert.issuedDate}
                    </p>
                    <h3 className="mt-1 text-base font-bold tracking-tight text-zinc-950">
                      {cert.title}
                    </h3>
                  </div>
                  <span className="shrink-0 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 font-mono text-xs font-bold text-emerald-700">
                    {cert.badgeLabel}
                  </span>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Tab Panel 3: Awards */}
        {activeTab === "awards" ? (
          <div
            role="tabpanel"
            id="panel-awards"
            aria-labelledby="tab-awards"
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {awards.map((award) => (
              <button
                key={award.id}
                type="button"
                onClick={() =>
                  onOpenLightbox({
                    title: award.title,
                    subtitle: `${award.issuer} · ${award.issuedDate}`,
                    badge: award.badgeLabel,
                    imageUrl: award.imageUrl,
                  })
                }
                className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white text-left shadow-sm transition-all hover:-translate-y-1 hover:border-[#2C67ED]/50 hover:shadow-xl"
              >
                <div className="aspect-[1200/850] overflow-hidden bg-[#050510]">
                  <img
                    src={award.imageUrl}
                    alt={award.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full border border-amber-300 bg-amber-50 px-3 py-0.5 font-mono text-xs font-bold text-amber-800">
                    {award.badgeLabel}
                  </span>
                  <h3 className="mt-2 text-base font-bold tracking-tight text-zinc-950">
                    {award.title}
                  </h3>
                  <p className="mt-1 text-xs text-zinc-600">
                    {award.issuer} · {award.issuedDate}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : null}

        {/* Tab Panel 4: Tech Stack — Authentic Official Multicolor Brand Logos! */}
        {activeTab === "tech" ? (
          <div
            role="tabpanel"
            id="panel-tech"
            aria-labelledby="tab-tech"
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {PORTFOLIO_CONFIG.techStackGrid.map((tech) => (
              <div
                key={tech.name}
                className="group flex flex-col items-center rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm transition-all duration-200 hover:-translate-y-1.5 hover:border-[#2C67ED]/50 hover:shadow-xl"
              >
                <span className="grid h-14 w-14 place-items-center rounded-2xl border border-zinc-100 bg-zinc-50/80 transition-transform duration-300 group-hover:scale-110 group-hover:bg-white">
                  <TechLogo name={tech.name} className="h-9 w-9" />
                </span>
                <h3 className="mt-3.5 text-sm font-bold tracking-tight text-zinc-950">
                  {tech.name}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] text-zinc-500">{tech.role}</p>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
