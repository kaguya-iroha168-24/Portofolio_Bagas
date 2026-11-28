import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { cn } from "@/lib/cn";

/**
 * Act 6: Accessible FAQ Accordion with Cobalt Ring Accent (Ref 2 — PRDPortofolio.md §5 Act 6)
 */
export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(
    PORTFOLIO_CONFIG.faqs[0]?.id ?? null
  );

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="relative overflow-hidden py-20 lg:py-28"
    >
      {/* Subtle Cobalt Ring Graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 h-[min(540px,90vw)] w-[min(540px,90vw)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#2C67ED]/15 bg-[radial-gradient(circle,rgba(44,103,237,0.08),transparent_68%)]"
      />

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-6 lg:px-12">
        <div className="text-center">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.22em] text-[#2C67ED]">
            QUESTIONS &amp; CLARITY
          </span>
          <h2
            id="faq-heading"
            className="mt-2 text-[clamp(1.875rem,3.5vw,3rem)] font-extrabold tracking-tight text-zinc-950"
          >
            Frequently Asked{" "}
            <span className="text-[#2C67ED]">Questions.</span>
          </h2>
          <p className="mt-2 text-sm text-zinc-600 sm:text-base">
            Ringkasan cepat seputar ketersediaan, layanan, alur kerja, dan standar kualitas.
          </p>
        </div>

        <div className="mt-12 space-y-3">
          {PORTFOLIO_CONFIG.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            const panelId = `faq-panel-${faq.id}`;
            const btnId = `faq-btn-${faq.id}`;
            return (
              <div
                key={faq.id}
                className={cn(
                  "overflow-hidden rounded-2xl border bg-white transition-colors",
                  isOpen
                    ? "border-[#2C67ED]/50 shadow-md"
                    : "border-zinc-200 hover:border-zinc-300"
                )}
              >
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : faq.id)}
                    className="flex min-h-[60px] w-full items-center justify-between gap-4 px-6 py-4 text-left text-base font-bold text-zinc-950"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      aria-hidden="true"
                      className={cn(
                        "h-5 w-5 shrink-0 text-[#2C67ED] transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                    />
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen ? (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="border-t border-zinc-100 px-6 pt-3 pb-5 text-sm leading-relaxed text-zinc-600">
                        {faq.answer}
                      </div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
