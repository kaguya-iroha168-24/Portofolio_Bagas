import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FileText,
  Github,
  Instagram,
  Linkedin,
  Sparkles,
  Video,
} from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  instagram: Instagram,
  tiktok: Video,
};

interface AboutSectionProps {
  onOpenCv: () => void;
}

/**
 * Act 2: About Me & Dual-Layer Spotlight Hover-Reveal Portrait (PRDPortofolio.md §5 Act 2)
 * - Dark Topographic Contour background (#030712)
 * - Explicit flex/grid spacing preventing any text overlap at tablet/medium viewports
 * - Cursor spotlight radial-gradient mask reveals HUD blueprint portrait (Ref 3) + tap-toggle on mobile
 */
export function AboutSection({ onOpenCv }: AboutSectionProps) {
  const reduced = useReducedMotionPref();
  const cardRef = useRef<HTMLDivElement>(null);
  const [hovering, setHovering] = useState(false);
  const [tapRevealed, setTapRevealed] = useState(false);
  const [spot, setSpot] = useState({ x: 50, y: 45 });
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el || !PORTFOLIO_CONFIG.enableSpotlightPortrait) return;
    const rect = el.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;
    setSpot({ x: px, y: py });
    if (!reduced) {
      setTilt({
        rx: ((py - 50) / 50) * -6,
        ry: ((px - 50) / 50) * 6,
      });
    }
  };

  const resetPointer = () => {
    setHovering(false);
    setTilt({ rx: 0, ry: 0 });
  };

  const showRevealLayer =
    PORTFOLIO_CONFIG.enableSpotlightPortrait && (hovering || tapRevealed);

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="bg-topo-dark relative overflow-hidden py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Narrative Column (7 cols) — explicit flex-col gap preventing baseline overlap */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5 lg:col-span-7"
          >
            <div>
              <span className="font-mono text-sm font-semibold tracking-wider text-[#60A5FA]">
                Hi, I&apos;m
              </span>
              <h2
                id="about-heading"
                className="mt-2 text-[clamp(2rem,4vw,3.25rem)] leading-[1.12] font-extrabold tracking-tight text-white"
              >
                {PORTFOLIO_CONFIG.owner.fullName}
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#CBD5E1]">
              {PORTFOLIO_CONFIG.owner.aboutBio.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Action Buttons: View CV + Lihat Projek */}
            <div className="mt-2 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenCv}
                data-testid="about-view-cv-btn"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[#2C67ED] px-7 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(44,103,237,0.4)] transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                <span>View CV</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  document
                    .getElementById("portfolio")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-[#2C67ED]"
              >
                <span>Lihat Projek</span>
                <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              </button>
            </div>

            {/* Mini Social Row */}
            <div className="mt-2 flex items-center gap-3 pt-2">
              {PORTFOLIO_CONFIG.socials.map((soc) => {
                const Icon = SOCIAL_ICONS[soc.id];
                return (
                  <a
                    key={soc.id}
                    href={soc.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.name}
                    className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-[#0B1120] text-[#94A3B8] transition-colors hover:border-[#2C67ED] hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Dual-Layer Interactive Spotlight Portrait Column (5 cols) */}
          <motion.div
            initial={reduced ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center lg:col-span-5"
          >
            {/* Glowing Cobalt Circular Arc behind Portrait (Ref 2) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-full bg-[radial-gradient(circle_at_60%_45%,rgba(44,103,237,0.34),transparent_65%)] blur-2xl"
            />

            <div className="relative w-full max-w-[360px] [perspective:1200px]">
              <div
                ref={cardRef}
                data-testid="spotlight-portrait"
                onPointerEnter={() => setHovering(true)}
                onPointerMove={handlePointerMove}
                onPointerLeave={resetPointer}
                style={{
                  transform: reduced
                    ? undefined
                    : `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                }}
                className="relative aspect-[3/4] w-full overflow-hidden rounded-[2rem] border border-[#2C67ED]/35 bg-[#030712] shadow-[0_24px_64px_rgba(0,0,0,0.65)] transition-transform duration-200 ease-out"
              >
                {/* Base Original Studio Portrait / Illustration */}
                <img
                  src={PORTFOLIO_CONFIG.owner.aboutPortraitMainUrl}
                  alt={`Potret ${PORTFOLIO_CONFIG.owner.fullName}`}
                  loading="lazy"
                  className="h-full w-full object-cover object-top select-none transition-transform duration-500 hover:scale-[1.03]"
                />

                {/* Alternate Persona Layer Revealed by Cursor Spotlight or Mobile Tap */}
                {PORTFOLIO_CONFIG.enableSpotlightPortrait ? (
                  <img
                    src={PORTFOLIO_CONFIG.owner.aboutPortraitRevealUrl}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    style={
                      tapRevealed
                        ? { opacity: 1 }
                        : {
                            opacity: showRevealLayer ? 1 : 0,
                            maskImage: `radial-gradient(155px circle at ${spot.x}% ${spot.y}%, black 0%, black 62%, transparent 100%)`,
                            WebkitMaskImage: `radial-gradient(155px circle at ${spot.x}% ${spot.y}%, black 0%, black 62%, transparent 100%)`,
                          }
                    }
                    className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 select-none"
                  />
                ) : null}

                {/* Subtle Bottom Rim Caption */}
                {PORTFOLIO_CONFIG.enableSpotlightPortrait ? (
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#030712]/90 via-[#030712]/30 to-transparent p-5">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#60A5FA]">
                      Hover Spotlight · Reveal Alter-Ego
                    </p>
                  </div>
                ) : null}
              </div>
            </div>

            {/* Mobile / Keyboard Accessible Reveal Toggle */}
            {PORTFOLIO_CONFIG.enableSpotlightPortrait ? (
              <button
                type="button"
                onClick={() => setTapRevealed((v) => !v)}
                aria-pressed={tapRevealed}
                className="mt-4 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120] px-5 py-2 font-mono text-xs font-semibold text-[#60A5FA] transition-colors hover:border-[#2C67ED] hover:text-white"
              >
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>
                  {tapRevealed ? "Kembali ke Foto Asli" : "Tap to Reveal Alter-Ego"}
                </span>
              </button>
            ) : null}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
