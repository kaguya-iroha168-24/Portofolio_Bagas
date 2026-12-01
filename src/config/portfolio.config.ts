import type { PortfolioConfig } from "@/types/portfolio";

/**
 * Single Source of Truth — PRDPortofolio.md §7.3
 * Seluruh identitas pemilik, mode Hero, transisi Portal, karya, sertifikat,
 * pengalaman, skills, FAQ, dan seed guestbook dikendalikan dari file ini.
 */
export const PORTFOLIO_CONFIG: PortfolioConfig = {
  heroMode: "cosmic-3d", // "cosmic-3d" | "nature-parallax"
  enableLightPortal: true,
  enableNavbarMascot: true,
  enableSpotlightPortrait: false,
  enableSpotifyWidget: true,
  enableLiveGuestbook: true,

  owner: {
    brandMark: "Bright.NICE",
    fullName: "Bagas Septio Ramadhani",
    shortName: "Bagas",
    badgeRole: "FULL-STACK & UI/UX",
    statusText: "Open for Opportunities / Freelance",
    typewriterRoles: [
      "Full-Stack Web Developer",
      "UI/UX & Design Systems",
      "Interactive 3D Creative Coder",
    ],
    pipeRoles: "Web Dev | UI/UX Design | Motion & 3D",
    heroIntro:
      "Membangun produk web berkinerja tinggi, sistem desain aksesibel WCAG 2.1 AA, serta pengalaman storytelling 3D yang menghubungkan rekayasa perangkat lunak dengan ketajaman visual.",
    aboutBio: [
      "Saya mahasiswa S1 Informatika di Universitas Satya Terra Bhinneka (USTB) yang berfokus merancang dan membangun aplikasi web modern — mulai dari platform SaaS, sistem desain aksesibel, hingga pengalaman storytelling web 3D interaktif.",
      "Fokus saya ada di titik temu antara arsitektur frontend yang bersih dan desain interaksi yang berkesan: memastikan setiap piksel cepat dimuat, mudah diakses via keyboard, dan menghadirkan pengalaman yang langsung meyakinkan rekruter maupun klien.",
    ],
    email: "bagasggg6@gmail.com",
    location: "Medan, Indonesia · Remote / Hybrid",
    cvPdfPath: "/cv/CV-Bagas-Septio-Ramadhani.pdf",
    qrTargetUrl: "https://github.com/kaguya-iroha168-24",
    portraitMainUrl: "/images/portrait-main.jpg",
    portraitRevealUrl: "/images/portrait-reveal.jpg",
    aboutPortraitMainUrl: "/images/portrait-main.jpg",
    aboutPortraitRevealUrl: "/images/portrait-main.jpg",
    spotifyPlaylistEmbedUrl:
      "https://open.spotify.com/embed/playlist/4JkpTG8YKtNMbmSmJX1Uf9?utm_source=generator&theme=0",
    spotifyPlaylistOpenUrl:
      "https://open.spotify.com/playlist/4JkpTG8YKtNMbmSmJX1Uf9?si=f5d2bcd975bf4fba",
  },

  socials: [
    {
      id: "github",
      name: "GitHub",
      handle: "@kaguya-iroha168-24",
      url: "https://github.com/kaguya-iroha168-24",
      accent: "#E2E8F0",
    },
    {
      id: "linkedin",
      name: "LinkedIn",
      handle: "in/bagasseptio-dev",
      url: "https://www.linkedin.com",
      accent: "#38BDF8",
    },
    {
      id: "instagram",
      name: "Instagram",
      handle: "@bagasxz.24",
      url: "https://www.instagram.com/bagasxz.24",
      accent: "#F43F5E",
    },
    {
      id: "tiktok",
      name: "TikTok",
      handle: "@brightz.24",
      url: "https://www.tiktok.com/@brightz.24",
      accent: "#2DD4BF",
    },
  ],

  kpiStats: [
    {
      id: "years",
      value: 5,
      suffix: "+",
      label: "Years Experience",
      sublabel: "Produksi Web & UI/UX",
    },
    {
      id: "projects",
      value: 28,
      suffix: "+",
      label: "Projects Delivered",
      sublabel: "SaaS, Brand & 3D Web",
    },
    {
      id: "certs",
      value: 12,
      suffix: "+",
      label: "Certificates Earned",
      sublabel: "Meta, Google, AWS",
    },
    {
      id: "awards",
      value: 6,
      suffix: "+",
      label: "Awards & Honors",
      sublabel: "GEMASTIK & Hackathon",
    },
  ],

  education: [
    {
      id: "edu-ustb",
      type: "education",
      organization: "Universitas Satya Terra Bhinneka (USTB)",
      roleOrMajor: "S1 Informatika",
      period: "2024 – Present",
      employmentTag: "Undergraduate · S1 Informatika",
      initials: "USTB",
      accentColor: "#2C67ED",
      coverImageUrl: "/images/gallery/gal-6.svg",
      summary:
        "Menempuh studi S1 Informatika dengan fokus pada rekayasa perangkat lunak, pengembangan web full-stack modern, desain UI/UX, serta eksplorasi web interaktif 3D.",
      responsibilities: [
        "Aktif membangun proyek web berbasis React, TypeScript, Tailwind CSS, dan Three.js.",
        "Mendalami arsitektur antarmuka modern, sistem desain aksesibel WCAG, dan manajemen basis data.",
      ],
    },
    {
      id: "edu-sma",
      type: "education",
      organization: "SMA Negeri 1 Tanjung Morawa",
      roleOrMajor: "Sekolah Menengah Atas (SMA)",
      period: "2021 – 2024",
      employmentTag: "Senior High School",
      initials: "SMA",
      accentColor: "#34D399",
      coverImageUrl: "/images/gallery/gal-5.svg",
      summary:
        "Menyelesaikan pendidikan menengah atas di SMA Negeri 1 Tanjung Morawa sembari mulai mendalami pemrograman web, desain antarmuka, dan logika komputasi.",
      responsibilities: [
        "Mengembangkan fondasi logika pemrograman, desain digital, dan kolaborasi proyek tim.",
        "Mulai bereksperimen membangun website interaktif dan portofolio digital mandiri.",
      ],
    },
    {
      id: "edu-smp",
      type: "education",
      organization: "SMP IT Al Ikhwan",
      roleOrMajor: "Sekolah Menengah Pertama (SMP IT)",
      period: "2018 – 2021",
      employmentTag: "Junior High School",
      initials: "SMP",
      accentColor: "#A855F7",
      coverImageUrl: "/images/gallery/gal-2.svg",
      summary:
        "Menempuh pendidikan menengah pertama berbasis karakter dan teknologi di SMP IT Al Ikhwan.",
      responsibilities: [
        "Membangun kedisiplinan belajar, kepemimpinan, serta ketertarikan awal pada dunia teknologi informasi.",
      ],
    },
    {
      id: "edu-sd",
      type: "education",
      organization: "SD Muhammadiyah",
      roleOrMajor: "Sekolah Dasar (SD)",
      period: "2012 – 2018",
      employmentTag: "Elementary School",
      initials: "SD",
      accentColor: "#F59E0B",
      coverImageUrl: "/images/gallery/gal-1.svg",
      summary:
        "Menyelesaikan pendidikan dasar di SD Muhammadiyah sebagai pondasi akademik dan karakter.",
      responsibilities: [
        "Membangun dasar literasi, numerasi, kreativitas visual, dan kerja sama tim sejak dini.",
      ],
    },
  ],

  experiences: [
    {
      id: "exp-nusaniaga",
      type: "experience",
      organization: "PT NusaNiaga Digital Commerce",
      roleOrMajor: "Lead Frontend & UI/UX Engineer",
      period: "2024 – Present",
      durationBadge: "2 Tahun",
      employmentTag: "Full-time",
      initials: "NN",
      accentColor: "#2C67ED",
      coverImageUrl: "/images/projects/proj-nusa-commerce.svg",
      summary:
        "Memimpin arsitektur frontend B2B checkout & sistem desain multi-brand yang melayani 45.000+ merchant aktif.",
      responsibilities: [
        "Memangkas waktu checkout PO B2B hingga 41% (3,8 menit ke 2,2 menit) melalui batched stock validation & state machine terukur.",
        "Membangun KaryaUI Design System berisi 68+ komponen aksesibel WCAG 2.1 AA yang memangkas waktu handoff UI sebesar 54%.",
        "Mengimplementasikan pipeline Playwright E2E CI & pemantauan Core Web Vitals (LCP 1,1 detik pada 4G mobile).",
      ],
    },
    {
      id: "exp-armada",
      type: "experience",
      organization: "ArmadaTrack Logistics Cloud",
      roleOrMajor: "Senior Full-Stack Web Developer",
      period: "2022 – 2024",
      durationBadge: "2 Tahun",
      employmentTag: "Full-time",
      initials: "AT",
      accentColor: "#0EA5E9",
      coverImageUrl: "/images/projects/proj-armada-telemetry.svg",
      summary:
        "Merancang dashboard telemetri armada real-time berbasis WebSocket, Node.js, PostgreSQL, dan Redis.",
      responsibilities: [
        "Mengelola stream data 12.400+ unit armada aktif secara mulus di 60 FPS dengan latensi di bawah 85ms.",
        "Mendesain ulang modul dispatcher & peta klasterisasi geospasial yang menurunkan waktu respons insiden sebesar 33%.",
        "Menyusun lapisan caching Redis & skema query terindeks PostgreSQL untuk menekan beban server lama hingga 62%.",
      ],
    },
    {
      id: "exp-finantara",
      type: "experience",
      organization: "Finantara Corporate Systems",
      roleOrMajor: "Product UI/UX & Frontend Specialist",
      period: "2021 – 2022",
      durationBadge: "1 Tahun",
      employmentTag: "Contract",
      initials: "FN",
      accentColor: "#10B981",
      coverImageUrl: "/images/projects/proj-fintech-treasury.svg",
      summary:
        "Mengembangkan portal corporate treasury dengan alur persetujuan Maker-Checker-Approver berkeamanan tinggi.",
      responsibilities: [
        "Merancang arsitektur izin akses berbasis peran (RBAC) server-side dengan jejak audit lengkap untuk volume transaksi Rp 4,2T/bulan.",
        "Menyediakan ekspor laporan keuangan PDF & CSV instan di bawah 1 detik dengan validasi skema Zod menyeluruh.",
      ],
    },
    {
      id: "exp-digimo",
      type: "experience",
      organization: "DIGIMO Creative & Interactive Studio",
      roleOrMajor: "Creative Developer & Motion UI",
      period: "2020 – 2021",
      durationBadge: "10 Bulan",
      employmentTag: "Freelance",
      initials: "DG",
      accentColor: "#F59E0B",
      coverImageUrl: "/images/projects/proj-digimo-campaign.svg",
      summary:
        "Membuat situs kampanye peluncuran brand interaktif dengan GSAP, 3D WebGL, dan integrasi CMS cepat.",
      responsibilities: [
        "Menaikkan konversi leads klien hingga +185% melalui storytelling interaktif berkecepatan Lighthouse 98/100.",
        "Memproduksi 42+ aset kampanye web & purwarupa responsif lintas perangkat desktop dan mobile.",
      ],
    },
  ],

  toolMarquee: [
    { name: "React 19", color: "#38BDF8", abbr: "Re" },
    { name: "TypeScript", color: "#3B82F6", abbr: "TS" },
    { name: "Next.js", color: "#F8FAFC", abbr: "Nx" },
    { name: "Tailwind CSS", color: "#06B6D4", abbr: "Tw" },
    { name: "Three.js", color: "#818CF8", abbr: "3D" },
    { name: "GSAP", color: "#34D399", abbr: "GS" },
    { name: "Framer Motion", color: "#A855F7", abbr: "FM" },
    { name: "Figma", color: "#F43F5E", abbr: "Fg" },
    { name: "Supabase", color: "#10B981", abbr: "Sb" },
    { name: "PostgreSQL", color: "#60A5FA", abbr: "PG" },
    { name: "Node.js", color: "#22C55E", abbr: "Nd" },
    { name: "Playwright", color: "#F59E0B", abbr: "PW" },
  ],

  skillBars: [
    {
      id: "sk-react",
      name: "React / TypeScript / Tailwind CSS",
      category: "Frontend Architecture",
      level: 96,
      levelLabel: "Expert · 96%",
      gradient: "linear-gradient(90deg, #38BDF8, #2563EB)",
    },
    {
      id: "sk-figma",
      name: "Figma / UI-UX & Design Systems",
      category: "Product Design",
      level: 92,
      levelLabel: "Advanced · 92%",
      gradient: "linear-gradient(90deg, #F43F5E, #A855F7)",
    },
    {
      id: "sk-3d",
      name: "Three.js / GSAP / Interactive Motion",
      category: "Creative Coding",
      level: 86,
      levelLabel: "Advanced · 86%",
      gradient: "linear-gradient(90deg, #6366F1, #9333EA)",
    },
    {
      id: "sk-backend",
      name: "Node.js / PostgreSQL / Supabase",
      category: "Full-Stack & Data",
      level: 88,
      levelLabel: "Production · 88%",
      gradient: "linear-gradient(90deg, #10B981, #059669)",
    },
    {
      id: "sk-visual",
      name: "Prototyping / Brand Visual / Micro-Copy",
      category: "Visual Direction",
      level: 84,
      levelLabel: "Proficient · 84%",
      gradient: "linear-gradient(90deg, #F59E0B, #EA580C)",
    },
    {
      id: "sk-qa",
      name: "Playwright E2E / Accessibility / Perf",
      category: "Quality Engineering",
      level: 90,
      levelLabel: "Production · 90%",
      gradient: "linear-gradient(90deg, #06B6D4, #3B82F6)",
    },
  ],

  techStackGrid: [
    { name: "React", role: "UI Library", accent: "#38BDF8", abbr: "Re" },
    { name: "TypeScript", role: "Type Safety", accent: "#3B82F6", abbr: "TS" },
    { name: "Vite", role: "Build Engine", accent: "#A855F7", abbr: "Vt" },
    { name: "Tailwind CSS", role: "Design Tokens", accent: "#06B6D4", abbr: "Tw" },
    { name: "Three.js", role: "WebGL 3D", accent: "#818CF8", abbr: "3D" },
    { name: "GSAP", role: "Scroll Motion", accent: "#34D399", abbr: "GS" },
    { name: "Framer Motion", role: "Layout Spring", accent: "#EC4899", abbr: "FM" },
    { name: "Figma", role: "UI/UX System", accent: "#F43F5E", abbr: "Fg" },
    { name: "Node.js", role: "API Services", accent: "#22C55E", abbr: "Nd" },
    { name: "Supabase", role: "Realtime DB", accent: "#10B981", abbr: "Sb" },
    { name: "PostgreSQL", role: "Relational SQL", accent: "#60A5FA", abbr: "PG" },
    { name: "Playwright", role: "E2E & A11y", accent: "#F59E0B", abbr: "PW" },
  ],

  disciplines: [
    {
      slug: "web-dev",
      eyebrow: "01 · ENGINEERING",
      title: "WEB DEVELOPMENT",
      description:
        "Merancang dan membangun aplikasi web full-stack berperforma tinggi — dari SaaS B2B berskala besar, dashboard telemetri real-time, hingga portal finansial aman dengan skor Core Web Vitals di atas 95.",
      stats: "14+ Produk Produksi · LCP < 1.5s",
      previewImage: "/images/projects/proj-nusa-commerce.svg",
      brandGradient: "from-[#2C67ED]/25 via-[#0B1120] to-[#050510]",
      subFilters: ["All", "SaaS", "Realtime", "FinTech"],
    },
    {
      slug: "ui-ux",
      eyebrow: "02 · PRODUCT DESIGN",
      title: "UI/UX & DESIGN SYSTEMS",
      description:
        "Menyusun arsitektur informasi, sistem token desain multi-brand (Primitive → Semantic → Component), dan pengalaman antarmuka yang lulus audit aksesibilitas WCAG 2.1 AA tanpa mengorbankan estetika.",
      stats: "68+ Komponen Aksesibel · WCAG AA",
      previewImage: "/images/projects/proj-karya-design-system.svg",
      brandGradient: "from-[#A855F7]/25 via-[#0B1120] to-[#050510]",
      subFilters: ["All", "Design System", "Brand Campaign", "Landing Page"],
    },
    {
      slug: "motion-3d",
      eyebrow: "03 · CREATIVE TECH",
      title: "MOTION & 3D INTERACTIVE",
      description:
        "Menghidupkan storytelling web dengan fisika 3D React Three Fiber + Rapier, scroll-driven portal GSAP, dan efek liquid-glass yang tetap menjaga anggaran GPU 60 FPS serta ramah prefers-reduced-motion.",
      stats: "60 FPS WebGL · Lazy-Split Bundle",
      previewImage: "/images/projects/proj-lanyard-studio-3d.svg",
      brandGradient: "from-[#6366F1]/25 via-[#0B1120] to-[#050510]",
      subFilters: ["All", "WebGL 3D", "Interactive Showcase"],
    },
  ],

  projects: [
    {
      id: "proj-1",
      slug: "nusaniaga-b2b-checkout",
      title: "NusaNiaga B2B Procurement & Checkout Engine",
      shortDescription:
        "Redesign menyeluruh alur pengadaan B2B multi-gudang yang memangkas waktu checkout 41% dan menaikkan konversi PO sebesar 28%.",
      fullDescription:
        "Platform pengadaan B2B PT NusaNiaga sebelumnya mengalami tingkat drop-off tinggi pada langkah verifikasi stok multi-gudang dan pengisian faktur pajak NET-30. Saya merancang ulang antarmuka checkout berbasis state machine terprediksi, mengonsolidasikan validasi 4 endpoint menjadi 1 round-trip batched API, serta menerapkan auto-save draft yang tahan koneksi gudang tidak stabil. Hasilnya, waktu selesai transaksi turun dari 3,8 menit menjadi 2,2 menit dengan 0 regresi di produksi berkat 24 suite pengujian Playwright di CI.",
      category: "web-dev",
      categoryLabel: "Web Development",
      subCategory: "SaaS",
      brandColor: "#1E3A8A",
      thumbnailUrl: "/images/projects/proj-nusa-commerce.svg",
      galleryUrls: [
        "/images/projects/proj-nusa-commerce.svg",
        "/images/projects/proj-fintech-treasury.svg",
      ],
      techStack: [
        { name: "React", icon: "react", color: "#38BDF8" },
        { name: "TypeScript", icon: "ts", color: "#3B82F6" },
        { name: "PostgreSQL", icon: "pg", color: "#60A5FA" },
        { name: "Playwright", icon: "pw", color: "#F59E0B" },
      ],
      highlights: [
        "Waktu checkout PO turun 41% (3,8 menit → 2,2 menit) pada 45.000+ akun buyer B2B.",
        "Konversi pesanan terselesaikan meningkat +28% setelah konsolidasi langkah faktur pajak.",
        "Skor LCP produksi 1,1 detik pada jaringan 4G seluler melalui code-splitting terukur.",
      ],
      problem:
        "Alur checkout lama memaksa buyer melewati 6 halaman terpisah dan menunggu validasi stok berantai yang sering timeout di gudang.",
      solution:
        "Arsitektur 3-langkah terpadu dengan validasi stok paralel 110ms, auto-draft lokal, dan validasi Zod sinkron klien-server.",
      impact:
        "-41% waktu checkout, +28% konversi PO selesai, dan 0 insiden double-order sepanjang 12 bulan operasi.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "Lead Frontend & UI/UX Engineer",
      client: "PT NusaNiaga Digital Commerce",
      year: "2025",
      isFeatured: true,
    },
    {
      id: "proj-2",
      slug: "karyaui-design-system",
      title: "KaryaUI Multi-Brand Design System & Token Studio",
      shortDescription:
        "Sistem desain 3-lapis berisi 68+ komponen aksesibel WCAG 2.1 AA yang memangkas waktu handoff Figma ke produksi sebesar 54%.",
      fullDescription:
        "Untuk menyatukan 4 lini produk web yang sebelumnya memiliki gaya UI terpecah, saya memimpin pembangunan KaryaUI — sistem desain berbasis 3-layer CSS custom properties (Primitive → Semantic → Component) yang tersinkronisasi langsung dengan Figma Variables. Seluruh primitif interaktif (Dialog, Tabs, Accordion, Command Menu) mengimplementasikan focus trap keyboard penuh dan audit kontras otomatis sehingga tim produk dapat meluncurkan fitur baru 2x lebih cepat dengan konsistensi visual terjamin.",
      category: "ui-ux",
      categoryLabel: "UI/UX & Design Systems",
      subCategory: "Design System",
      brandColor: "#581C87",
      thumbnailUrl: "/images/projects/proj-karya-design-system.svg",
      galleryUrls: [
        "/images/projects/proj-karya-design-system.svg",
        "/images/projects/proj-digimo-campaign.svg",
      ],
      techStack: [
        { name: "Figma", icon: "figma", color: "#F43F5E" },
        { name: "Tailwind CSS", icon: "tw", color: "#06B6D4" },
        { name: "React", icon: "react", color: "#38BDF8" },
        { name: "TypeScript", icon: "ts", color: "#3B82F6" },
      ],
      highlights: [
        "68+ komponen produksi siap pakai untuk Dark & Light Theme dengan 0 pelanggaran axe-core.",
        "Waktu handoff desain-ke-kode berkurang 54% di seluruh 4 skuad produk.",
        "Dokumentasi interaktif + visual regression snapshot mencegah bug tampilan sebelum rilis.",
      ],
      problem:
        "Empat aplikasi internal memiliki tombol, tipografi, dan kontras gelap-terang yang tidak seragam serta tidak ramah navigasi keyboard.",
      solution:
        "Pipeline token semantik terpusat dari Figma ke Tailwind v4 + pustaka komponen headless berstandar WCAG 2.1 AA.",
      impact:
        "Adopsi 100% lintas 4 produk dalam 2 kuartal dan penurunan tiket QA visual sebesar 63%.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "Design System Architect",
      client: "Internal Multi-Brand Product Suite",
      year: "2025",
      isFeatured: true,
    },
    {
      id: "proj-3",
      slug: "armadatrack-fleet-telemetry",
      title: "ArmadaTrack Real-Time Fleet Logistics Telemetry",
      shortDescription:
        "Dashboard telemetri geospasial 60 FPS yang memantau 12.400+ armada logistik aktif secara real-time dengan latensi di bawah 85ms.",
      fullDescription:
        "Tim operasional logistik membutuhkan pandangan seketika terhadap ribuan kendaraan pengiriman lintas pulau tanpa mengalami freeze browser. Saya membangun lapisan agregasi WebSocket biner dengan Redis caching dan visualisasi kanvas teroptimasi yang hanya merender klaster dalam viewport aktif. Dispatcher kini menerima peringatan deviasi rute instan dan dapat memantau ETA armada secara responsif baik di monitor ruang kendali maupun tablet lapangan.",
      category: "web-dev",
      categoryLabel: "Web Development",
      subCategory: "Realtime",
      brandColor: "#0C4A6E",
      thumbnailUrl: "/images/projects/proj-armada-telemetry.svg",
      galleryUrls: [
        "/images/projects/proj-armada-telemetry.svg",
        "/images/projects/proj-nusa-commerce.svg",
      ],
      techStack: [
        { name: "Node.js", icon: "node", color: "#22C55E" },
        { name: "React", icon: "react", color: "#38BDF8" },
        { name: "Redis", icon: "redis", color: "#F43F5E" },
        { name: "PostgreSQL", icon: "pg", color: "#60A5FA" },
      ],
      highlights: [
        "Stabil di 60 FPS saat merender 12.400+ titik armada bergerak simultan.",
        "Latensi pembaruan telemetri < 85ms p95 lewat streaming biner & Redis pub/sub.",
        "Waktu respons dispatcher terhadap keterlambatan rute membaik 33%.",
      ],
      problem:
        "Dashboard lama merender ribuan marker DOM secara langsung sehingga browser crash dan konsumsi RAM melebihi 2 GB.",
      solution:
        "Spatial clustering di worker, kanvas 2D berakselerasi GPU dengan DPR cap, dan throttled WebSocket delta stream.",
      impact:
        "Penggunaan memori turun 78% dan dipakai rutin oleh 180+ dispatcher operasional 24/7.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "Senior Full-Stack Developer",
      client: "ArmadaTrack Logistics Cloud",
      year: "2024",
      isFeatured: true,
    },
    {
      id: "proj-4",
      slug: "orbit3d-webgl-configurator",
      title: "Orbit3D Interactive WebGL Product Configurator",
      shortDescription:
        "Studio konfigurasi produk 3D berbasis React Three Fiber & Rapier Physics dengan bundle lazy-loaded dan pause otomatis offscreen.",
      fullDescription:
        "Menjawab kebutuhan brand kreatif akan katalog produk interaktif tanpa mengorbankan kecepatan muat halaman, Orbit3D menghadirkan viewport WebGL 2.0 yang dapat diputar, diayun dengan fisika realistis, serta berganti material secara instan. Seluruh modul Three.js dan Rapier dipisahkan melalui dynamic import sehingga initial bundle tetap ringkas (< 160 KB gzipped), lengkap dengan penghentian render loop otomatis saat keluar viewport dan fallback 2D/3D halus bagi pengguna prefers-reduced-motion.",
      category: "motion-3d",
      categoryLabel: "Motion & 3D Interactive",
      subCategory: "WebGL 3D",
      brandColor: "#312E81",
      thumbnailUrl: "/images/projects/proj-lanyard-studio-3d.svg",
      galleryUrls: [
        "/images/projects/proj-lanyard-studio-3d.svg",
        "/images/projects/proj-digimo-campaign.svg",
      ],
      techStack: [
        { name: "Three.js", icon: "3d", color: "#818CF8" },
        { name: "GSAP", icon: "gsap", color: "#34D399" },
        { name: "React", icon: "react", color: "#38BDF8" },
        { name: "TypeScript", icon: "ts", color: "#3B82F6" },
      ],
      highlights: [
        "Durasi eksplorasi pengguna di halaman produk meningkat 3,4x dibanding katalog gambar statis.",
        "Code-splitting modul 3D menjaga initial core JS di bawah 160 KB gzipped.",
        "Tekstur prosedural & QR dinamis dirender tajam tanpa ketergantungan aset berat.",
      ],
      problem:
        "Implementasi 3D konvensional sering memperlambat FCP > 5 detik dan memanaskan baterai ponsel karena render loop terus berjalan.",
      solution:
        "Lazy-load R3F + Rapier, IntersectionObserver render pause, serta procedural CanvasTexture beresolusi tinggi.",
      impact:
        "Skor Lighthouse Performance 94 di mobile sekaligus memicu peningkatan interaksi produk 3,4x.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "Creative 3D Web Engineer",
      client: "Orbit3D Interactive Showcase",
      year: "2025",
      isFeatured: true,
    },
    {
      id: "proj-5",
      slug: "digimo-brand-campaign-hub",
      title: "DIGIMO Digital Agency — Brand Campaign & Web Hub",
      shortDescription:
        "Platform showcase kampanye interaktif beridentitas warna brand klien dengan CMS Supabase dan pertumbuhan leads +185%.",
      fullDescription:
        "DIGIMO membutuhkan situs kampanye peluncuran yang menonjolkan karakter warna kuning-amber khas brand mereka sekaligus memudahkan tim marketing mempublikasikan studi kasus baru tanpa bantuan developer. Saya membangun halaman showcase editorial dengan blok brand-colored banners, mockup perangkat responsif, animasi scroll-in-view GSAP, dan manajemen konten terhubung Supabase dengan RLS public-read.",
      category: "ui-ux",
      categoryLabel: "UI/UX & Design Systems",
      subCategory: "Brand Campaign",
      brandColor: "#D97706",
      brandAccentText: "#FEF3C7",
      thumbnailUrl: "/images/projects/proj-digimo-campaign.svg",
      galleryUrls: [
        "/images/projects/proj-digimo-campaign.svg",
        "/images/projects/proj-karya-design-system.svg",
      ],
      techStack: [
        { name: "React", icon: "react", color: "#38BDF8" },
        { name: "GSAP", icon: "gsap", color: "#34D399" },
        { name: "Supabase", icon: "sb", color: "#10B981" },
        { name: "Figma", icon: "figma", color: "#F43F5E" },
      ],
      highlights: [
        "Pertumbuhan leads organik & kampanye meningkat +185% dalam 90 hari pertama.",
        "42+ aset kampanye & galeri mockup tampil tanpa layout shift (CLS 0.01).",
        "Tim konten memperbarui banner proyek baru dalam 2 menit lewat CMS Supabase.",
      ],
      problem:
        "Situs lama agensi terlalu generik dan lambat sehingga calon klien korporat kesulitan menangkap karakter visual kampanye.",
      solution:
        "Sistem banner showcase berwarna brand klien + mockup perangkat + animasi scroll editorial yang ringan.",
      impact:
        "+185% inbound leads dan skor SEO Lighthouse 98/100.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "UI/UX & Creative Web Developer",
      client: "DIGIMO Digital Agency",
      year: "2024",
      isFeatured: true,
    },
    {
      id: "proj-6",
      slug: "finantara-corporate-treasury",
      title: "Finantara Corporate Treasury & Approval Portal",
      shortDescription:
        "Portal finansial korporat dengan alur Maker-Checker-Approver, audit trail RBAC ketat, dan uptime produksi 99.98%.",
      fullDescription:
        "Merancang dan membangun antarmuka web perbankan korporat yang memproses transaksi triliunan rupiah per bulan menuntut kejelasan status persetujuan serta keamanan input absolut. Saya mengimplementasikan alur kerja persetujuan 3-tingkat, validasi skema ketat di klien & server, proteksi idempotency key, serta generator laporan audit PDF/CSV di bawah 1 detik.",
      category: "web-dev",
      categoryLabel: "Web Development",
      subCategory: "FinTech",
      brandColor: "#065F46",
      thumbnailUrl: "/images/projects/proj-fintech-treasury.svg",
      galleryUrls: [
        "/images/projects/proj-fintech-treasury.svg",
        "/images/projects/proj-nusa-commerce.svg",
      ],
      techStack: [
        { name: "TypeScript", icon: "ts", color: "#3B82F6" },
        { name: "Node.js", icon: "node", color: "#22C55E" },
        { name: "PostgreSQL", icon: "pg", color: "#60A5FA" },
        { name: "Tailwind CSS", icon: "tw", color: "#06B6D4" },
      ],
      highlights: [
        "Memproses Rp 4,2T/bulan volume transaksi korporat dengan 0 insiden eskalasi hak akses.",
        "Uptime produksi 99,98% dengan mekanisme idempotency & audit log terverifikasi.",
        "Pembuatan laporan audit PDF/CSV siap unduh dalam waktu < 1 detik.",
      ],
      problem:
        "Proses persetujuan pencairan dana lintas divisi sebelumnya bergantung pada email manual yang rawan kesalahan human-error.",
      solution:
        "Portal Maker-Checker-Approver terpusat dengan tampilan matriks izin jelas dan validasi ketat di setiap aksi.",
      impact:
        "Waktu siklus persetujuan keuangan turun 52% sekaligus lolos audit keamanan eksternal tanpa temuan kritis.",
      liveUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      repoUrl: "https://github.com/kaguya-iroha168-24/Portofolio_Bagas",
      role: "Product UI/UX & Frontend Specialist",
      client: "Finantara Corporate Systems",
      year: "2024",
      isFeatured: false,
    },
  ],

  credentials: [
    {
      id: "cert-1",
      type: "certificate",
      title: "Meta Front-End Developer Professional Certificate",
      issuer: "Meta · Coursera",
      issuedDate: "Agustus 2025",
      imageUrl: "/images/certs/cert-meta-frontend.svg",
      credentialUrl: "https://www.coursera.org",
      badgeLabel: "Verified",
    },
    {
      id: "cert-2",
      type: "certificate",
      title: "Google UX Design & Systems Specialist",
      issuer: "Google Career Certificates",
      issuedDate: "Mei 2025",
      imageUrl: "/images/certs/cert-google-ux.svg",
      credentialUrl: "https://grow.google",
      badgeLabel: "Verified",
    },
    {
      id: "cert-3",
      type: "certificate",
      title: "AWS Certified Cloud Practitioner",
      issuer: "Amazon Web Services",
      issuedDate: "Januari 2025",
      imageUrl: "/images/certs/cert-aws-cloud.svg",
      credentialUrl: "https://aws.amazon.com/certification",
      badgeLabel: "Active",
    },
    {
      id: "cert-4",
      type: "certificate",
      title: "Menjadi React & TypeScript Web Expert",
      issuer: "Dicoding Indonesia",
      issuedDate: "Oktober 2024",
      imageUrl: "/images/certs/cert-dicoding-react.svg",
      credentialUrl: "https://www.dicoding.com",
      badgeLabel: "5-Star Rating",
    },
    {
      id: "award-1",
      type: "award",
      title: "Gold Medal — Desain Pengalaman Pengguna",
      issuer: "GEMASTIK Nasional · Kemendikbudristek",
      issuedDate: "2024",
      imageUrl: "/images/awards/award-gemastik.svg",
      badgeLabel: "Gold Medal",
    },
    {
      id: "award-2",
      type: "award",
      title: "Best UI/UX & Frontend Architecture",
      issuer: "Garuda Hacks National Hackathon",
      issuedDate: "2025",
      imageUrl: "/images/awards/award-hackathon.svg",
      badgeLabel: "Best Award",
    },
    {
      id: "award-3",
      type: "award",
      title: "Honorable Mention — Creative Interactive Web",
      issuer: "Indonesia Creative Tech Showcase",
      issuedDate: "2025",
      imageUrl: "/images/awards/award-showcase.svg",
      badgeLabel: "Honorable",
    },
  ],

  galleryPhotos: [
    {
      id: "gal-1",
      tag: "01 · DEMO DAY",
      caption: "Presentasi Arsitektur Checkout B2B — Jakarta Tech Summit",
      imageUrl: "/images/gallery/gal-1.svg",
    },
    {
      id: "gal-2",
      tag: "02 · DESIGN LAB",
      caption: "Workshop Token Sistem Desain KaryaUI bersama Tim Produk",
      imageUrl: "/images/gallery/gal-2.svg",
    },
    {
      id: "gal-3",
      tag: "03 · HACKATHON",
      caption: "Finalis Terbaik & Sesi Live Pitching Garuda Hacks",
      imageUrl: "/images/gallery/gal-3.svg",
    },
    {
      id: "gal-4",
      tag: "04 · WEBGL STUDIO",
      caption: "R&D Shader & Fisika 3D Web dengan Three.js + Rapier",
      imageUrl: "/images/gallery/gal-4.svg",
    },
    {
      id: "gal-5",
      tag: "05 · COMMUNITY",
      caption: "Pembicara Tamu Frontend Performance — Bandung Dev Meetup",
      imageUrl: "/images/gallery/gal-5.svg",
    },
    {
      id: "gal-6",
      tag: "06 · AWARD NIGHT",
      caption: "Penganugerahan Medali Emas Inovasi UX GEMASTIK",
      imageUrl: "/images/gallery/gal-6.svg",
    },
  ],

  faqs: [
    {
      id: "faq-1",
      question: "Kapan Bagas bisa mulai bekerja full-time atau kolaborasi proyek?",
      answer:
        "Saya saat ini terbuka untuk peluang full-time (remote/hybrid Jakarta) maupun proyek freelance terstruktur. Untuk kolaborasi proyek atau wawancara rekrutmen, jadwal dapat langsung diatur dalam 1–2 hari kerja melalui form kontak atau email karier di bawah.",
    },
    {
      id: "faq-2",
      question: "Layanan apa saja yang ditawarkan untuk klien maupun perusahaan?",
      answer:
        "Mencakup pengembangan aplikasi web Full-Stack (React, TypeScript, Next.js/Vite, Node.js, Supabase/PostgreSQL), perancangan UI/UX & Design System Figma berstandar WCAG 2.1 AA, optimasi Core Web Vitals, serta halaman web interaktif 3D/GSAP untuk peluncuran produk.",
    },
    {
      id: "faq-3",
      question: "Bagaimana alur kerja pembuatan website atau desain dari awal hingga rilis?",
      answer:
        "Dimulai dari discovery tujuan bisnis & riset pengguna (2–3 hari), penyusunan wireframe & design tokens di Figma, pengembangan iteratif dengan preview deployment Vercel setiap pekan, pengujian otomatis Playwright + audit aksesibilitas, lalu serah terima kode rapi beserta dokumentasi.",
    },
    {
      id: "faq-4",
      question: "Teknologi apa yang menjadi andalan utama untuk proyek produksi?",
      answer:
        "Stack inti meliputi React 19, TypeScript strict mode, Tailwind CSS v4, Framer Motion & GSAP untuk interaksi presisi, Three.js / React Three Fiber untuk elemen 3D, serta Node.js, PostgreSQL, dan Supabase untuk backend yang aman dengan Row Level Security (RLS).",
    },
    {
      id: "faq-5",
      question: "Bagaimana estimasi waktu pengerjaan dan transparansi biaya?",
      answer:
        "Landing page interaktif atau portofolio kustom umumnya membutuhkan 1–2 minggu; aplikasi web SaaS atau sistem desain penuh berkisar 3–8 minggu tergantung ruang lingkup fitur. Estimasi biaya disepakati transparan di awal berdasarkan milestone yang terukur.",
    },
    {
      id: "faq-6",
      question: "Apakah hasil website sudah dioptimalkan untuk mobile, SEO, dan kecepatan?",
      answer:
        "Ya. Setiap proyek diuji pada breakpoint 390px, 768px, dan 1440px tanpa horizontal overflow, mendukung prefers-reduced-motion, memakai lazy-loading untuk modul 3D/gambar, serta mengincar skor Lighthouse Performance ≥ 90 dan Accessibility/SEO ≥ 95.",
    },
  ],

  seedComments: [
    {
      id: "seed-1",
      author_name: "Raka Mahendra — Engineering Manager",
      message:
        "Transisi Dark ke Light lewat portal PORTOFOLIO-nya mulus banget! Detail 3D lanyard sama QR di belakang langsung bikin terkesan waktu review kandidat.",
      avatar_url: null,
      is_pinned: true,
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 3).toISOString(),
    },
    {
      id: "seed-2",
      author_name: "Nadia Putri — Product Designer",
      message:
        "Suka banget sama 3D Glass Folders dan efek spotlight blueprint di foto About. Kerapian tipografi serta kontras light mode-nya kerasa niat banget.",
      avatar_url: null,
      is_pinned: false,
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    },
    {
      id: "seed-3",
      author_name: "Dimas Kurniawan — Tech Lead",
      message:
        "Studi kasus NusaNiaga dan KaryaUI jelas banget dari masalah, solusi arsitektur, sampai dampak angkanya. Clean execution!",
      avatar_url: null,
      is_pinned: false,
      created_at: new Date(Date.now() - 1000 * 60 * 60 * 74).toISOString(),
    },
  ],
};
