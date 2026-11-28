"use client";

import Link from "next/link";
import { Download, FileText } from "lucide-react";
import { candidateProfile } from "@content/profile";
import { dict, tr } from "@content/i18n-v2";
import { useApp } from "@/components/providers/app-providers";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const { locale, openCvModal } = useApp();

  return (
    <footer className="no-print relative z-10 border-t border-[var(--border-subtle)] bg-[#050814]/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 pt-8 pb-24 text-sm text-[#94A3B8] sm:flex-row sm:py-8 sm:pr-24">
        <p>
          © {year}{" "}
          <span className="font-semibold text-[#F8FAFC]">
            {candidateProfile.fullName}
          </span>
          . {tr(dict.footer.tagline, locale)}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/resume"
            className="inline-flex min-h-[44px] items-center gap-1.5 text-[#CBD5E1] transition-colors hover:text-[#38BDF8]"
          >
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>{tr(dict.footer.digitalCv, locale)}</span>
          </Link>
          <button
            type="button"
            onClick={openCvModal}
            className="inline-flex min-h-[44px] items-center gap-1.5 font-semibold text-[#38BDF8] transition-colors hover:text-[#7DD3FC]"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>{tr(dict.footer.downloadCv, locale)}</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
