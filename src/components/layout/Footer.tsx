import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Clock,
  Copy,
  FileDown,
  Github,
  Instagram,
  Linkedin,
  Video,
} from "lucide-react";
import { toast } from "sonner";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";

const SOCIAL_ICON_MAP = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  tiktok: Video,
};

function useJakartaClock() {
  const [timeStr, setTimeStr] = useState("WIB");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("id-ID", {
          timeZone: "Asia/Jakarta",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTimeStr(`${formatted} WIB`);
      } catch {
        setTimeStr("GMT+7 WIB");
      }
    };
    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return timeStr;
}

/**
 * Award-Winning Studio Footer Redesign (Image 15 Upgrade)
 * - Editorial Top CTA Banner with Availability Pill + Live Jakarta Clock + 1-Click Email Copy
 * - Structured 4-Column Navigation / Discipline / Social Grid
 * - Giant Masked Wordmark Watermark + Crisp Bottom Bar with Magnetic Back-to-Top
 */
export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === "/";
  const jakartaTime = useJakartaClock();
  const [copied, setCopied] = useState(false);

  function handleJump(id: string) {
    if (isHome) {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate(`/#${id}`);
    }
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_CONFIG.owner.email);
    } catch {
      // Clipboard restricted
    }
    setCopied(true);
    toast.success("Email disalin ke clipboard!");
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-[#040712] text-slate-300">
      {/* Ambient Top-Center Cobalt Horizon Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 h-[320px] w-[min(860px,94vw)] -translate-x-1/2 rounded-full bg-[#2C67ED]/20 blur-[120px]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-20 pb-10 sm:px-6 lg:px-12">
        {/* Top Award-Style Editorial CTA Banner */}
        <div className="flex flex-col justify-between gap-10 border-b border-white/10 pb-14 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                <span>Available for Full-Time &amp; Select Projects</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-[#94A3B8]">
                <Clock className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                <span>Jakarta · {jakartaTime}</span>
              </span>
            </div>

            <h2 className="mt-6 text-[clamp(2.25rem,5vw,4.1rem)] leading-[1.06] font-extrabold tracking-[-0.035em] text-white">
              Mari bangun sesuatu yang{" "}
              <span className="font-editorial-serif font-normal text-[#60A5FA]">
                luar biasa.
              </span>
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 font-mono text-xs font-semibold text-white backdrop-blur-md transition-all hover:border-[#2C67ED] hover:bg-[#2C67ED]/15"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              ) : (
                <Copy className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              )}
              <span>{copied ? "Email Tersalin!" : PORTFOLIO_CONFIG.owner.email}</span>
            </button>

            <button
              type="button"
              onClick={() => handleJump("contact")}
              className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2C67ED] px-6 py-2.5 text-sm font-bold text-white shadow-[0_0_28px_rgba(44,103,237,0.45)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
            >
              <span>Mulai Diskusi</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Middle 3-Column Studio Matrix: Bagas.dev | Disiplin Karya | Terhubung */}
        <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Brand Identity */}
          <div className="md:col-span-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 font-mono text-lg font-bold text-white"
            >
              <span className="text-[#2C67ED]">&gt;_</span>
              <span>{PORTFOLIO_CONFIG.owner.brandMark}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
              {PORTFOLIO_CONFIG.owner.pipeRoles} — menggabungkan arsitektur perangkat
              lunak modern, sistem desain aksesibel, dan storytelling 3D interaktif.
            </p>
            <a
              href={PORTFOLIO_CONFIG.owner.cvPdfPath}
              download="CV-Bagas-Septio-Ramadhani.pdf"
              className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-1.5 font-mono text-xs font-semibold text-[#60A5FA] transition-colors hover:border-[#2C67ED] hover:text-white"
            >
              <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Unduh CV PDF (ATS)</span>
            </a>
          </div>

          {/* Col 2: Disiplin Karya */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
              DISIPLIN KARYA
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PORTFOLIO_CONFIG.disciplines.map((d) => (
                <li key={d.slug}>
                  <Link
                    to={`/portfolio/${d.slug}`}
                    className="inline-flex min-h-[32px] items-center gap-1.5 text-[#94A3B8] transition-colors hover:text-white"
                  >
                    <span>{d.title}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#60A5FA]" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Terhubung */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#60A5FA]">
              TERHUBUNG
            </h3>
            <ul className="mt-4 space-y-2.5">
              {PORTFOLIO_CONFIG.socials.map((soc) => {
                const Icon = SOCIAL_ICON_MAP[soc.id];
                return (
                  <li key={soc.id}>
                    <a
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between rounded-xl border border-white/10 bg-[#0B1120]/70 px-3.5 py-2 text-xs transition-colors hover:border-[#2C67ED]/60 hover:bg-[#0B1120]"
                    >
                      <span className="flex items-center gap-2.5 text-slate-200 group-hover:text-white">
                        <Icon className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                        <span className="font-semibold">{soc.name}</span>
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] text-[#94A3B8] group-hover:text-[#60A5FA]">
                        <span>{soc.handle}</span>
                        <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Giant Editorial Signature Watermark (Awwwards Studio Motif) */}
        <div
          aria-hidden="true"
          className="pointer-events-none mt-16 select-none overflow-hidden text-center"
        >
          <p className="font-display bg-gradient-to-b from-white/[0.14] via-white/[0.06] to-transparent bg-clip-text text-[clamp(1.7rem,6.1vw,5.6rem)] leading-[0.9] font-extrabold tracking-[-0.04em] text-transparent">
            {PORTFOLIO_CONFIG.owner.fullName.toUpperCase()}
          </p>
        </div>

        {/* Bottom Legal & Back-to-Top Bar */}
        <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 sm:flex-row">
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-[#94A3B8] sm:justify-start">
            <p>
              © 2026{" "}
              <span className="font-semibold text-white">
                {PORTFOLIO_CONFIG.owner.fullName}
              </span>
              . All rights reserved.
            </p>
            <span className="hidden text-white/20 sm:inline">•</span>
            <p className="font-mono text-[11px] text-[#94A3B8]">
              Crafted with React, Three.js &amp; GSAP
            </p>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120] px-5 py-2 text-xs font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-[#2C67ED] hover:bg-[#2C67ED]"
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
