"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lock,
  X,
} from "lucide-react";
import type { Project } from "@content/types";
import { uiCopy } from "@content/ui-copy";
import { trackEvent } from "@/lib/analytics";

interface ProjectDetailModalProps {
  project: Project | null;
  onClose: () => void;
}

/**
 * PRD v2.0 S5 — Progressive Disclosure Case Study Modal
 * Displays concise HRD/Hiring Manager STAR details right on the landing page:
 * 1. Quick Summary (Role, Year, Tech Stack, Transparent Project Status)
 * 2. Problem (Situation & Task)
 * 3. Solution & My Role (Action)
 * 4. Results & Preview + Live Demo / Source Code / Full Page link
 */
export function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const statusLabel = uiCopy.statusBadge[project.status].id;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0C1220] shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] px-6 py-5">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#0EA5E9]/35 bg-[#0EA5E9]/[0.12] px-2.5 py-0.5 font-semibold text-[#38BDF8]">
                {project.ndaProtected ? (
                  <Lock className="h-3 w-3" aria-hidden="true" />
                ) : (
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                )}
                <span>{statusLabel}</span>
              </span>
              <span className="font-mono text-[#94A3B8]">
                {project.role.id} · {project.year}
              </span>
            </div>
            <h3
              id="project-modal-title"
              className="mt-2 text-xl leading-snug font-bold text-[#F8FAFC]"
            >
              {project.title.id}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail studi kasus"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.08] bg-[#050811] text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable STAR Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          {/* 16:9 Product Screenshot */}
          <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#050811]">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt.id}
              width={1280}
              height={720}
              unoptimized={project.thumbnail.endsWith(".svg")}
              className="aspect-video h-auto w-full object-cover"
            />
          </div>

          {/* Key Results Strip */}
          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.keyMetrics.map((m) => (
              <div
                key={m.value}
                className="rounded-xl border border-white/[0.08] bg-[#050811]/80 p-3.5"
              >
                <dt className="text-[11px] font-medium text-[#94A3B8]">
                  {m.label.id}
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[#0EA5E9]">
                  {m.value}
                </dd>
                <p className="mt-0.5 text-xs text-[#94A3B8]">{m.detail.id}</p>
              </div>
            ))}
          </dl>

          {/* Tech Stack Pills */}
          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/[0.08] bg-[#050811] px-3 py-1 font-mono text-xs text-[#CBD5E1]"
              >
                {tool}
              </span>
            ))}
          </div>

          {/* STAR Narrative or NDA Notice */}
          {project.ndaProtected ? (
            <div className="rounded-xl border border-[#0EA5E9]/30 bg-[#050811]/80 p-5 text-sm leading-relaxed text-[#CBD5E1]">
              <p className="font-semibold text-[#F8FAFC]">
                Studi Kasus Dilindungi NDA (Verifikasi Sisi Server)
              </p>
              <p className="mt-1.5 text-[#94A3B8]">
                {project.ndaPublicTeaser?.scope.id}
              </p>
              <p className="mt-2 text-xs text-[#38BDF8]">
                {project.ndaPublicTeaser?.demoHint.id}
              </p>
            </div>
          ) : project.caseStudy ? (
            <div className="space-y-5 text-sm leading-relaxed text-[#CBD5E1]">
              <section>
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#0EA5E9] uppercase">
                  1. Masalah (Situation &amp; Task)
                </h4>
                <p className="mt-2 text-[#CBD5E1]">
                  {project.caseStudy.situation[0]?.id}
                </p>
              </section>

              <section>
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#0EA5E9] uppercase">
                  2. Solusi &amp; Peran Saya (Action)
                </h4>
                <ul className="mt-2 space-y-2">
                  {project.caseStudy.decisions.map((d, i) => (
                    <li
                      key={i}
                      className="rounded-xl border border-white/[0.06] bg-[#050811]/60 p-3.5"
                    >
                      <p className="font-semibold text-[#F8FAFC]">{d.title.id}</p>
                      <p className="mt-1 text-xs text-[#94A3B8]">{d.decision.id}</p>
                    </li>
                  ))}
                </ul>
              </section>

              <section>
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#0EA5E9] uppercase">
                  3. Hasil Terukur (Result)
                </h4>
                <p className="mt-2 text-[#CBD5E1]">
                  {project.caseStudy.resultsNarrative.id}
                </p>
              </section>
            </div>
          ) : null}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#050811]/90 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_external_demo", {
                    slug: project.slug,
                    target: "live_demo",
                  })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2 text-xs font-bold text-[#050811] transition-colors hover:bg-[#38BDF8]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("click_external_demo", {
                    slug: project.slug,
                    target: "github_repo",
                  })
                }
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.14] bg-transparent px-5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#0EA5E9] hover:text-[#0EA5E9]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            ) : null}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-[#0EA5E9] transition-colors hover:text-[#38BDF8]"
          >
            <span>
              {project.ndaProtected
                ? "Buka Halaman NDA Penuh"
                : "Buka Studi Kasus Lengkap"}
            </span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
