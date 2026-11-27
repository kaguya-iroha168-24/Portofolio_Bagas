"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { projects } from "@content/projects";
import type { Project } from "@content/types";
import { BlurFade } from "@/components/magicui/blur-fade";
import { ProjectDetailModal } from "@/components/modals/project-detail-modal";
import { trackEvent } from "@/lib/analytics";

/**
 * PRD v2.0 S5 — Project Showcase Section (3-Column Symmetric Grid + Case Study Modal)
 * - Centered Two-Tone Heading: "Project Showcase"
 * - 1-line centered subtitle
 * - 3-column grid (6 best projects) with authentic 16:9 product UI screens
 * - Footer row: Left = Live Demo + GitHub icons; Right = "Lihat Detail ->" opening STAR modal
 * - Bottom centered pill CTA: "Check My GitHub ->"
 */
export function ProjectsShowcaseSection() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  function openProject(project: Project) {
    trackEvent("click_project_card", {
      slug: project.slug,
      title: project.title.id,
      status: project.status,
    });
    setActiveProject(project);
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="mx-auto max-w-6xl px-6 py-24 sm:py-28"
    >
      <BlurFade inView className="mx-auto max-w-2xl text-center">
        <h2
          id="projects-heading"
          className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          Project <span className="text-[#0EA5E9]">Showcase</span>
        </h2>
        <p className="mt-3 text-base text-[#94A3B8]">
          Pilihan proyek terbaik yang saya bangun dengan perhatian penuh pada kualitas
          antarmuka, performa, dan solusi nyata.
        </p>
      </BlurFade>

      {/* Symmetric 3-Column Project Grid */}
      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 6).map((project, idx) => (
          <BlurFade key={project.slug} inView delay={idx * 0.04} className="h-full">
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-[#0C1220] transition-all duration-200 hover:-translate-y-1 hover:border-[#0EA5E9]/40 hover:bg-[#111A2E]">
              {/* Clickable 16:9 Product UI Thumbnail */}
              <button
                type="button"
                onClick={() => openProject(project)}
                aria-label={`Buka detail studi kasus: ${project.title.id}`}
                className="relative aspect-video w-full overflow-hidden border-b border-white/[0.08] bg-[#050811] text-left focus-visible:outline-none"
              >
                <Image
                  src={project.thumbnail}
                  alt={project.thumbnailAlt.id}
                  width={1280}
                  height={720}
                  priority={idx < 3}
                  unoptimized={project.thumbnail.endsWith(".svg")}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                {project.ndaProtected ? (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#0EA5E9]/40 bg-[#050811]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#38BDF8]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    NDA
                  </span>
                ) : null}
              </button>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-5">
                {/* Tech Stack Pills (2-4 compact dark pills) */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/[0.08] bg-[#050811]/80 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#94A3B8]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Clear Professional Title */}
                <h3 className="mt-3.5 text-base leading-snug font-bold text-[#F8FAFC] transition-colors group-hover:text-[#0EA5E9]">
                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="text-left focus-visible:outline-none"
                  >
                    {project.title.id}
                  </button>
                </h3>

                {/* Max 2-Line Concise Description */}
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#94A3B8]">
                  {project.summary.id}
                </p>

                {/* Action Footer Row */}
                <div className="mt-auto flex items-center justify-between border-t border-white/[0.08] pt-4 mt-5">
                  <div className="flex items-center gap-1.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Live Demo — ${project.title.id}`}
                        onClick={() =>
                          trackEvent("click_external_demo", {
                            slug: project.slug,
                            target: "live_demo",
                          })
                        }
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] bg-[#050811]/70 text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub Repository — ${project.title.id}`}
                        onClick={() =>
                          trackEvent("click_external_demo", {
                            slug: project.slug,
                            target: "github_repo",
                          })
                        }
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.08] bg-[#050811]/70 text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>

                  <button
                    type="button"
                    onClick={() => openProject(project)}
                    className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#0EA5E9] transition-colors hover:text-[#38BDF8]"
                  >
                    <span>Lihat Detail</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          </BlurFade>
        ))}
      </div>

      {/* Centered Bottom Pill CTA */}
      <div className="mt-12 flex justify-center">
        <a
          href={candidateProfile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0EA5E9] px-8 py-3 text-sm font-bold text-[#050811] shadow-[0_0_24px_rgba(14,165,233,0.22)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#38BDF8]"
        >
          <span>Check My GitHub</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </div>

      <ProjectDetailModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
      />
    </section>
  );
}
