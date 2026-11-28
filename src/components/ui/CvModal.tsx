import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Download, ExternalLink, FileText, X } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";

interface CvModalProps {
  open: boolean;
  onClose: () => void;
}

/**
 * Interactive CV Preview & PDF Download Modal (PRDPortofolio.md §3.1 & §5 Act 2)
 */
export function CvModal({ open, onClose }: CvModalProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open || typeof document === "undefined") return null;

  const { owner, education, experiences } = PORTFOLIO_CONFIG;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#030712]/85 p-4 backdrop-blur-md sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B1120] shadow-2xl"
      >
        <div className="flex items-center justify-between gap-4 border-b border-white/10 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#2C67ED]/20 text-[#60A5FA]">
              <FileText className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <h3 id="cv-modal-title" className="text-lg font-bold text-white">
                Curriculum Vitae — {owner.fullName}
              </h3>
              <p className="font-mono text-xs text-[#94A3B8]">
                ATS-Friendly PDF · {owner.pipeRoles}
              </p>
            </div>
          </div>

          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label="Tutup pratinjau CV"
            className="grid h-10 w-10 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:border-[#2C67ED] hover:bg-[#2C67ED]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="grid flex-1 grid-cols-1 gap-6 overflow-y-auto p-6 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="rounded-2xl border border-white/10 bg-[#050510]/80 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                Ringkasan Karier
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#CBD5E1]">
                {owner.aboutBio[0]}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#050510]/80 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                Pengalaman Inti
              </p>
              <ul className="mt-3 space-y-3 text-sm">
                {experiences.slice(0, 3).map((exp) => (
                  <li key={exp.id} className="border-l-2 border-[#2C67ED]/50 pl-3">
                    <p className="font-semibold text-white">{exp.roleOrMajor}</p>
                    <p className="text-xs text-[#94A3B8]">
                      {exp.organization} · {exp.period}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#050510]/80 p-5">
              <p className="font-mono text-xs uppercase tracking-wider text-[#60A5FA]">
                Pendidikan
              </p>
              <p className="mt-2 text-sm font-semibold text-white">
                {education[0]?.organization}
              </p>
              <p className="text-xs text-[#94A3B8]">
                {education[0]?.roleOrMajor} ({education[0]?.period})
              </p>
            </div>
          </div>

          <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#050510] lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5 text-xs text-[#94A3B8]">
              <span className="font-mono">CV-Bagas-Septio-Ramadhani.pdf</span>
              <a
                href={owner.cvPdfPath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#60A5FA] hover:underline"
              >
                <span>Buka di Tab Baru</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
            <iframe
              src={`${owner.cvPdfPath}#toolbar=0`}
              title={`Pratinjau Dokumen CV PDF ${owner.fullName}`}
              className="min-h-[380px] w-full flex-1 bg-white"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 bg-[#050510] px-6 py-4">
          <p className="text-xs text-[#94A3B8]">
            Format teks selectable siap untuk AI/ATS screening.
          </p>
          <a
            href={owner.cvPdfPath}
            download="CV-Bagas-Septio-Ramadhani.pdf"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2C67ED] px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_24px_rgba(44,103,237,0.45)] transition-colors hover:bg-[#1D4ED8]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Unduh CV (PDF)</span>
          </a>
        </div>
      </div>
    </div>,
    document.body
  );
}
