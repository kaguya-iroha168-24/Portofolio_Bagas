"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { useApp } from "@/components/providers/app-providers";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { openCvModal } = useApp();

  return (
    <footer className="no-print relative z-10 border-t border-[var(--border-subtle)] bg-[#050814]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 pt-8 pb-24 text-sm text-[#94A3B8] sm:flex-row sm:py-8 sm:pr-24">
        <p>
          © {year} <span className="font-semibold text-[#F8FAFC]">{candidateProfile.fullName}</span>.
          Minimalist Dark, Interactive Galaxy &amp; HRD-Ready.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-[#38BDF8]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>CV Digital</span>
          </Link>
          <button
            type="button"
            onClick={openCvModal}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Unduh CV (PDF)</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
