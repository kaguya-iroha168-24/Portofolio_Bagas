"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, useScroll, useSpring } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Github,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import type { CaseStudySections, Project } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { StatusBadge } from "@/components/sections/featured-work-section";
import { BorderBeam } from "@/components/magicui/border-beam";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { BeforeAfterSlider } from "@/components/case-study/before-after-slider";
import { ArtifactGallery } from "@/components/case-study/image-lightbox";
import { NdaGate } from "@/components/case-study/nda-gate";
import { trackEvent } from "@/lib/analytics";

const TOC_IDS = ["summary", "problem", "process", "results", "takeaways"] as const;

export function CaseStudyView({
  project,
  resolvedCaseStudy,
  ndaUnlocked,
  nextProject,
}: {
  project: Project;
  resolvedCaseStudy: CaseStudySections | null;
  ndaUnlocked: boolean;
  nextProject: Project;
}) {
  const { locale } = useApp();
  const [activeToc, setActiveToc] = useState<string>("summary");
  const tracked75Ref = useRef(false);

  // Reading Progress Bar (Motion useScroll + useSpring)
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  // Track >= 75% case study reading depth per PRD §7.4
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (val) => {
      if (val >= 0.75 && !tracked75Ref.current) {
        tracked75Ref.current = true;
        trackEvent("scroll_case_study_75", {
          slug: project.slug,
          title: t(project.title, locale),
        });
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, project.slug, project.title, locale]);

  // Active TOC heading observer
  useEffect(() => {
    if (!resolvedCaseStudy) return;
    const els = TOC_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveToc(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: [0.1, 0.5] }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [resolvedCaseStudy]);

  const tocItems = [
    { id: "summary", label: t(uiCopy.caseStudy.toc.summary, locale) },
    { id: "problem", label: t(uiCopy.caseStudy.toc.problem, locale) },
    { id: "process", label: t(uiCopy.caseStudy.toc.process, locale) },
    { id: "results", label: t(uiCopy.caseStudy.toc.results, locale) },
    { id: "takeaways", label: t(uiCopy.caseStudy.toc.takeaways, locale) },
  ];

  return (
    <>
      {/* Tide Reading Progress Bar fixed under sticky header */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="no-print fixed top-16 right-0 left-0 z-30 h-[3px] origin-left bg-[var(--accent)]"
      />

      <article className="mx-auto max-w-6xl px-6 pt-24 pb-16">
        <Link
          href="/#projects"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>{t(uiCopy.caseStudy.backToWork, locale)}</span>
        </Link>

        {/* Case Study Header */}
        <header className="mt-4 max-w-4xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <StatusBadge status={project.status} locale={locale} />
            {ndaUnlocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/30 bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                {t(uiCopy.caseStudy.ndaUnlockedBadge, locale)}
              </span>
            ) : null}
            <span className="font-mono text-xs font-medium text-[var(--ink-muted)]">
              {project.category} · {project.year} · {t(project.companyOrContext, locale)}
            </span>
          </div>

          <h1 className="mt-4 text-3xl leading-[1.15] font-bold text-[var(--ink-primary)] sm:text-4xl">
            {t(project.title, locale)}
          </h1>

          <p className="mt-3.5 max-w-prose text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
            {t(project.summary, locale)}
          </p>

          {/* External Live Demo & Repo Links */}
          {project.liveUrl || project.repoUrl ? (
            <div className="mt-5 flex flex-wrap gap-3">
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-sm font-semibold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  <span>{t(uiCopy.caseStudy.liveDemo, locale)}</span>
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
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>{t(uiCopy.caseStudy.viewRepo, locale)}</span>
                </a>
              ) : null}
            </div>
          ) : null}
        </header>

        {/* Hero Visual */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-muted)]">
          <Image
            src={project.thumbnail}
            alt={t(project.thumbnailAlt, locale)}
            width={1200}
            height={750}
            priority
            unoptimized={project.thumbnail.endsWith(".svg")}
            className="h-auto w-full object-cover"
          />
        </div>

        {/* Main 12-Col Layout: Sticky TOC on Left (Desktop) + STAR Narrative on Right */}
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Sticky Table of Contents (PRD F2 & F4) */}
          {resolvedCaseStudy ? (
            <aside className="lg:col-span-3">
              <nav
                aria-label={t(uiCopy.caseStudy.tocTitle, locale)}
                className="lg:sticky lg:top-24"
              >
                <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                  {t(uiCopy.caseStudy.tocTitle, locale)}
                </p>
                <ul className="mt-3 flex flex-row gap-1.5 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                  {tocItems.map((item) => {
                    const isActive = activeToc === item.id;
                    return (
                      <li key={item.id} className="shrink-0">
                        <a
                          href={`#${item.id}`}
                          aria-current={isActive ? "location" : undefined}
                          className={cn(
                            "block rounded-lg border-l-2 px-3 py-2 text-sm font-medium transition-colors",
                            isActive
                              ? "border-[var(--accent)] bg-[var(--accent-soft)] font-semibold text-[var(--accent)]"
                              : "border-transparent text-[var(--ink-muted)] hover:bg-[var(--bg-muted)] hover:text-[var(--ink-primary)]"
                          )}
                        >
                          {item.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </aside>
          ) : null}

          <div className={resolvedCaseStudy ? "space-y-12 lg:col-span-9" : "space-y-10 lg:col-span-12"}>
            {/* 1. Executive Summary (TL;DR Box at Top with subtle BorderBeam) */}
            <section
              id="summary"
              aria-labelledby="summary-heading"
              className="relative overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-7"
            >
              <BorderBeam size={110} duration={11} colorFrom="#0EA5E9" colorTo="#38BDF8" />
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--accent)] uppercase">
                {t(uiCopy.caseStudy.tldrLabel, locale)}
              </p>
              <h2 id="summary-heading" className="sr-only">
                {t(uiCopy.caseStudy.toc.summary, locale)}
              </h2>

              <dl className="mt-4 grid grid-cols-1 gap-4 border-b border-[var(--border-subtle)] pb-6 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                    {t(uiCopy.caseStudy.myRole, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                    {t(project.role, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                    {t(uiCopy.caseStudy.duration, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-bold text-[var(--ink-primary)]">
                    {t(project.duration, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                    {t(uiCopy.caseStudy.team, locale)}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[var(--ink-secondary)]">
                    {t(project.team, locale)}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                    {t(uiCopy.caseStudy.tools, locale)}
                  </dt>
                  <dd className="mt-1.5 flex flex-wrap gap-1">
                    {project.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded bg-[var(--bg-muted)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink-secondary)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>

              {/* 3 Key Metrics Cards */}
              <dl className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {project.keyMetrics.map((metric) => (
                  <div
                    key={metric.value}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4"
                  >
                    <dt className="text-xs font-semibold text-[var(--ink-muted)]">
                      {t(metric.label, locale)}
                    </dt>
                    <dd className="mt-1.5 font-[family-name:var(--font-heading)] text-2xl font-bold text-[var(--accent)]">
                      {typeof metric.numericValue === "number" ? (
                        <NumberTicker
                          value={metric.numericValue}
                          prefix={metric.prefix}
                          suffix={metric.suffix}
                          decimalPlaces={metric.decimals ?? 0}
                        />
                      ) : (
                        metric.value
                      )}
                    </dd>
                    <p className="mt-1 text-xs leading-snug text-[var(--ink-muted)]">
                      {t(metric.detail, locale)}
                    </p>
                  </div>
                ))}
              </dl>
            </section>

            {/* Server-Side NDA Gate if locked, otherwise Full STAR Sections */}
            {!resolvedCaseStudy && project.ndaProtected ? (
              <NdaGate project={project} />
            ) : resolvedCaseStudy ? (
              <>
                {/* 2. Situation & Constraints */}
                <section id="problem" aria-labelledby="problem-heading" className="space-y-5">
                  <h2
                    id="problem-heading"
                    className="text-2xl font-bold text-[var(--ink-primary)]"
                  >
                    {t(uiCopy.caseStudy.toc.problem, locale)}
                  </h2>

                  <div className="max-w-prose space-y-4 text-base leading-[1.7] text-[var(--ink-secondary)]">
                    {resolvedCaseStudy.situation.map((paragraph, i) => (
                      <p key={i}>{t(paragraph, locale)}</p>
                    ))}
                  </div>

                  <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5">
                    <h3 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                      {t(uiCopy.caseStudy.constraintsHeading, locale)}
                    </h3>
                    <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {resolvedCaseStudy.constraints.map((c, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span
                            aria-hidden="true"
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <span>{t(c, locale)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>

                {/* 3. Process, Decisions & Trade-offs */}
                <section id="process" aria-labelledby="process-heading" className="space-y-5">
                  <h2
                    id="process-heading"
                    className="text-2xl font-bold text-[var(--ink-primary)]"
                  >
                    {t(uiCopy.caseStudy.toc.process, locale)}
                  </h2>

                  <div className="space-y-4">
                    {resolvedCaseStudy.decisions.map((item, i) => (
                      <article
                        key={i}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:p-6"
                      >
                        <h3 className="text-lg font-bold text-[var(--ink-primary)]">
                          {t(item.title, locale)}
                        </h3>
                        <p className="mt-2 max-w-prose text-sm leading-relaxed text-[var(--ink-muted)]">
                          {t(item.context, locale)}
                        </p>

                        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                            <p className="font-mono text-xs font-bold text-[var(--accent)] uppercase">
                              {t(uiCopy.caseStudy.decisionLabel, locale)}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {t(item.decision, locale)}
                            </p>
                          </div>
                          <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4">
                            <p className="font-mono text-xs font-bold text-[var(--ink-muted)] uppercase">
                              {t(uiCopy.caseStudy.tradeoffLabel, locale)}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                              {t(item.tradeoff, locale)}
                            </p>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                </section>

                {/* 4. Results, Benchmarks, Before/After Slider & Lightbox Artifacts */}
                <section id="results" aria-labelledby="results-heading" className="space-y-6">
                  <h2
                    id="results-heading"
                    className="text-2xl font-bold text-[var(--ink-primary)]"
                  >
                    {t(uiCopy.caseStudy.toc.results, locale)}
                  </h2>

                  <p className="max-w-prose text-base leading-[1.7] text-[var(--ink-secondary)]">
                    {t(resolvedCaseStudy.resultsNarrative, locale)}
                  </p>

                  {/* Accessible Benchmark Comparison Table + Visual Bars */}
                  <div className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]">
                    <div className="border-b border-[var(--border-subtle)] px-5 py-4">
                      <h3 className="text-base font-bold text-[var(--ink-primary)]">
                        {t(uiCopy.caseStudy.benchmarkHeading, locale)}
                      </h3>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="w-full min-w-[540px] border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] font-mono text-xs text-[var(--ink-muted)] uppercase">
                            <th className="px-5 py-3">{t(uiCopy.caseStudy.metricCol, locale)}</th>
                            <th className="px-4 py-3">{t(uiCopy.caseStudy.beforeCol, locale)}</th>
                            <th className="px-4 py-3">{t(uiCopy.caseStudy.afterCol, locale)}</th>
                            <th className="px-5 py-3 text-right">
                              {t(uiCopy.caseStudy.deltaCol, locale)}
                            </th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-[var(--border-subtle)]">
                          {resolvedCaseStudy.benchmarks.map((row) => (
                            <tr key={row.metric.en}>
                              <td className="px-5 py-4 font-semibold text-[var(--ink-primary)]">
                                <div>{t(row.metric, locale)}</div>
                                <div
                                  aria-hidden="true"
                                  className="mt-2 flex flex-col gap-1"
                                >
                                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-muted)]">
                                    <div
                                      className="h-1.5 rounded-full bg-zinc-400 dark:bg-slate-600"
                                      style={{ width: `${row.beforeScore}%` }}
                                    />
                                  </div>
                                  <div className="h-1.5 w-full rounded-full bg-[var(--bg-muted)]">
                                    <div
                                      className="h-1.5 rounded-full bg-[var(--accent)]"
                                      style={{ width: `${row.afterScore}%` }}
                                    />
                                  </div>
                                </div>
                              </td>
                              <td className="px-4 py-4 font-mono text-xs text-[var(--ink-muted)]">
                                {row.before}
                              </td>
                              <td className="px-4 py-4 font-mono text-xs font-bold text-[var(--ink-primary)]">
                                {row.after}
                              </td>
                              <td className="px-5 py-4 text-right">
                                <span className="inline-flex rounded-full bg-emerald-500/10 px-2.5 py-0.5 font-mono text-xs font-bold text-emerald-800 dark:text-emerald-300">
                                  {row.delta}
                                </span>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Interactive Before vs After Slider */}
                  {resolvedCaseStudy.beforeAfter ? (
                    <BeforeAfterSlider
                      spec={resolvedCaseStudy.beforeAfter}
                      locale={locale}
                    />
                  ) : null}

                  {/* Lightbox Artifacts */}
                  {resolvedCaseStudy.artifacts.length > 0 ? (
                    <div className="space-y-3">
                      <h3 className="text-base font-bold text-[var(--ink-primary)]">
                        {t(uiCopy.caseStudy.artifactsHeading, locale)}
                      </h3>
                      <ArtifactGallery
                        artifacts={resolvedCaseStudy.artifacts}
                        locale={locale}
                      />
                    </div>
                  ) : null}
                </section>

                {/* 5. Key Takeaways */}
                <section id="takeaways" aria-labelledby="takeaways-heading" className="space-y-4">
                  <div className="flex items-center gap-2">
                    <Lightbulb className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />
                    <h2
                      id="takeaways-heading"
                      className="text-2xl font-bold text-[var(--ink-primary)]"
                    >
                      {t(uiCopy.caseStudy.toc.takeaways, locale)}
                    </h2>
                  </div>
                  <ul className="space-y-3">
                    {resolvedCaseStudy.takeaways.map((note, i) => (
                      <li
                        key={i}
                        className="flex gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-4 text-sm leading-relaxed text-[var(--ink-secondary)]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span>{t(note, locale)}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </>
            ) : null}

            {/* 6. Next Project CTA */}
            <section className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 transition-colors hover:border-[var(--accent)]">
              <p className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
                {t(uiCopy.caseStudy.nextProject, locale)}
              </p>
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group mt-2 flex flex-col justify-between gap-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-xl font-bold text-[var(--ink-primary)] group-hover:text-[var(--accent)]">
                    {t(nextProject.title, locale)}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {t(nextProject.role, locale)} · {nextProject.tools.slice(0, 3).join(" · ")}
                  </p>
                </div>
                <span className="inline-flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full bg-[var(--bg-muted)] px-5 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors group-hover:bg-[var(--accent)] group-hover:text-[#050811]">
                  <span>{t(uiCopy.work.readCaseStudy, locale)}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </section>
          </div>
        </div>
      </article>
    </>
  );
}
