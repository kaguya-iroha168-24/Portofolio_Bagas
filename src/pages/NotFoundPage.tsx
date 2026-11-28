import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

/**
 * Cosmic 404 Not Found Page (PRDPortofolio.md §3.1)
 */
export function NotFoundPage() {
  return (
    <main className="bg-topo-dark flex min-h-screen flex-col items-center justify-center px-6 text-center text-white">
      <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-[#60A5FA]">
        ERROR 404 · LOST IN ORBIT
      </p>
      <h1 className="mt-4 text-6xl font-black tracking-tighter text-white sm:text-8xl">
        404
      </h1>
      <p className="mt-4 max-w-md text-sm text-[#94A3B8] sm:text-base">
        Halaman atau proyek yang Anda cari tidak ditemukan atau telah dipindahkan ke orbit
        lain.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#2C67ED] px-7 py-3 text-sm font-bold text-white shadow-[0_0_24px_rgba(44,103,237,0.45)] transition-colors hover:bg-[#1D4ED8]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        <span>Kembali ke Beranda</span>
      </Link>
    </main>
  );
}
