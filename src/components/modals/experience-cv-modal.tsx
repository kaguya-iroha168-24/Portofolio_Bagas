"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Briefcase, Download, GraduationCap, Printer, X } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { dict, tr } from "@content/i18n-v2";
import { useApp } from "@/components/providers/app-providers";
import { trackEvent } from "@/lib/analytics";
import { toast } from "sonner";

interface ExperienceCvModalProps {
  open: boolean;
  onClose: () => void;
}

export function ExperienceCvModal({ open, onClose }: ExperienceCvModalProps) {
  const { locale } = useApp();

  useEffect(() => {
    if (!open) return;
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
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="exp-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[88vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0C1220]/95 shadow-2xl backdrop-blur-xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.1] px-6 py-5">
          <div>
            <h3 id="exp-modal-title" className="text-xl font-bold text-[#F8FAFC]">
              {tr(dict.cvModal.titleFirst, locale)}{" "}
              <span className="text-[#0EA5E9]">
                {tr(dict.cvModal.titleSecond, locale)}
              </span>
            </h3>
            <p className="mt-0.5 text-xs text-[#94A3B8]">
              {candidateProfile.fullName} · {candidateProfile.location[locale]}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={tr(dict.cvModal.closeAria, locale)}
            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.1] bg-[#050814] text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#F8FAFC]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-8 overflow-y-auto px-6 py-6">
          <section aria-labelledby="modal-exp-heading">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
              </span>
              <h4
                id="modal-exp-heading"
                className="font-mono text-xs font-bold tracking-wider text-[#F8FAFC] uppercase"
              >
                {tr(dict.cvModal.workHeading, locale)}
              </h4>
            </div>

            <ol className="mt-4 space-y-4 border-l border-white/[0.12] pl-5">
              {candidateProfile.experience.map((exp) => (
                <li
                  key={exp.id}
                  className="relative rounded-xl border border-white/[0.08] bg-[#050814]/75 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#0C1220] bg-[#0EA5E9]"
                  />
                  <div className="flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                    <div>
                      <p className="font-bold text-[#F8FAFC]">{exp.role[locale]}</p>
                      <p className="text-sm font-medium text-[#38BDF8]">
                        {exp.company}{" "}
                        <span className="font-normal text-[#94A3B8]">
                          · {exp.location}
                        </span>
                      </p>
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {exp.period[locale]}
                    </span>
                  </div>

                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-[#CBD5E1]">
                    {exp.achievements.map((ach, i) => (
                      <li key={i} className="flex gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0EA5E9]"
                        />
                        <span>{ach[locale]}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-white/[0.08] bg-[#0C1220] px-2.5 py-0.5 font-mono text-[11px] text-[#94A3B8]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="modal-edu-heading">
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-[#0EA5E9]/[0.12] text-[#38BDF8]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
              </span>
              <h4
                id="modal-edu-heading"
                className="font-mono text-xs font-bold tracking-wider text-[#F8FAFC] uppercase"
              >
                {tr(dict.cvModal.eduHeading, locale)}
              </h4>
            </div>

            <ul className="mt-4 space-y-3 border-l border-white/[0.12] pl-5">
              {candidateProfile.education.map((edu) => (
                <li
                  key={edu.institution}
                  className="relative rounded-xl border border-white/[0.08] bg-[#050814]/75 p-4"
                >
                  <span
                    aria-hidden="true"
                    className="absolute top-5 -left-[25px] h-2.5 w-2.5 rounded-full border-2 border-[#0C1220] bg-[#0EA5E9]"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-bold text-[#F8FAFC]">
                      {edu.institution} — {edu.degree[locale]}
                    </p>
                    <span className="font-mono text-xs text-[#94A3B8]">
                      {edu.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-[#CBD5E1]">{edu.highlights[locale]}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.1] bg-[#050814]/90 px-6 py-4">
          <Link
            href="/resume"
            onClick={onClose}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/[0.14] px-5 py-2 text-xs font-semibold text-[#E2E8F0] transition-colors hover:border-[#0EA5E9] hover:text-[#38BDF8]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            <span>{tr(dict.cvModal.printBtn, locale)}</span>
          </Link>

          <a
            href={locale === "en" ? "/api/pdf/cv?lang=en" : `/${candidateProfile.cvFileName}`}
            download={candidateProfile.cvFileName}
            onClick={() => {
              trackEvent("click_download_cv", {
                source: "cv_timeline_modal",
                locale,
                fileName: candidateProfile.cvFileName,
              });
              toast.success(tr(dict.cvModal.downloadingToast, locale));
            }}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0EA5E9] px-6 py-2.5 text-sm font-bold text-[#050814] transition-colors hover:bg-[#38BDF8]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{tr(dict.cvModal.downloadBtn, locale)}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
