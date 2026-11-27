"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, KeyRound, Lock, Mail, ShieldAlert } from "lucide-react";
import { candidateProfile } from "@content/profile";
import type { Project } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";
import { cn } from "@/lib/utils";
import { useApp } from "@/components/providers/app-providers";
import { trackEvent } from "@/lib/analytics";

export function NdaGate({ project }: { project: Project }) {
  const { locale, showToast } = useApp();
  const router = useRouter();
  const [code, setCode] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [shakeKey, setShakeKey] = useState(0);

  async function handleUnlock(e: FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/nda", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: project.slug, code: code.trim() }),
      });

      if (!res.ok) {
        setError(t(uiCopy.caseStudy.ndaInvalid, locale));
        setShakeKey((k) => k + 1);
        setSubmitting(false);
        return;
      }

      trackEvent("unlock_nda_case", { slug: project.slug });
      showToast(t(uiCopy.caseStudy.ndaUnlockedBadge, locale));
      router.refresh();
    } catch {
      setError(t(uiCopy.caseStudy.ndaInvalid, locale));
      setShakeKey((k) => k + 1);
      setSubmitting(false);
    }
  }

  async function handleRequestAccess() {
    const template =
      locale === "id"
        ? `Halo ${candidateProfile.shortName}, saya ingin meminta kode akses NDA untuk meninjau studi kasus "${t(project.title, locale)}".`
        : `Hi ${candidateProfile.shortName}, I would like to request the NDA access code to review "${t(project.title, locale)}".`;
    try {
      await navigator.clipboard.writeText(template);
    } catch {
      // Clipboard optional fallback
    }
    showToast(t(uiCopy.caseStudy.ndaRequestCopied, locale));
  }

  return (
    <section
      aria-labelledby="nda-gate-heading"
      className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-6 shadow-xs sm:p-8"
    >
      <div className="flex items-start gap-3.5">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
          <Lock className="h-6 w-6" aria-hidden="true" />
        </span>
        <div>
          <h2
            id="nda-gate-heading"
            className="text-xl font-bold text-[var(--ink-primary)]"
          >
            {t(uiCopy.caseStudy.ndaTitle, locale)}
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
            {t(uiCopy.caseStudy.ndaSubtitle, locale)}
          </p>
        </div>
      </div>

      {project.ndaPublicTeaser ? (
        <div className="mt-5 grid grid-cols-1 gap-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 text-sm text-[var(--ink-secondary)] sm:grid-cols-2">
          <div>
            <p className="font-mono text-xs font-bold text-[var(--ink-muted)] uppercase">
              {locale === "id" ? "Cakupan Terlindung" : "Protected Scope"}
            </p>
            <p className="mt-1 leading-relaxed">{t(project.ndaPublicTeaser.scope, locale)}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-[var(--ink-muted)] uppercase">
              <ShieldAlert className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
              <span>{locale === "id" ? "Anonimisasi Data" : "Data Anonymization"}</span>
            </p>
            <p className="mt-1 leading-relaxed">
              {t(project.ndaPublicTeaser.anonymizationNote, locale)}
            </p>
          </div>
        </div>
      ) : null}

      {/* Password Form with UI Moments Code Shake on error */}
      <form
        key={shakeKey}
        onSubmit={handleUnlock}
        className={cn("mt-6 max-w-md space-y-3", error && "animate-code-shake")}
      >
        <div>
          <label
            htmlFor="nda-access-code"
            className="block text-sm font-semibold text-[var(--ink-primary)]"
          >
            {t(uiCopy.caseStudy.ndaInputLabel, locale)}
          </label>
          <div className="mt-1.5 flex gap-2">
            <div className="relative flex-1">
              <KeyRound
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                id="nda-access-code"
                name="code"
                type="password"
                required
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder={t(uiCopy.caseStudy.ndaInputPlaceholder, locale)}
                className={cn(
                  "min-h-[44px] w-full rounded-xl border bg-[var(--bg-page)] py-2.5 pr-3.5 pl-10 font-mono text-sm text-[var(--ink-primary)] focus:outline-none",
                  error
                    ? "border-red-500 focus:border-red-500"
                    : "border-[var(--border-strong)] focus:border-[var(--accent)]"
                )}
              />
            </div>
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--on-accent)] transition-colors hover:bg-[var(--accent-hover)] disabled:opacity-60"
            >
              {t(uiCopy.caseStudy.ndaSubmit, locale)}
            </button>
          </div>
        </div>

        {error ? (
          <p role="alert" className="flex items-center gap-1.5 text-xs font-medium text-[var(--danger)]">
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{error}</span>
          </p>
        ) : null}

        {project.ndaPublicTeaser ? (
          <p className="rounded-lg bg-[var(--accent-soft)] px-3 py-2 text-xs text-[var(--ink-secondary)]">
            {t(project.ndaPublicTeaser.demoHint, locale)}
          </p>
        ) : null}
      </form>

      {/* 1-Click Request Access Instruction per PRD F4 */}
      <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
        <button
          type="button"
          onClick={handleRequestAccess}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-page)] px-4 py-2 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          <Mail className="h-4 w-4" aria-hidden="true" />
          <span>{t(uiCopy.caseStudy.ndaRequestAccess, locale)}</span>
        </button>
        <Link
          href="/#contact"
          className="inline-flex min-h-[44px] items-center text-sm font-semibold text-[var(--accent)] hover:underline"
        >
          {locale === "id" ? "Buka Formulir Kontak →" : "Go to Contact Form →"}
        </Link>
      </div>
    </section>
  );
}
