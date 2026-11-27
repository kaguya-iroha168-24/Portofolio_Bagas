"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { projects } from "@content/projects";
import type { ProjectCategory } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { ProjectCard } from "@/components/sections/featured-work-section";

const CATEGORIES: Array<"All" | ProjectCategory> = [
  "All",
  "Web Apps",
  "UI Systems",
  "Performance",
];

export function ArchiveView() {
  const { locale } = useApp();
  const [selected, setSelected] = useState<"All" | ProjectCategory>("All");

  const filtered =
    selected === "All"
      ? projects
      : projects.filter((p) => p.category === selected);

  return (
    <div className="mx-auto max-w-6xl px-6 pt-24 pb-16">
      <Link
        href="/"
        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>{t(uiCopy.work.backToHome, locale)}</span>
      </Link>

      <header className="mt-4 flex flex-col justify-between gap-6 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="text-3xl font-bold text-[var(--ink-primary)] sm:text-4xl">
            {t(uiCopy.work.archiveHeading, locale)}
          </h1>
          <p className="mt-2.5 text-base text-[var(--ink-muted)]">
            {t(uiCopy.work.archiveSubtitle, locale)}
          </p>
        </div>

        <div
          role="tablist"
          aria-label={locale === "id" ? "Filter arsip proyek" : "Filter project archive"}
          className="flex shrink-0 flex-wrap gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-1 sm:flex-nowrap"
        >
          {CATEGORIES.map((cat) => {
            const active = selected === cat;
            return (
              <button
                key={cat}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelected(cat)}
                className={cn(
                  "min-h-[40px] whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-semibold transition-colors",
                  active
                    ? "bg-[var(--accent)] text-[var(--on-accent)]"
                    : "text-[var(--ink-muted)] hover:text-[var(--ink-primary)]"
                )}
              >
                {cat === "All" ? t(uiCopy.work.filterAll, locale) : cat}
              </button>
            );
          })}
        </div>
      </header>

      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
        {filtered.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} />
        ))}
      </div>
    </div>
  );
}
