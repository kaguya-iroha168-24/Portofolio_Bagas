import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

const PORTAL_WORD = "PORTOFOLIO".split("");

/**
 * Act 4C: Scroll-Driven Typographic Portal Transition (Dark #030712 -> Light #FAFAFA)
 * Upgraded with Bricolage Grotesque 800 display + Instrument Serif italic subtitle
 */
export function PortalTransition() {
  const reduced = useReducedMotionPref();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLDivElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced || !PORTFOLIO_CONFIG.enableLightPortal) return;
    const wrapper = wrapperRef.current;
    const word = wordRef.current;
    const veil = veilRef.current;
    if (!wrapper || !word || !veil) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapper,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.85,
        },
      });

      tl.to(
        word,
        {
          scale: 6.5,
          letterSpacing: "0.06em",
          opacity: 0.08,
          ease: "power2.in",
        },
        0
      ).to(
        veil,
        {
          opacity: 1,
          ease: "power1.inOut",
        },
        0.28
      );
    }, wrapper);

    return () => ctx.revert();
  }, [reduced]);

  if (!PORTFOLIO_CONFIG.enableLightPortal) {
    return null;
  }

  if (reduced) {
    return (
      <div
        aria-hidden="true"
        className="relative overflow-hidden bg-gradient-to-b from-[#030712] via-[#1E293B] to-[#FAFAFA] py-20 text-center"
      >
        <p className="font-display text-[clamp(3.2rem,11.5vw,9.5rem)] leading-none font-extrabold tracking-[-0.04em] text-[#2C67ED]/25 select-none">
          PORTOFOLIO
        </p>
      </div>
    );
  }

  return (
    <div
      ref={wrapperRef}
      data-testid="portal-transition"
      className="relative h-[165vh] bg-[#030712]"
    >
      <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden">
        <div
          ref={veilRef}
          aria-hidden="true"
          className="bg-topo-light pointer-events-none absolute inset-0 opacity-0"
        />

        <div
          ref={wordRef}
          className="relative z-10 flex flex-col items-center px-4 text-center will-change-transform"
        >
          <span className="mb-4 font-mono text-xs font-semibold uppercase tracking-[0.34em] text-[#60A5FA]">
            SCROLL TO ENTER SHOWCASE
          </span>
          <div
            aria-label="Portofolio"
            className="font-display flex flex-wrap justify-center text-[clamp(3.4rem,12.5vw,10.8rem)] leading-[0.92] font-extrabold tracking-[-0.045em] text-white select-none"
          >
            {PORTAL_WORD.map((char, idx) => (
              <span
                key={`${char}-${idx}`}
                className="inline-block transition-all duration-200 hover:-translate-y-2 hover:text-[#60A5FA]"
              >
                {char}
              </span>
            ))}
          </div>
          <p className="font-editorial-serif mt-5 text-2xl text-[#94A3B8] sm:text-3xl">
            From Cosmic Dark into Light Editorial Showcase
          </p>
        </div>
      </div>
    </div>
  );
}
