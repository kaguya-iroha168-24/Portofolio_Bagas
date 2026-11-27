"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Maximize2, X } from "lucide-react";
import type { Locale, VisualArtifact } from "@content/types";
import { t, uiCopy } from "@content/ui-copy";

export function ArtifactGallery({
  artifacts,
  locale,
}: {
  artifacts: VisualArtifact[];
  locale: Locale;
}) {
  const [active, setActive] = useState<VisualArtifact | null>(null);

  useEffect(() => {
    if (!active) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setActive(null);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-1 gap-5">
        {artifacts.map((artifact) => (
          <figure
            key={artifact.id}
            className="overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-card)]"
          >
            <button
              type="button"
              onClick={() => setActive(artifact)}
              aria-label={`${t(uiCopy.caseStudy.zoomHint, locale)}: ${t(artifact.alt, locale)}`}
              className="group relative block w-full overflow-hidden bg-[var(--bg-muted)] text-left"
            >
              <Image
                src={artifact.src}
                alt={t(artifact.alt, locale)}
                width={artifact.width}
                height={artifact.height}
                unoptimized={artifact.src.endsWith(".svg")}
                className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.01]"
              />
              <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg bg-zinc-950/85 px-3 py-1.5 text-xs font-semibold text-white shadow-sm transition-colors group-hover:bg-[var(--accent)]">
                <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t(uiCopy.caseStudy.zoomHint, locale)}</span>
              </span>
            </button>
            <figcaption className="border-t border-[var(--border-subtle)] px-4 py-3 text-sm text-[var(--ink-muted)]">
              {t(artifact.caption, locale)}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Lightbox Modal */}
      {active ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(active.alt, locale)}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-5xl overflow-auto rounded-2xl border border-white/15 bg-[var(--bg-card)] p-3 shadow-2xl sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[var(--ink-primary)]">
                {t(active.caption, locale)}
              </p>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={t(uiCopy.caseStudy.zoomClose, locale)}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--ink-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <Image
              src={active.src}
              alt={t(active.alt, locale)}
              width={active.width}
              height={active.height}
              unoptimized={active.src.endsWith(".svg")}
              className="h-auto w-full rounded-xl"
            />
          </div>
        </div>
      ) : null}
    </>
  );
}
