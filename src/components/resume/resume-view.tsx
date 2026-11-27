"use client";

import Link from "next/link";
import { ArrowLeft, CheckCircle2, Globe, Mail, MapPin, Printer } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { getFeaturedProjects } from "@content/projects";
import { t, uiCopy } from "@content/ui-copy";
import { useApp } from "@/components/providers/app-providers";
import { DownloadRingButton } from "@/components/ui-moments/download-ring-button";

export function ResumeView() {
  const { locale } = useApp();
  const featured = getFeaturedProjects();

  return (
    <div className="mx-auto max-w-4xl px-6 pt-24 pb-16">
      {/* Action Toolbar (Hidden when printing) */}
      <div className="no-print mb-8 space-y-4 border-b border-[var(--border-subtle)] pb-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Link
            href="/"
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[var(--ink-muted)] hover:text-[var(--accent)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t(uiCopy.work.backToHome, locale)}</span>
          </Link>
          <p className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300">
            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(uiCopy.resume.atsBadge, locale)}</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <DownloadRingButton
            href={`/${candidateProfile.cvFileName}`}
            fileName={candidateProfile.cvFileName}
            label={t(uiCopy.resume.downloadCvBtn, locale)}
            variant="primary"
            source="resume_page"
            className="rounded-full"
          />
          <DownloadRingButton
            href="/api/pdf/portfolio"
            fileName={candidateProfile.portfolioPdfFileName}
            label={t(uiCopy.resume.downloadPortfolioBtn, locale)}
            variant="secondary"
            analyticsEvent="click_download_portfolio_pdf"
            source="resume_page"
            className="rounded-full"
          />
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{t(uiCopy.resume.printBtn, locale)}</span>
          </button>
        </div>
      </div>

      {/* ATS Semantic Print-Ready CV Sheet */}
      <article className="print-card rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-10">
        <header className="border-b border-[var(--border-subtle)] pb-6">
          <h1 className="text-3xl font-bold text-[var(--ink-primary)]">
            {candidateProfile.fullName}
          </h1>
          <p className="mt-1 text-base font-semibold text-[var(--accent)]">
            {t(candidateProfile.headline, locale)}
          </p>

          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-[var(--ink-muted)]">
            <li className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t(candidateProfile.location, locale)}</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{candidateProfile.email}</span>
            </li>
            <li className="inline-flex items-center gap-1.5">
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{candidateProfile.domain}</span>
            </li>
          </ul>
        </header>

        {/* Summary */}
        <section className="mt-6">
          <h2 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            {locale === "id" ? "Ringkasan Profesional" : "Professional Summary"}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
            {t(candidateProfile.aboutNarrative, locale)}
          </p>
        </section>

        {/* Experience */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            {t(uiCopy.about.experienceTitle, locale)}
          </h2>
          <ol className="mt-3 space-y-5">
            {candidateProfile.experience.map((exp) => (
              <li key={exp.id} className="border-l-2 border-[var(--border-subtle)] pl-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-base font-bold text-[var(--ink-primary)]">
                    {t(exp.role, locale)} — {exp.company}
                  </h3>
                  <span className="font-mono text-xs text-[var(--ink-muted)]">
                    {t(exp.period, locale)}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1.5 pl-4 text-sm text-[var(--ink-secondary)]">
                  {exp.achievements.map((ach, i) => (
                    <li key={i}>{t(ach, locale)}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </section>

        {/* Selected Projects */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            {locale === "id" ? "Studi Kasus Unggulan" : "Selected Case Studies"}
          </h2>
          <ul className="mt-3 space-y-3">
            {featured.map((p) => (
              <li key={p.slug} className="text-sm">
                <Link
                  href={`/projects/${p.slug}`}
                  className="font-bold text-[var(--ink-primary)] hover:text-[var(--accent)]"
                >
                  {t(p.title, locale)} ({p.year})
                </Link>
                <p className="mt-0.5 text-[var(--ink-muted)]">{t(p.summary, locale)}</p>
              </li>
            ))}
          </ul>
        </section>

        {/* Skills Matrix */}
        <section className="mt-7">
          <h2 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            {t(uiCopy.about.skillsTitle, locale)}
          </h2>
          <div className="mt-3 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {candidateProfile.skills.map((cat) => (
              <div key={cat.id}>
                <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                  {t(cat.title, locale)}
                </h3>
                <ul className="mt-1.5 space-y-1 text-xs text-[var(--ink-secondary)]">
                  {cat.items.map((item) => (
                    <li key={item.name.en}>• {t(item.name, locale)}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mt-7 border-t border-[var(--border-subtle)] pt-5">
          <h2 className="font-mono text-xs font-bold tracking-wider text-[var(--ink-muted)] uppercase">
            {t(uiCopy.about.educationTitle, locale)}
          </h2>
          {candidateProfile.education.map((edu) => (
            <div key={edu.institution} className="mt-2 text-sm">
              <p className="font-bold text-[var(--ink-primary)]">
                {edu.institution} — {t(edu.degree, locale)} ({edu.period})
              </p>
              <p className="text-[var(--ink-muted)]">{t(edu.highlights, locale)}</p>
            </div>
          ))}
        </section>
      </article>
    </div>
  );
}
