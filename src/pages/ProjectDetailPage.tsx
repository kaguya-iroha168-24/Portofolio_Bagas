import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronUp,
  Code2,
  ExternalLink,
  Github,
  Maximize2,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { ModalLightbox, type LightboxItem } from "@/components/ui/ModalLightbox";
import { TechLogo } from "@/components/ui/TechLogo";
import { NotFoundPage } from "./NotFoundPage";
import { cn } from "@/lib/cn";

/**
 * Sub-Page 1: Project Case Study Detail (/project/:slug)
 * PRDPortofolio.md §5 Sub-Halaman 1 (Ref 1 + Ref 3)
 */
export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = PORTFOLIO_CONFIG.projects.findIndex((p) => p.slug === slug);
  const project = index >= 0 ? PORTFOLIO_CONFIG.projects[index] : undefined;

  const [activeImage, setActiveImage] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    setActiveImage(0);
    setExpanded(false);
    if (project) {
      document.title = `${project.title} — ${PORTFOLIO_CONFIG.owner.fullName}`;
    }
  }, [slug, project]);

  if (!project) {
    return <NotFoundPage />;
  }

  const gallery = project.galleryUrls.length > 0 ? project.galleryUrls : [project.thumbnailUrl];
  const prevProject =
    PORTFOLIO_CONFIG.projects[
      (index - 1 + PORTFOLIO_CONFIG.projects.length) % PORTFOLIO_CONFIG.projects.length
    ];
  const nextProject =
    PORTFOLIO_CONFIG.projects[(index + 1) % PORTFOLIO_CONFIG.projects.length];

  return (
    <main className="bg-topo-dark relative min-h-screen overflow-hidden pt-28 pb-24 text-white">
      {/* Ambient Radial Cobalt Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#2C67ED]/20 blur-[130px]"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-12">
        {/* Top Navigation: <- Back + Breadcrumb */}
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
              Projects
            </Link>
            <span className="mx-2 text-[#64748B]">&gt;</span>
            <span className="text-[#60A5FA]">{project.title}</span>
          </nav>
        </div>

        {/* Hero Visual Showcase + Multi-Image Gallery + Open Fullscreen */}
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/15 bg-[#050510] p-2.5 shadow-2xl">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#050510]">
            <img
              src={gallery[activeImage] ?? project.thumbnailUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
            <button
              type="button"
              onClick={() =>
                setLightboxItem({
                  title: project.title,
                  subtitle: `${project.role} · ${project.client} (${project.year})`,
                  badge: project.categoryLabel,
                  imageUrl: gallery[activeImage] ?? project.thumbnailUrl,
                })
              }
              className="absolute right-4 bottom-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/20 bg-[#050510]/85 px-4 py-1.5 font-mono text-xs font-semibold text-white backdrop-blur-md transition-colors hover:border-[#2C67ED] hover:bg-[#2C67ED]"
            >
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Open Fullscreen ↗</span>
            </button>
          </div>

          {gallery.length > 1 ? (
            <div className="mt-2.5 flex gap-2.5 overflow-x-auto pb-1">
              {gallery.map((imgUrl, idx) => (
                <button
                  key={imgUrl}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-label={`Tampilkan gambar ${idx + 1}`}
                  className={cn(
                    "aspect-[16/10] w-28 shrink-0 overflow-hidden rounded-xl border-2 transition-all",
                    activeImage === idx
                      ? "border-[#2C67ED]"
                      : "border-transparent opacity-60 hover:opacity-100"
                  )}
                >
                  <img
                    src={imgUrl}
                    alt={`${project.title} preview ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          ) : null}
        </div>

        {/* Title, Metadata & Actions */}
        <div className="mt-10">
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
            <span className="rounded-full border border-[#2C67ED]/40 bg-[#2C67ED]/15 px-3 py-1 font-bold text-[#60A5FA]">
              {project.categoryLabel}
            </span>
            <span className="text-[#94A3B8]">
              {project.year} · {project.role} · {project.client}
            </span>
          </div>

          <h1 className="mt-4 text-[clamp(1.875rem,4vw,3rem)] leading-[1.12] font-extrabold tracking-tight text-white">
            {project.title}
          </h1>

          {/* Expandable Full Description */}
          <div className="mt-5 rounded-2xl border border-white/10 bg-[#0B1120]/80 p-6">
            <p
              className={cn(
                "text-base leading-relaxed text-[#CBD5E1]",
                !expanded && "line-clamp-3"
              )}
            >
              {project.fullDescription}
            </p>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="mt-3 inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#60A5FA] hover:text-white"
            >
              <span>{expanded ? "Sembunyikan" : "Lihat selengkapnya"}</span>
              {expanded ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>

          {/* External Action Buttons */}
          <div className="mt-6 flex flex-wrap gap-3">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2C67ED] px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(44,103,237,0.45)] transition-colors hover:bg-[#1D4ED8]"
              >
                <span>Live Preview</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:border-[#2C67ED]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                <span>Source Code (GitHub)</span>
              </a>
            ) : null}
          </div>

          {/* </> Technologies Used */}
          <div className="mt-10">
            <h2 className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.2em] text-[#60A5FA]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <span>Technologies Used</span>
            </h2>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {project.techStack.map((tech) => (
                <span
                  key={tech.name}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0B1120] px-4 py-2 font-mono text-xs font-semibold text-white"
                >
                  <TechLogo name={tech.name} className="h-4 w-4" />
                  <span>{tech.name}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Problem -> Solution -> Impact Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-[#0B1120]/80 p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-rose-400">
                01 · Problem
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {project.problem}
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#0B1120]/80 p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#60A5FA]">
                02 · Solution
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {project.solution}
              </p>
            </div>
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.07] p-5">
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-emerald-400">
                03 · Impact
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white">{project.impact}</p>
            </div>
          </div>

          {/* Key Highlights */}
          <div className="mt-8 rounded-2xl border border-white/10 bg-[#0B1120]/80 p-6">
            <h2 className="text-lg font-bold text-white">Key Highlights &amp; Fitur Utama</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
              {project.highlights.map((h, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-[#60A5FA]" aria-hidden="true">
                    ✦
                  </span>
                  <span>{h}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Previous / Next Project Navigation */}
          <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2">
            {prevProject ? (
              <Link
                to={`/project/${prevProject.slug}`}
                className="group flex flex-col rounded-2xl border border-white/10 bg-[#0B1120]/70 p-5 transition-colors hover:border-[#2C67ED]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  Previous Project
                </span>
                <span className="mt-1.5 text-base font-bold text-white group-hover:text-[#60A5FA]">
                  {prevProject.title}
                </span>
              </Link>
            ) : null}

            {nextProject ? (
              <Link
                to={`/project/${nextProject.slug}`}
                className="group flex flex-col items-end rounded-2xl border border-white/10 bg-[#0B1120]/70 p-5 text-right transition-colors hover:border-[#2C67ED]"
              >
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#94A3B8]">
                  Next Project
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="mt-1.5 text-base font-bold text-white group-hover:text-[#60A5FA]">
                  {nextProject.title}
                </span>
              </Link>
            ) : null}
          </div>
        </div>
      </div>

      <ModalLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </main>
  );
}
