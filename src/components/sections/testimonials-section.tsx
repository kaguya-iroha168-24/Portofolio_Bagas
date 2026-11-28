"use client";

import { ArrowUpRight, Quote } from "lucide-react";
import { testimonials } from "@content/testimonials";
import { dict, tr } from "@content/i18n-v2";
import { BlurFade } from "@/components/magicui/blur-fade";
import { SpotlightCard } from "@/components/ui/spotlight-card";
import { useApp } from "@/components/providers/app-providers";

export function TestimonialsSection() {
  const { locale } = useApp();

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
          {tr(dict.testimonials.headingFirst, locale)}{" "}
          <span className="text-[#0EA5E9]">
            {tr(dict.testimonials.headingSecond, locale)}
          </span>
        </h2>
        <p className="mt-3 text-sm text-[#CBD5E1]">
          {tr(dict.testimonials.subtitle, locale)}
        </p>
      </BlurFade>

      <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
        {testimonials.map((item, idx) => (
          <BlurFade key={item.id} inView delay={idx * 0.05} className="h-full">
            <SpotlightCard as="article" className="flex h-full flex-col justify-between p-6">
              <div>
                <Quote className="h-5 w-5 text-[#0EA5E9]/65" aria-hidden="true" />
                <blockquote className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                  “{item.quote[locale]}”
                </blockquote>
              </div>

              <footer className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <div>
                  <p className="text-sm font-bold text-[#F8FAFC]">{item.name}</p>
                  <p className="text-xs text-[#94A3B8]">
                    {item.role[locale]} · {item.company}
                  </p>
                </div>
                <a
                  href={item.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`LinkedIn — ${item.name}`}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/[0.1] text-[#94A3B8] transition-colors hover:border-[#0EA5E9]/50 hover:text-[#38BDF8]"
                >
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </footer>
            </SpotlightCard>
          </BlurFade>
        ))}
      </div>
    </section>
  );
}
