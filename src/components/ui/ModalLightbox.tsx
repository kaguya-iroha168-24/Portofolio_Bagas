import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { ExternalLink, X } from "lucide-react";

export interface LightboxItem {
  title: string;
  subtitle?: string;
  badge?: string;
  imageUrl: string;
  externalUrl?: string;
  externalLabel?: string;
}

interface ModalLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

/**
 * Accessible High-Res Lightbox Modal (PRDPortofolio.md §5 Act 5C & §8.2)
 * - z-index: 70 (strictly above navbar z-50)
 * - Focus management & Esc key close
 */
export function ModalLightbox({ item, onClose }: ModalLightboxProps) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!item) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [item, onClose]);

  if (!item || typeof document === "undefined") return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={onClose}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#030712]/85 p-4 backdrop-blur-md sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-white/15 bg-[#0B1120] shadow-2xl"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Tutup pratinjau lightbox"
          className="absolute top-4 right-4 z-10 grid h-11 w-11 place-items-center rounded-full bg-[#2C67ED] text-white shadow-lg transition-colors hover:bg-[#1D4ED8]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="flex-1 overflow-auto bg-[#050510] p-4 sm:p-6">
          <img
            src={item.imageUrl}
            alt={item.title}
            className="mx-auto max-h-[65vh] w-auto rounded-2xl border border-white/10 object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#0B1120] px-6 py-4">
          <div>
            {item.badge ? (
              <span className="inline-block rounded-full border border-[#2C67ED]/40 bg-[#2C67ED]/15 px-3 py-0.5 font-mono text-xs font-semibold text-[#60A5FA]">
                {item.badge}
              </span>
            ) : null}
            <h3 id="lightbox-title" className="mt-1 text-lg font-bold text-white">
              {item.title}
            </h3>
            {item.subtitle ? (
              <p className="text-sm text-[#94A3B8]">{item.subtitle}</p>
            ) : null}
          </div>

          {item.externalUrl ? (
            <a
              href={item.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#2C67ED] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
            >
              <span>{item.externalLabel ?? "Verifikasi Kredensial"}</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </div>,
    document.body
  );
}
