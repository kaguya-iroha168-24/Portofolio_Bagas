import type { CandidateProfile } from "./types";

/**
 * CENTRAL PROFILE DATA (Single Source of Truth)
 * Ganti seluruh data di file ini dengan data asli Anda.
 * Perubahan di sini otomatis memperbarui Beranda, Halaman /resume, Metadata SEO, JSON-LD, dan file PDF CV.
 */
export const candidateProfile: CandidateProfile = {
  fullName: "Bagas Pratama",
  shortName: "Bagas",
  initials: "BP",
  domain: "https://bagaspratama.dev",
  location: {
    id: "Jakarta, Indonesia (Remote / Hybrid)",
    en: "Jakarta, Indonesia (Remote / Hybrid)",
  },
  timezone: "WIB (UTC+7)",
  availabilityBadge: {
    id: "Terbuka untuk posisi Full-time / Remote",
    en: "Open for Full-time / Remote roles",
  },
  availabilityDetail: {
    id: "Siap bergabung dalam 2–4 minggu · Respon email < 24 jam",
    en: "Available within 2–4 weeks · Email reply < 24 hours",
  },
  headline: {
    id: "Full-Stack & Frontend Engineer · 5+ Tahun · Web Apps & UI Systems",
    en: "Full-Stack & Frontend Engineer · 5+ Years · Web Apps & UI Systems",
  },
  credibilityLine: {
    id: "Membangun aplikasi web produksi untuk 60.000+ pengguna aktif, memangkas waktu checkout B2B 41%, dan menjaga Core Web Vitals di atas 95.",
    en: "Built production web apps serving 60,000+ active users, cut B2B checkout time by 41%, and kept Core Web Vitals above 95.",
  },
  heroQuickMetrics: [
    {
      value: "60,000+",
      numericValue: 60000,
      suffix: "+",
      label: {
        id: "Pengguna aktif bulanan pada sistem web yang saya bangun",
        en: "Monthly active users on web systems I shipped",
      },
    },
    {
      value: "-41%",
      numericValue: 41,
      prefix: "-",
      suffix: "%",
      label: {
        id: "Penurunan waktu checkout B2B setelah redesain arsitektur",
        en: "Drop in B2B checkout time after architecture rebuild",
      },
    },
    {
      value: "95+",
      numericValue: 95,
      suffix: "+",
      label: {
        id: "Skor Lighthouse Performance, Accessibility, dan SEO",
        en: "Lighthouse score across Performance, Accessibility, and SEO",
      },
    },
  ],
  aboutNarrative: {
    id: "Saya membantu tim produk mengubah alur bisnis yang rumit menjadi aplikasi web yang cepat, dapat diakses semua pengguna, dan mudah dirawat jangka panjang. Fokus kerja saya ada pada pertemuan antara kualitas antarmuka (React, TypeScript, Design Systems) dan keandalan backend (Next.js, Node.js, PostgreSQL), dengan keputusan teknis yang selalu diukur lewat metrik bisnis dan performa nyata.",
    en: "I help product teams turn dense operational workflows into web software that loads fast, meets accessibility standards, and stays maintainable as teams grow. My work sits at the intersection of UI architecture (React, TypeScript, Design Systems) and backend reliability (Next.js, Node.js, PostgreSQL), tying technical choices directly to measurable user and business outcomes.",
  },
  careerVision: {
    id: "Saya mencari peran Senior Frontend atau Full-Stack Engineer di tim produk yang menghargai komunikasi jujur, kolaborasi erat antara engineering dan desain, serta budaya kerja berbasis dampak. Saya paling tertarik pada produk B2B SaaS, fintech, atau platform logistik tempat kejelasan antarmuka dan kecepatan sistem langsung menghemat jam kerja pengguna.",
    en: "I am looking for a Senior Frontend or Full-Stack Engineer role on a product team that values direct communication, tight engineering-design collaboration, and outcome-driven delivery. I do my best work on B2B SaaS, fintech, and logistics platforms where interface clarity and system speed directly save customers hours each week.",
  },
  email: "halo@bagaspratama.dev",
  phoneDisplay: "+62 812-3456-7890",
  whatsappUrl: "https://wa.me/6281234567890?text=Halo%20Bagas%2C%20saya%20melihat%20portofolio%20Anda%20dan%20ingin%20berdiskusi%20mengenai%20peluang%20kerja.",
  linkedinUrl: "https://linkedin.com/in/bagas-pratama-dev",
  githubUrl: "https://github.com/bagaspratama-dev",
  cvFileName: "CV-Bagas-Pratama-Web-Developer.pdf",
  portfolioPdfFileName: "Portofolio-Bagas-Pratama-Web-Developer.pdf",
  experience: [
    {
      id: "nusa-commerce",
      role: {
        id: "Senior Frontend & UI Systems Engineer",
        en: "Senior Frontend & UI Systems Engineer",
      },
      company: "PT Nusa Niaga Digital",
      location: "Jakarta (Hybrid)",
      period: {
        id: "Mar 2023 – Sekarang",
        en: "Mar 2023 – Present",
      },
      summary: {
        id: "Memimpin arsitektur frontend platform pengadaan B2B dan design system internal lintas 4 skuad produk.",
        en: "Leading frontend architecture for a B2B procurement platform and an internal design system shared across 4 product squads.",
      },
      achievements: [
        {
          id: "Memangkas waktu checkout pesanan grosir sebesar 41% (3,8 menit menjadi 2,2 menit) melalui pembaruan state form dan optimasi API validasi stok.",
          en: "Cut wholesale order checkout time by 41% (3.8 min down to 2.2 min) by rebuilding form state and batching inventory validation requests.",
        },
        {
          id: "Membangun Nusa UI (48 komponen React + Radix aksesibel WCAG 2.1 AA) yang mempercepat rilis fitur baru 2,3× dan menekan bug inkonsistensi visual 64%.",
          en: "Built Nusa UI (48 WCAG 2.1 AA React + Radix components), accelerating feature delivery by 2.3× and reducing UI inconsistency bugs by 64%.",
        },
        {
          id: "Menerapkan uji regresi E2E Playwright di CI untuk alur checkout dan approval sehingga insiden regresi produksi turun dari 5/kuartal menjadi 0 dalam 9 bulan.",
          en: "Introduced Playwright E2E checks in CI for checkout and approval flows, dropping production regressions from 5 per quarter to 0 over 9 months.",
        },
      ],
      stack: ["Next.js", "TypeScript", "React", "Tailwind CSS", "PostgreSQL", "Playwright"],
    },
    {
      id: "jalur-logistik",
      role: {
        id: "Full-Stack Software Engineer",
        en: "Full-Stack Software Engineer",
      },
      company: "JalurCepat Logistics Tech",
      location: "Jakarta (Remote)",
      period: {
        id: "Jul 2021 – Feb 2023",
        en: "Jul 2021 – Feb 2023",
      },
      summary: {
        id: "Mengembangkan dashboard pemantauan armada real-time dan layanan API operasional untuk 180+ perusahaan ekspedisi.",
        en: "Developed real-time fleet tracking dashboards and operational APIs used by 180+ logistics operators.",
      },
      achievements: [
        {
          id: "Menurunkan Largest Contentful Paint (LCP) dashboard utama dari 4,8 detik menjadi 1,2 detik melalui code-splitting, virtualisasi tabel 12.000 baris, dan caching query.",
          en: "Reduced main dashboard Largest Contentful Paint (LCP) from 4.8s to 1.2s via route code-splitting, 12,000-row table virtualization, and query caching.",
        },
        {
          id: "Merancang layanan agregasi WebSocket + Node.js yang menstabilkan pembaruan lokasi GPS pada koneksi 3G/4G tanpa lonjakan memori browser.",
          en: "Engineered a WebSocket + Node.js batching layer that kept live GPS tracking stable on 3G/4G connections without browser memory growth.",
        },
      ],
      stack: ["React", "TypeScript", "Node.js", "WebSockets", "Redis", "PostgreSQL"],
    },
    {
      id: "karya-studio",
      role: {
        id: "Frontend Engineer",
        en: "Frontend Engineer",
      },
      company: "Karya Digital Studio",
      location: "Bandung",
      period: {
        id: "Jan 2020 – Jun 2021",
        en: "Jan 2020 – Jun 2021",
      },
      summary: {
        id: "Mengerjakan aplikasi web klien untuk sektor perbankan, edukasi, dan ritel dengan fokus performa mobile dan SEO teknis.",
        en: "Delivered client web applications across banking, education, and retail with a focus on mobile speed and technical SEO.",
      },
      achievements: [
        {
          id: "Mengonversi 6 situs klien ke arsitektur SSR/SSG dengan skor Lighthouse SEO >= 96 dan kenaikan trafik organik rata-rata 34% dalam 4 bulan.",
          en: "Migrated 6 client web apps to SSR/SSG architecture, reaching Lighthouse SEO >= 96 and averaging 34% organic traffic growth within 4 months.",
        },
        {
          id: "Menyusun panduan review aksesibilitas keyboard dan kontras warna untuk tim berisi 8 engineer dan 3 desainer.",
          en: "Authored keyboard navigation and contrast review checklists adopted across 8 engineers and 3 designers.",
        },
      ],
      stack: ["React", "Next.js", "JavaScript", "CSS Grid", "REST API"],
    },
  ],
  education: [
    {
      institution: "Institut Teknologi Bandung (ITB)",
      degree: {
        id: "S1 Teknik Informatika",
        en: "B.Sc. in Informatics Engineering",
      },
      period: "2016 – 2020",
      highlights: {
        id: "IPK 3,72/4,00 · Asisten Laboratorium Rekayasa Perangkat Lunak · Fokus interaksi manusia-komputer & sistem terdistribusi.",
        en: "GPA 3.72/4.00 · Software Engineering Lab Assistant · Focused on human-computer interaction and distributed systems.",
      },
    },
  ],
  skills: [
    {
      id: "hard",
      title: {
        id: "Hard Skills & Rekayasa Inti",
        en: "Hard Skills & Core Engineering",
      },
      description: {
        id: "Kompetensi teknis utama yang terbukti di aplikasi produksi.",
        en: "Production-tested engineering capabilities applied across shipped products.",
      },
      items: [
        {
          name: { id: "Arsitektur Frontend & Design Systems", en: "Frontend Architecture & Design Systems" },
          levelTag: { id: "Utama", en: "Core" },
        },
        {
          name: { id: "Optimasi Core Web Vitals (LCP, INP, CLS)", en: "Core Web Vitals Optimization (LCP, INP, CLS)" },
          levelTag: { id: "Utama", en: "Core" },
        },
        {
          name: { id: "Aksesibilitas Web (WCAG 2.1 AA, ARIA, Keyboard)", en: "Web Accessibility (WCAG 2.1 AA, ARIA, Keyboard)" },
          levelTag: { id: "Utama", en: "Core" },
        },
        {
          name: { id: "Desain REST API, Skema Database & Auth Aman", en: "REST API Design, Database Schema & Auth Security" },
        },
        {
          name: { id: "Pengujian Otomatis E2E & Integrasi (Playwright, Vitest)", en: "Automated E2E & Integration Testing (Playwright, Vitest)" },
        },
        {
          name: { id: "Technical SEO, OpenGraph & Structured Data (JSON-LD)", en: "Technical SEO, OpenGraph & Structured Data (JSON-LD)" },
        },
      ],
    },
    {
      id: "soft",
      title: {
        id: "Soft Skills & Kolaborasi Tim",
        en: "Soft Skills & Team Collaboration",
      },
      description: {
        id: "Cara bekerja bersama PM, Desainer, dan pemangku kepentingan bisnis.",
        en: "How I operate with PMs, designers, and business stakeholders.",
      },
      items: [
        {
          name: { id: "Pemecahan Masalah Berbasis Data & Trade-off", en: "Metric-Driven Trade-off Analysis" },
        },
        {
          name: { id: "Dokumentasi RFC & Penulisan Teknis Ringkas", en: "Concise RFCs & Technical Writing" },
        },
        {
          name: { id: "Kolaborasi Handoff Desain-ke-Kode Tanpa Friksi", en: "Design-to-Engineering Critique & Pairing" },
        },
        {
          name: { id: "Code Review Konstruktif & Mentoring Junior Engineer", en: "Constructive Code Reviews & Mentoring" },
        },
        {
          name: { id: "Komunikasi Terbuka pada Tim Remote / Lintas Zona Waktu", en: "Async Communication in Remote Teams" },
        },
      ],
    },
    {
      id: "stack",
      title: {
        id: "Tech & Tools Stack",
        en: "Tech & Tools Stack",
      },
      description: {
        id: "Perangkat harian yang dipakai dari prototipe sampai rilis produksi.",
        en: "Daily stack used from architecture prototype through production rollout.",
      },
      items: [
        { name: { id: "TypeScript · JavaScript (ES2023)", en: "TypeScript · JavaScript (ES2023)" }, levelTag: { id: "Harian", en: "Daily" } },
        { name: { id: "Next.js (App Router) · React 19", en: "Next.js (App Router) · React 19" }, levelTag: { id: "Harian", en: "Daily" } },
        { name: { id: "Tailwind CSS · Radix UI · Motion", en: "Tailwind CSS · Radix UI · Motion" }, levelTag: { id: "Harian", en: "Daily" } },
        { name: { id: "Node.js · PostgreSQL · Prisma · Redis", en: "Node.js · PostgreSQL · Prisma · Redis" } },
        { name: { id: "Playwright · Vitest · GitHub Actions", en: "Playwright · Vitest · GitHub Actions" } },
        { name: { id: "Figma · Cloudflare Pages · Vercel · Docker", en: "Figma · Cloudflare Pages · Vercel · Docker" } },
      ],
    },
  ],
};
