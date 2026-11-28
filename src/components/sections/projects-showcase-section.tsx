"use client";

import Image from "next/image";
import { ArrowRight, ExternalLink, Github, Lock } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { projects } from "@content/projects";
import { dict, tr } from "@content/i18n-v2";
import type { Project } from "@content/types";
import { BlurFade } from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { MagneticWrap } from "@/components/ui/magnetic-button";
import { useApp } from "@/components/providers/app-providers";
import { trackEvent } from "@/lib/analytics";

/**
 * PRD v2.3 S5 — Project Showcase (3-Column Tilt Cards, Specific Role Metadata, Shared STAR Modal)
 */
export function ProjectsShowcaseSection() {
  const { locale, openProjectModal } = useApp();

  function handleOpen(project: Project) {
    trackEvent("click_project_card", {
      slug: project.slug,
      title: project.title[locale],
      status: project.status,
    });
    openProjectModal(project);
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
          {tr(dict.projects.headingFirst, locale)}{" "}
          <span className="text-[#0EA5E9]">
            {tr(dict.projects.headingSecond, locale)}
          </span>
        </h2>
        <p className="mt-3 text-base text-[#CBD5E1]">
          {tr(dict.projects.subtitle, locale)}
        </p>
      </BlurFade>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.slice(0, 6).map((project, idx) => (
          <BlurFade key={project.slug} inView delay={idx * 0.04} className="h-full">
            <SpotlightCard
              as="article"
              tilt
              className="group flex h-full flex-col overflow-hidden"
            >
              {/* Locked 16:10 Aspect Ratio + Native Lazy Loading */}
              <button
                type="button"
                onClick={() => handleOpen(project)}
                aria-label={`${tr(dict.projects.openCaseStudy, locale)}: ${project.title[locale]}`}
                className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[#050814] text-left focus-visible:outline-none"
              >
                <Image
                  src={project.thumbnail}
                  alt={project.thumbnailAlt[locale]}
                  width={1280}
                  height={720}
                  loading="lazy"
                  unoptimized={project.thumbnail.endsWith(".svg")}
                  className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                />
                {project.ndaProtected ? (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full border border-[#0EA5E9]/40 bg-[#050814]/90 px-2.5 py-1 font-mono text-[10px] font-bold text-[#38BDF8]">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    NDA
                  </span>
                ) : null}
              </button>

              <div className="flex flex-1 flex-col p-5">
                {/* Monospace Tech Stack Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.tools.slice(0, 3).map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full border border-white/[0.1] bg-[#050814]/70 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#CBD5E1]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                {/* Specific Candidate Role + Year (PRD v2.3 §6 S5) */}
                <p className="mt-3 font-mono text-[11px] font-medium text-[#94A3B8]">
                  {project.role[locale]} · {project.year}
                </p>

                {/* Title */}
                <h3 className="mt-1.5 text-base leading-snug font-bold text-[#F8FAFC] transition-colors group-hover:text-[#38BDF8]">
                  <button
                    type="button"
                    onClick={() => handleOpen(project)}
                    className="text-left focus-visible:outline-none"
                  >
                    {project.title[locale]}
                  </button>
                </h3>

                {/* High-Contrast 14px Summary (Max 2 Lines) */}
                <p className="mt-2 mb-5 line-clamp-2 text-sm leading-relaxed text-[#CBD5E1]">
                  {project.summary[locale]}
                </p>

                {/* Action Row */}
                <div className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => handleOpen(project)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[#0EA5E9]/35 bg-[#0EA5E9]/[0.1] px-3.5 py-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:bg-[#0EA5E9] hover:text-[#050814]"
                  >
                    <span>{tr(dict.projects.openCaseStudy, locale)}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-1.5">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${tr(dict.projects.liveDemo, locale)} — ${project.title[locale]}`}
                        onClick={() =>
                          trackEvent("click_external_demo", {
                            slug: project.slug,
                            target: "live_demo",
                          })
                        }
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.1] bg-[#050814]/70 text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#38BDF8]"
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.repoUrl ? (
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub — ${project.title[locale]}`}
                        onClick={() =>
                          trackEvent("click_external_demo", {
                            slug: project.slug,
                            target: "github_repo",
                          })
                        }
                        className="grid h-9 w-9 place-items-center rounded-full border border-white/[0.1] bg-[#050814]/70 text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#38BDF8]"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </BlurFade>
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <MagneticWrap>
          <a
            href={candidateProfile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full bg-[#0EA5E9] px-8 py-3 text-sm font-bold text-[#050814] shadow-[0_0_24px_rgba(14,165,233,0.26)] transition-colors duration-200 hover:bg-[#38BDF8]"
          >
            <span>{tr(dict.projects.checkGithub, locale)}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </MagneticWrap>
      </div>
    </section>
  );
}
