"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  FlaskConical,
  FolderArchive,
  Lock,
} from "lucide-react";
import { getFeaturedProjects } from "@content/projects";
import type { Project, ProjectCategory, ProjectTransparencyStatus } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { BlurFade } from "@/components/magicui/blur-fade";
import { trackEvent } from "@/lib/analytics";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Web Apps",
  "UI Systems",
  "Performance",
];

export function StatusBadge({
  status,
  locale,
}: {
  status: ProjectTransparencyStatus;
  locale: "id" | "en";
}) {
  const styles: Record<ProjectTransparencyStatus, string> = {
    shipped: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
    client: "border-[#0EA5E9]/35 bg-[#0EA5E9]/15 text-[#38BDF8]",
    concept: "border-amber-500/35 bg-amber-500/10 text-amber-300",
    nda: "border-white/20 bg-white/[0.06] text-[#E2E8F0]",
  };

  const Icon =
    status === "shipped"
      ? CheckCircle2
      : status === "client"
      ? Briefcase
      : status === "concept"
      ? FlaskConical
      : Lock;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
        styles[status]
      )}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t(uiCopy.statusBadge[status], locale)}</span>
    </span>
  );
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const { locale } = useApp();

  return (
    <BlurFade inView delay={index * 0.05} offset={10} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]/60 hover:shadow-md">
        <Link
          href={`/projects/${project.slug}`}
          onClick={() =>
            trackEvent("click_project_card", {
              slug: project.slug,
              title: t(project.title, locale),
              category: project.category,
              status: project.status,
            })
          }
          className="flex h-full flex-col focus-visible:outline-none"
        >
          {/* Consistent 16:10 Crisp Visual Thumbnail */}
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-muted)]">
            <Image
              src={project.thumbnail}
              alt={t(project.thumbnailAlt, locale)}
              width={1200}
              height={750}
              priority={index < 2}
              unoptimized={project.thumbnail.endsWith(".svg")}
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          </div>

          {/* Outcome-First Content */}
          <div className="flex flex-1 flex-col p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <StatusBadge status={project.status} locale={locale} />
              <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
                {project.category} · {project.year}
              </span>
            </div>

            <h3 className="mt-3.5 text-lg leading-snug font-bold text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)] sm:text-xl">
              {t(project.title, locale)}
            </h3>

            <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {t(project.summary, locale)}
            </p>

            {/* Top 2 Metrics Preview for Fast HRD Scan */}
            <dl className="mt-4 grid grid-cols-2 gap-2.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3">
              {project.keyMetrics.slice(0, 2).map((m) => (
                <div key={m.value}>
                  <dt className="text-[11px] font-medium text-[var(--ink-muted)]">
                    {t(m.label, locale)}
                  </dt>
                  <dd className="mt-0.5 font-mono text-sm font-bold text-[var(--ink-primary)]">
                    {m.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Metadata Footer: Role + 3 Tools + Action */}
            <div className="mt-auto pt-4">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-xs font-semibold text-[var(--ink-secondary)]">
                  {t(project.role, locale)}
                </span>
                <span className="text-[var(--ink-muted)]" aria-hidden="true">
                  ·
                </span>
                {project.tools.slice(0, 3).map((tool) => (
                  <span
                    key={tool}
                    className="rounded-md bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-muted)]"
                  >
                    {tool}
                  </span>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[var(--border-subtle)] pt-3.5 text-sm font-semibold text-[var(--accent)]">
                <span>
                  {project.ndaProtected
                    ? t(uiCopy.work.unlockCaseStudy, locale)
                    : t(uiCopy.work.readCaseStudy, locale)}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </div>
          </div>
        </Link>
      </article>
    </BlurFade>
  );
}

export function FeaturedWorkSection() {
  const { locale } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProjectCategory>("All");

  const featured = getFeaturedProjects();
  const visibleProjects =
    selectedCategory === "All"
      ? featured
      : featured.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
            {t(uiCopy.work.eyebrow, locale)}
          </p>
          <h2
            id="work-heading"
            className="mt-2 text-2xl font-bold text-[var(--ink-primary)] sm:text-3xl"
          >
            {t(uiCopy.work.heading, locale)}
          </h2>
          <p className="mt-2.5 text-base text-[var(--ink-muted)]">
            {t(uiCopy.work.subtitle, locale)}
          </p>
        </div>

        {/* UI Moments Leaf/Pill Category Filter Tabs */}
        <div
          role="tablist"
          aria-label={locale === "id" ? "Filter kategori proyek" : "Filter project category"}
          className="flex shrink-0 flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 sm:flex-nowrap"
        >
          {CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            const label =
              category === "All" ? t(uiCopy.work.filterAll, locale) : category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={cn(
                  "relative min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "text-[var(--on-accent)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                {active ? (
                  <motion.span
                    layoutId="work-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                  />
                ) : null}
                <span className="relative z-10">{label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated 2-Column Responsive Grid */}
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {visibleProjects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>

      {/* Archive Link per PRD F3 Acceptance Criteria */}
      <div className="mt-10 flex justify-center">
        <Link
          href="/projects"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-all duration-200 hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <FolderArchive className="h-4 w-4" aria-hidden="true" />
          <span>{t(uiCopy.work.viewArchive, locale)}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
