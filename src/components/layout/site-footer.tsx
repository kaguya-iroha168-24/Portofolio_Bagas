"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { trackEvent } from "@/lib/analytics";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="no-print border-t border-white/[0.08] bg-[#050811]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-[#94A3B8] sm:flex-row">
        <p>
          © {year} <span className="font-semibold text-[#F8FAFC]">{candidateProfile.fullName}</span>.
          Built for clarity, speed, and accessibility.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#0EA5E9]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>CV Digital</span>
          </Link>
          <a
            href={`/${candidateProfile.cvFileName}`}
            download={candidateProfile.cvFileName}
            onClick={() =>
              trackEvent("click_download_cv", { source: "footer", fileName: candidateProfile.cvFileName })
            }
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#0EA5E9] transition-colors hover:text-[#38BDF8]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Unduh CV (PDF)</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
