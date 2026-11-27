"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import { testimonials } from "@content/testimonials";
import { BlurFade } from "@/components/magicui/blur-fade";

/**
 * PRD v2.0 S6 — Compact 3-Card Testimonials Strip
 * Minimalist dark obsidian cards blending seamlessly into the vertical single-page flow.
 */
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      aria-labelledby="testimonials-heading"
      className="mx-auto max-w-6xl px-6 py-20"
    >
      <BlurFade inView className="mx-auto max-w-2xl text-center">
        <h2
          id="testimonials-heading"
          className="text-3xl font-bold tracking-tight text-[#F8FAFC] sm:text-4xl"
        >
          Trusted <span className="text-[#0EA5E9]">Feedback</span>
        </h2>
        <p className="mt-3 text-sm text-[#94A3B8]">
          Kutipan singkat dari atasan, rekan desain, dan klien yang bekerja langsung bersama saya.
        </p>
      </BlurFade>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((item, idx) => (
          <BlurFade key={item.id} inView delay={idx * 0.05} className="h-full">
            <article className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-[#0C1220] p-6 transition-colors duration-200 hover:border-[#0EA5E9]/35">
              <div>
                <Quote className="h-5 w-5 text-[#0EA5E9]/60" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  “{item.quote.id}”
                </blockquote>
              </div>

              <footer className="mt-5 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-4">
                <div>
                  <p className="text-sm font-bold text-[#F8FAFC]">{item.name}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {item.role.id} · {item.company}
                  </p>
                </div>
                <a
                  href={item.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Profil LinkedIn ${item.name}`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/[0.08] text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#0EA5E9]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </footer>
            </article>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
