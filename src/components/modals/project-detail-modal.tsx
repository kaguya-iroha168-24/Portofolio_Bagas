"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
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
 * PRD v2.1 S5 — Structured STAR Case Study Modal (Progressive Disclosure)
 * Displays: Large Preview, Role & Tech Stack, Key Metrics, and 4 STAR Blocks:
 *   01. Situation | 02. Task | 03. Architecture & Action | 04. Result & Impact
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

  if (!project || typeof document === "undefined") return null;

  const statusLabel = uiCopy.statusBadge[project.status].id;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0C1220]/95 shadow-2xl backdrop-blur-xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.1] px-6 py-5">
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
            aria-label="Tutup modal studi kasus"
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.1] bg-[#050814] text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable 4-Block STAR Body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-6 py-6">
          <div className="overflow-hidden rounded-xl border border-white/[0.1] bg-[#050814]">
            <Image
              src={project.thumbnail}
              alt={project.thumbnailAlt.id}
              width={1280}
              height={720}
              unoptimized={project.thumbnail.endsWith(".svg")}
              className="aspect-video h-auto w-full object-cover"
            />
          </div>

          <dl className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {project.keyMetrics.map((m) => (
              <div
                key={m.value}
                className="rounded-xl border border-white/[0.08] bg-[#050814]/80 p-3.5"
              >
                <dt className="text-[11px] font-medium text-[#94A3B8]">
                  {m.label.id}
                </dt>
                <dd className="mt-1 font-mono text-lg font-bold text-[#38BDF8]">
                  {m.value}
                </dd>
                <p className="mt-0.5 text-xs text-[#94A3B8]">{m.detail.id}</p>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap gap-2">
            {project.tools.map((tool) => (
              <span
                key={tool}
                className="rounded-full border border-white/[0.1] bg-[#050814] px-3 py-1 font-mono text-xs text-[#CBD5E1]"
              >
                {tool}
              </span>
            ))}
          </div>

          {project.ndaProtected ? (
            <div className="rounded-xl border border-[#0EA5E9]/35 bg-[#050814]/80 p-5 text-sm leading-relaxed text-[#CBD5E1]">
              <p className="font-semibold text-[#F8FAFC]">
                Studi Kasus Dilindungi NDA (Verifikasi Sisi Server)
              </p>
              <p className="mt-1.5 text-[#94A3B8]">
                {project.ndaPublicTeaser?.scope.id}
              </p>
              <p className="mt-2 font-mono text-xs text-[#38BDF8]">
                {project.ndaPublicTeaser?.demoHint.id}
              </p>
            </div>
          ) : project.caseStudy ? (
            <div className="space-y-4 text-sm leading-relaxed text-[#CBD5E1]">
              {/* 01. Situation */}
              <section className="rounded-xl border border-white/[0.08] bg-[#050814]/65 p-4">
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
                  01. Situation
                </h4>
                <p className="mt-2">{project.caseStudy.situation[0]?.id}</p>
              </section>

              {/* 02. Task */}
              <section className="rounded-xl border border-white/[0.08] bg-[#050814]/65 p-4">
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
                  02. Task
                </h4>
                <ul className="mt-2 space-y-1.5 text-[#CBD5E1]">
                  {project.caseStudy.constraints.map((c, i) => (
                    <li key={i} className="flex gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0EA5E9]"
                      />
                      <span>{c.id}</span>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 03. Architecture & Action */}
              <section className="rounded-xl border border-white/[0.08] bg-[#050814]/65 p-4">
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
                  03. Architecture &amp; Action
                </h4>
                <ul className="mt-2.5 space-y-2.5">
                  {project.caseStudy.decisions.map((d, i) => (
                    <li
                      key={i}
                      className="rounded-lg border border-white/[0.06] bg-[#0C1220]/70 p-3"
                    >
                      <p className="font-semibold text-[#F8FAFC]">{d.title.id}</p>
                      <p className="mt-1 text-xs text-[#94A3B8]">{d.decision.id}</p>
                    </li>
                  ))}
                </ul>
              </section>

              {/* 04. Result & Impact */}
              <section className="rounded-xl border border-[#0EA5E9]/25 bg-[#0EA5E9]/[0.06] p-4">
                <h4 className="font-mono text-xs font-bold tracking-wider text-[#38BDF8] uppercase">
                  04. Result &amp; Impact
                </h4>
                <p className="mt-2 text-[#F8FAFC]">
                  {project.caseStudy.resultsNarrative.id}
                </p>
              </section>
            </div>
          ) : null}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.1] bg-[#050814]/90 px-6 py-4">
          <div className="flex flex-wrap items-center gap-2.5">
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
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/[0.16] bg-transparent px-5 py-2 text-xs font-semibold text-[#F8FAFC] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Buka GitHub</span>
              </a>
            ) : null}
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
                className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#0EA5E9] px-5 py-2 text-xs font-bold text-[#050814] transition-colors hover:bg-[#38BDF8]"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            ) : null}
          </div>

          <Link
            href={`/projects/${project.slug}`}
            onClick={onClose}
            className="inline-flex min-h-[42px] items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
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
    </div>,
    document.body
  );
}
