import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

function AnimatedNumber({
  target,
  suffix,
  active,
  reduced,
}: {
  target: number;
  suffix: string;
  active: boolean;
  reduced: boolean;
}) {
  const [val, setVal] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setVal(target);
      return;
    }
    if (!active) return;

    const start = performance.now();
    const duration = 1100;
    let raf = 0;

    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(Math.round(target * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reduced, target]);

  return (
    <span className="font-mono text-4xl font-extrabold tracking-tight text-white tabular-nums sm:text-5xl">
      {val}
      <span className="text-[#2C67ED]">{suffix}</span>
    </span>
  );
}

/**
 * Act 3A: Impact KPI Strip over Glowing Cobalt Semicircular Arch (PRDPortofolio.md §5 Act 3A)
 */
export function StatsArch() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionPref();
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="bg-topo-dark relative overflow-hidden pt-16 pb-10"
      aria-label="Statistik pencapaian karier"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
        {/* Glowing Cobalt Semicircular Arch Graphic (Ref 2) */}
        <div
          aria-hidden="true"
          className="cobalt-arch pointer-events-none mx-auto h-40 w-[min(900px,92%)] opacity-80 sm:h-52"
        />

        {/* 4 Count-Up KPI Cards Overlapping the Arch Base */}
        <dl className="relative z-10 -mt-24 grid grid-cols-2 gap-4 sm:-mt-28 lg:grid-cols-4 lg:gap-6">
          {PORTFOLIO_CONFIG.kpiStats.map((stat) => (
            <div
              key={stat.id}
              className="flex flex-col items-center rounded-2xl border border-white/10 bg-[#0B1120]/90 p-6 text-center shadow-xl backdrop-blur-xl transition-colors hover:border-[#2C67ED]/50"
            >
              <dd>
                <AnimatedNumber
                  target={stat.value}
                  suffix={stat.suffix}
                  active={inView}
                  reduced={reduced}
                />
              </dd>
              <dt className="mt-2 text-sm font-bold text-white">{stat.label}</dt>
              <dd className="mt-1 text-xs text-[#94A3B8]">{stat.sublabel}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
