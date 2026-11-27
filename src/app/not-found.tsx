import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 text-center">
      <p className="font-mono text-sm font-bold text-[var(--accent)]">404</p>
      <h1 className="mt-2 text-3xl font-bold text-[var(--ink-primary)]">
        Halaman Tidak Ditemukan
      </h1>
      <p className="mt-3 text-sm text-[var(--ink-muted)]">
        Tautan yang Anda buka mungkin sudah berpindah. Kembali ke beranda untuk melihat karya unggulan dan CV terbaru.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent-hover)]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </Link>
    </div>
  );
}
