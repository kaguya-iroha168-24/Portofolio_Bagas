import type { Locale } from "./types";

/**
 * Single Synchronized Bilingual Dictionary for PRD v2.3 (100% Language Consistency)
 * Guarantees ZERO random Indonesian-English mixing in either ID or EN mode.
 */
export const dict = {
  brandSuffix: { id: "Portofolio", en: "Portfolio" },
  skipToContent: { id: "Lewati ke konten utama", en: "Skip to main content" },
  nav: {
    home: { id: "Beranda", en: "Home" },
    about: { id: "Tentang", en: "About" },
    skills: { id: "Keahlian", en: "Skills" },
    projects: { id: "Proyek", en: "Projects" },
    contact: { id: "Kontak", en: "Contact" },
    downloadCv: { id: "Unduh CV", en: "Download CV" },
    openMenu: { id: "Buka menu navigasi", en: "Open navigation menu" },
    closeMenu: { id: "Tutup menu navigasi", en: "Close navigation menu" },
    langToggleAria: {
      id: "Ganti bahasa ke Bahasa Inggris",
      en: "Switch language to Indonesian",
    },
  },
  hero: {
    status: {
      id: "Tersedia untuk Full-Time / Remote",
      en: "Available for Full-Time / Remote",
    },
    greeting: { id: "Saya", en: "I'm" },
    subheadline: {
      id: "Full-Stack & Front-End Web Developer yang membangun antarmuka cepat, responsif, dan berpusat pada pengguna dengan teknologi web modern.",
      en: "Full-Stack & Front-End Web Developer building fast, responsive, user-centered web applications with modern web technologies.",
    },
    ctaPrimary: { id: "Lihat Karya Terbaik", en: "Explore My Work" },
    ctaSecondary: { id: "Unduh CV", en: "Download CV" },
    scroll: { id: "Gulir", en: "Scroll" },
    scrollAria: { id: "Gulir ke bagian Tentang Saya", en: "Scroll to About Me section" },
  },
  about: {
    headingFirst: { id: "Tentang", en: "About" },
    headingSecond: { id: "Saya", en: "Me" },
    roleLabel: {
      id: "Full-Stack & Front-End Web Developer",
      en: "Full-Stack & Front-End Web Developer",
    },
    lead: {
      id: "Mengubah alur bisnis kompleks menjadi aplikasi web yang cepat dan terukur.",
      en: "Turning complex business workflows into fast, measurable web applications.",
    },
    p1: {
      id: "Lulusan Teknik Informatika ITB dengan pengalaman 5+ tahun membangun aplikasi web produksi untuk platform B2B SaaS, sistem desain multi-brand, dan dashboard logistik real-time yang dipakai puluhan ribu pengguna aktif.",
      en: "Informatics Engineering graduate from ITB with 5+ years shipping production web software across B2B SaaS platforms, multi-brand design systems, and real-time logistics dashboards serving tens of thousands of active users.",
    },
    p2: {
      id: "Saya mengutamakan kode yang mudah dirawat, aksesibilitas WCAG 2.1 AA, dan keputusan arsitektur berbasis data nyata agar kolaborasi antara tim desain, produk, dan rekayasa berjalan mulus.",
      en: "I prioritize maintainable code, WCAG 2.1 AA accessibility, and data-backed architectural trade-offs so design, product, and engineering teams ship smoothly together.",
    },
    ctaContact: { id: "Hubungi Saya", en: "Contact Me" },
    ctaTimeline: { id: "Pendidikan & Pengalaman", en: "Education & Experience" },
  },
  skills: {
    headingFirst: { id: "Keahlian", en: "My" },
    headingSecond: { id: "Teknis", en: "Skills" },
    subtitle: {
      id: "Teknologi yang saya terapkan dalam pengembangan produk nyata, dikelompokkan berdasarkan peran dan bukti implementasi.",
      en: "Technologies applied across shipped products, organized by role and real proof of work.",
    },
    filterAria: { id: "Filter kategori keahlian", en: "Filter skill category" },
    legendAria: { id: "Legenda tingkat penguasaan", en: "Skill tier legend" },
    tabs: {
      all: { id: "Semua", en: "All" },
      frontend: { id: "Frontend", en: "Frontend" },
      backend: { id: "Backend", en: "Backend" },
      tools: { id: "Alat", en: "Tools" },
    },
    clusters: {
      frontend: { id: "01 · Frontend", en: "01 · Frontend" },
      backend: { id: "02 · Backend", en: "02 · Backend" },
      tools: { id: "03 · Alat & Alur Kerja", en: "03 · Tools & Workflow" },
    },
    legend: {
      core: {
        id: "Keahlian utama yang dipakai rutin membangun fitur inti",
        en: "Primary daily stack used to build core product features",
      },
      production: {
        id: "Digunakan hingga tahap rilis pada proyek nyata",
        en: "Applied through production launch on shipped projects",
      },
      familiar: {
        id: "Dikuasai sebagai pendukung alur kerja & pengembangan",
        en: "Used to support delivery workflows and performance",
      },
    },
    usedInLabel: { id: "Dipakai di:", en: "Used in:" },
    allProjectsBadge: {
      id: "Digunakan di semua proyek",
      en: "Used across all projects",
    },
  },
  projects: {
    headingFirst: { id: "Karya", en: "Project" },
    headingSecond: { id: "Pilihan", en: "Showcase" },
    subtitle: {
      id: "Pilihan proyek nyata dan eksplorasi teknis yang saya bangun dengan fokus pada antarmuka, performa, dan dampak terukur.",
      en: "Selected production engagements and technical studies built with focus on interface clarity, speed, and measured impact.",
    },
    openCaseStudy: { id: "Lihat Studi Kasus", en: "View Case Study" },
    checkGithub: { id: "Lihat GitHub Saya", en: "Check My GitHub" },
    modalClose: { id: "Tutup modal studi kasus", en: "Close case study modal" },
    modalStar: {
      situation: { id: "01. Situasi", en: "01. Situation" },
      task: { id: "02. Tugas & Batasan", en: "02. Task" },
      action: { id: "03. Arsitektur & Aksi", en: "03. Architecture & Action" },
      result: { id: "04. Hasil & Dampak", en: "04. Result & Impact" },
    },
    modalNdaTitle: {
      id: "Studi Kasus Dilindungi NDA (Verifikasi Sisi Server)",
      en: "NDA-Protected Case Study (Server-Side Verified)",
    },
    openGithub: { id: "Buka GitHub", en: "Open GitHub" },
    liveDemo: { id: "Demo Langsung", en: "Live Demo" },
    fullPageLink: { id: "Buka Studi Kasus Lengkap", en: "Open Full Case Study" },
    fullNdaLink: { id: "Buka Halaman NDA Penuh", en: "Open Full NDA Page" },
  },
  testimonials: {
    headingFirst: { id: "Testimoni", en: "Trusted" },
    headingSecond: { id: "Rekan", en: "Feedback" },
    subtitle: {
      id: "Kutipan langsung dari atasan, rekan desain, dan klien yang bekerja sama dengan saya.",
      en: "Direct feedback from managers, design partners, and clients I worked with.",
    },
  },
  contact: {
    headingFirst: { id: "Hubungi", en: "Contact" },
    headingSecond: { id: "Saya", en: "Me" },
    subtitle: {
      id: "Terbuka untuk peluang kerja penuh waktu, remote, maupun kolaborasi proyek. Silakan kirim pesan dan saya akan membalas secepat mungkin.",
      en: "Open to full-time, remote, and project collaboration opportunities. Send a note and I will reply promptly.",
    },
    infoTitle: { id: "Informasi Kontak", en: "Contact Information" },
    emailLabel: { id: "Email", en: "Email" },
    copyEmail: { id: "Salin Email", en: "Copy Email" },
    copiedEmail: { id: "Email Disalin!", en: "Email Copied!" },
    copiedToast: { id: "Email berhasil disalin!", en: "Email copied to clipboard!" },
    locationLabel: { id: "Lokasi & Ketersediaan", en: "Location & Availability" },
    locationValue: {
      id: "Jakarta, Indonesia · Remote / Hybrid / Onsite",
      en: "Jakarta, Indonesia · Remote / Hybrid / Onsite",
    },
    phoneLabel: { id: "Telepon / WhatsApp", en: "Phone / WhatsApp" },
    connectTitle: { id: "Terhubung dengan Saya", en: "Connect With Me" },
    formTitle: { id: "Kirim Pesan", en: "Send a Message" },
    nameLabel: { id: "Nama Anda", en: "Your Name" },
    namePlaceholder: { id: "Nama Anda / Perusahaan", en: "Your Name / Company" },
    emailFieldLabel: { id: "Alamat Email", en: "Your Email" },
    emailPlaceholder: { id: "nama@perusahaan.com", en: "name@company.com" },
    messageLabel: { id: "Pesan", en: "Your Message" },
    messagePlaceholder: {
      id: "Ceritakan posisi atau proyek yang ingin didiskusikan...",
      en: "Share the role, project scope, or interview schedule you'd like to discuss...",
    },
    errName: {
      id: "Masukkan nama atau perusahaan Anda (minimal 2 karakter).",
      en: "Please enter your name or company (at least 2 characters).",
    },
    errEmail: {
      id: "Masukkan alamat email yang valid.",
      en: "Please enter a valid email address.",
    },
    errMessage: {
      id: "Tulis pesan singkat minimal 10 karakter.",
      en: "Please write a short message of at least 10 characters.",
    },
    submitIdle: { id: "Kirim Pesan", en: "Send Message" },
    submitSending: { id: "Mengirim...", en: "Sending..." },
    submitSent: { id: "Pesan Terkirim", en: "Message Sent" },
    successBanner: {
      id: "Terima kasih! Pesan Anda telah diterima dan saya akan membalas secepat mungkin.",
      en: "Thank you! Your message has been received and I will respond shortly.",
    },
    successToast: {
      id: "Pesan terkirim! Terima kasih telah menghubungi.",
      en: "Message sent! Thanks for reaching out.",
    },
  },
  cvModal: {
    titleFirst: { id: "Pendidikan &", en: "Education &" },
    titleSecond: { id: "Pengalaman", en: "Experience" },
    closeAria: { id: "Tutup modal Pengalaman dan CV", en: "Close Experience and CV modal" },
    workHeading: { id: "Pengalaman Kerja", en: "Work Experience" },
    eduHeading: { id: "Pendidikan", en: "Education" },
    printBtn: { id: "Cetak / Simpan PDF (A4)", en: "Print / Save PDF (A4)" },
    downloadBtn: { id: "Unduh CV (PDF)", en: "Download CV (PDF)" },
    downloadingToast: { id: "Mengunduh berkas CV...", en: "Downloading CV PDF..." },
  },
  footer: {
    tagline: {
      id: "Dirancang untuk keterbacaan cepat, aksesibilitas, dan evaluasi HRD.",
      en: "Built for fast scanning, accessibility, and recruiter clarity.",
    },
    digitalCv: { id: "CV Digital", en: "Digital CV" },
    downloadCv: { id: "Unduh CV (PDF)", en: "Download CV (PDF)" },
  },
  speedDial: {
    menuAria: { id: "Pilih mode latar belakang", en: "Select background mode" },
    fabLabelPrefix: { id: "Mode latar belakang:", en: "Background mode:" },
    fabLabelSuffix: { id: "Klik untuk mengganti mode.", en: "Click to change mode." },
  },
} as const;

export function tr(entry: { id: string; en: string }, locale: Locale): string {
  return entry[locale];
}
