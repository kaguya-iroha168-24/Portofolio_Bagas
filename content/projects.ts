import type { Project } from "./types";

/**
 * CURATED PORTFOLIO PROJECTS
 * - 4 proyek `featured: true` tampil di Beranda (memenuhi batas PRD: 3–5 karya terbaik).
 * - 2 proyek `featured: false` tampil di halaman arsip /projects.
 * - Proyek NDA (`enterprise-treasury-platform`) menyimpan bagian detail privat secara eksklusif di server (`src/lib/nda-content.server.ts`).
 */
export const projects: Project[] = [
  {
    slug: "b2b-procurement-checkout",
    featured: true,
    category: "Web Apps",
    status: "shipped",
    year: "2025",
    duration: { id: "14 Minggu", en: "14 Weeks" },
    role: { id: "Lead Frontend Engineer", en: "Lead Frontend Engineer" },
    team: {
      id: "1 PM, 1 Product Designer, 2 Backend Engineers, 1 QA",
      en: "1 PM, 1 Product Designer, 2 Backend Engineers, 1 QA",
    },
    companyOrContext: {
      id: "PT Nusa Niaga Digital — Platform Pengadaan B2B",
      en: "PT Nusa Niaga Digital — B2B Procurement Platform",
    },
    tools: ["Next.js", "TypeScript", "PostgreSQL", "Playwright"],
    title: {
      id: "Memangkas Waktu Checkout B2B 41% — Redesain Arsitektur Pengadaan",
      en: "Cut B2B Checkout Time by 41% — Procurement Architecture Rebuild",
    },
    summary: {
      id: "Merancang ulang alur checkout multi-gudang untuk 18.000+ pembeli grosir agar validasi stok, persetujuan kredit, dan penerbitan PO selesai dalam satu layar terstruktur.",
      en: "Rebuilt the multi-warehouse checkout flow for 18,000+ wholesale buyers so stock checks, credit approval, and purchase orders finish in one structured workspace.",
    },
    thumbnail: "/images/projects-v2/b2b-checkout.svg",
    thumbnailAlt: {
      id: "Pratinjau antarmuka checkout pengadaan B2B dengan ringkasan PO dan indikator penurunan waktu 41 persen",
      en: "B2B procurement checkout interface preview showing purchase order summary and 41 percent checkout time reduction",
    },
    keyMetrics: [
      {
        label: { id: "Waktu Checkout", en: "Checkout Duration" },
        value: "-41%",
        numericValue: 41,
        prefix: "-",
        suffix: "%",
        detail: { id: "Turun dari 3,8 menit ke 2,2 menit per PO", en: "Down from 3.8 min to 2.2 min per PO" },
      },
      {
        label: { id: "Konversi PO Selesai", en: "PO Completion Rate" },
        value: "+28%",
        numericValue: 28,
        prefix: "+",
        suffix: "%",
        detail: { id: "Tingkat drop-off langkah pajak & alamat turun tajam", en: "Sharp drop in tax and delivery-step abandonment" },
      },
      {
        label: { id: "LCP Produksi", en: "Production LCP" },
        value: "1.1s",
        numericValue: 1.1,
        suffix: "s",
        decimals: 1,
        detail: { id: "Persentil ke-75 pada jaringan 4G seluler", en: "75th percentile on mobile 4G networks" },
      },
    ],
    liveUrl: "https://nusa-procurement-demo.bagaspratama.dev",
    repoUrl: "https://github.com/bagaspratama-dev/b2b-checkout-architecture",
    caseStudy: {
      situation: [
        {
          id: "Platform pengadaan grosir PT Nusa Niaga Digital memproses lebih dari 4.200 pesanan mingguan dari tim pembelian ritel dan hotel. Namun, data analitik menunjukkan 34% keranjang ditinggalkan pada tahap konfirmasi pengiriman dan termin pembayaran.",
          en: "PT Nusa Niaga Digital's wholesale platform processed 4,200+ weekly orders from retail and hospitality buyers. Analytics showed 34% of carts were abandoned during delivery scheduling and payment-term confirmation.",
        },
        {
          id: "Alur lama memecah checkout ke dalam 6 halaman terpisah yang saling memuat ulang seluruh data gudang dan harga grosir setiap kali pengguna berpindah langkah. Pembeli sering kehilangan input nomor faktur pajak saat menekan tombol kembali di browser.",
          en: "The legacy flow split checkout across 6 separate pages that re-fetched warehouse availability and tiered pricing on every step. Buyers routinely lost tax-invoice inputs whenever they pressed the browser back button.",
        },
      ],
      constraints: [
        {
          id: "Harus mempertahankan kompatibilitas 100% dengan ERP lama yang hanya menerima payload PO tunggal dan memiliki batas rate-limit 30 permintaan/detik.",
          en: "Strict backward compatibility with a legacy ERP that accepted only single PO payloads under a 30 req/sec rate limit.",
        },
        {
          id: "Tidak boleh ada downtime selama migrasi; rilis wajib berjalan bertahap dengan feature flag untuk 10% → 50% → 100% akun pembeli.",
          en: "Zero downtime during rollout; required incremental feature-flag migration across 10% -> 50% -> 100% of buyer accounts.",
        },
        {
          id: "Lebih dari 46% petugas pembelian mengakses konfirmasi PO lewat ponsel di area gudang dengan koneksi 4G tidak stabil.",
          en: "46%+ of purchasing staff confirmed POs on phones inside warehouses with intermittent 4G coverage.",
        },
      ],
      decisions: [
        {
          title: {
            id: "1. Menyatukan 6 langkah ke dalam 3 panel progresif dengan auto-save lokal",
            en: "1. Consolidated 6 pages into 3 progressive sections with local draft persistence",
          },
          context: {
            id: "Pembeli harus memeriksa ulang alamat cabang, jadwal truk, dan NPWP sebelum persetujuan manajer.",
            en: "Buyers needed to review branch addresses, truck schedules, and tax IDs before manager sign-off.",
          },
          decision: {
            id: "Mengganti multi-page wizard dengan accordion progresif satu rute yang menyimpan draft terenkripsi di sessionStorage dan menyinkronkan URL state.",
            en: "Replaced the multi-page wizard with a single-route progressive layout backed by sessionStorage draft persistence and URL state sync.",
          },
          tradeoff: {
            id: "Kompleksitas validasi form di klien sedikit meningkat, tetapi kami menutup risikonya dengan skema Zod terpadu antara klien dan server.",
            en: "Client-side validation logic became stricter, mitigated by sharing one Zod schema between frontend forms and API routes.",
          },
        },
        {
          title: {
            id: "2. Menggabungkan 5 panggilan API stok & ongkir menjadi 1 endpoint teragregasi",
            en: "2. Batched 5 inventory and freight calls into 1 aggregated BFF endpoint",
          },
          context: {
            id: "Di alur lama, mengubah kuantitas 1 SKU memicu 5 permintaan jaringan berurutan yang membuat UI terasa membeku 1,8 detik.",
            en: "Previously, changing one SKU quantity triggered 5 sequential network calls, freezing UI feedback for 1.8 seconds.",
          },
          decision: {
            id: "Membangun Route Handler agregasi dengan debounce 250ms, optimistic UI update untuk subtotal, dan caching tarif pengiriman selama 5 menit.",
            en: "Built an aggregated Route Handler with 250ms debouncing, optimistic subtotal updates, and 5-minute freight rate caching.",
          },
          tradeoff: {
            id: "Harga akhir tetap diverifikasi ulang saat submit ke ERP untuk mencegah selisih stok real-time, dengan diff dialog yang jelas jika ada perubahan kuota.",
            en: "Final stock is still re-checked on ERP submission to prevent overselling, surfacing a clear inline diff if warehouse stock shifted.",
          },
        },
        {
          title: {
            id: "3. Pengaman rilis bertahap dengan Playwright E2E di CI",
            en: "3. Staged rollout guarded by Playwright E2E checks in CI",
          },
          context: {
            id: "Kesalahan kalkulasi PPN atau termin kredit bisa berdampak langsung ke penagihan faktur korporasi.",
            en: "Any VAT or credit-term calculation bug directly broke enterprise invoicing.",
          },
          decision: {
            id: "Menulis 24 skenario Playwright untuk kasus batas (multi-gudang, kredit melampaui limit, koneksi terputus di tengah submit) yang wajib lolos sebelum merge.",
            en: "Authored 24 Playwright edge-case tests (multi-warehouse splits, credit limit overages, offline mid-submit recovery) gating every merge.",
          },
          tradeoff: {
            id: "Menambah waktu pipeline CI sekitar 2,5 menit, jauh lebih murah dibanding biaya koreksi faktur manual.",
            en: "Added 2.5 minutes to CI runtime, far cheaper than manual invoice reconciliation.",
          },
        },
      ],
      resultsNarrative: {
        id: "Setelah 8 minggu peluncuran penuh ke seluruh akun B2B, rata-rata waktu penyelesaian checkout turun dari 3,8 menit menjadi 2,2 menit (-41%), rasio konversi PO selesai naik 28%, dan tiket dukungan terkait 'form gagal kirim' menyusut 71%.",
        en: "Eight weeks after reaching 100% of B2B accounts, median checkout time dropped from 3.8 minutes to 2.2 minutes (-41%), PO completion rose 28%, and support tickets for failed submissions dropped 71%.",
      },
      benchmarks: [
        {
          metric: { id: "Median Waktu Checkout", en: "Median Checkout Time" },
          before: "3.8 mnt",
          after: "2.2 mnt",
          beforeScore: 92,
          afterScore: 54,
          delta: "-41%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Rasio PO Selesai", en: "PO Completion Rate" },
          before: "66%",
          after: "84.5%",
          beforeScore: 66,
          afterScore: 85,
          delta: "+28%",
          higherIsBetter: true,
        },
        {
          metric: { id: "Largest Contentful Paint (4G)", en: "Largest Contentful Paint (4G)" },
          before: "3.4 dtk",
          after: "1.1 dtk",
          beforeScore: 86,
          afterScore: 28,
          delta: "-68%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Tiket Error Form / Bulan", en: "Form Failure Tickets / Mo" },
          before: "142 tiket",
          after: "41 tiket",
          beforeScore: 90,
          afterScore: 26,
          delta: "-71%",
          higherIsBetter: false,
        },
      ],
      beforeAfter: {
        title: {
          id: "Perbandingan Alur Checkout: Sebelum vs Sesudah",
          en: "Checkout Flow Comparison: Before vs After",
        },
        beforeLabel: { id: "Sebelum (6 Langkah Terpisah)", en: "Before (6 Split Pages)" },
        afterLabel: { id: "Sesudah (1 Workspace Progresif)", en: "After (1 Progressive Workspace)" },
        beforeSrc: "/images/projects/b2b-before.svg",
        afterSrc: "/images/projects/b2b-after.svg",
        beforeAlt: {
          id: "Diagram antarmuka checkout lama dengan 6 halaman terpisah dan beban reload penuh",
          en: "Legacy checkout UI diagram showing 6 separate screens and full-page reloads",
        },
        afterAlt: {
          id: "Diagram antarmuka checkout baru satu layar dengan validasi stok real-time dan ringkasan PO lengket",
          en: "New single-workspace checkout UI diagram with live stock validation and sticky PO summary",
        },
        summary: {
          id: "Geser garis pembanding untuk melihat pemangkasan langkah input, ringkasan PO yang selalu terlihat, dan penghapusan reload antar-tahap.",
          en: "Drag the divider to compare reduced form steps, persistent PO totals, and removal of inter-step reloads.",
        },
      },
      artifacts: [
        {
          id: "b2b-arch",
          src: "/images/projects/b2b-architecture.svg",
          alt: {
            id: "Diagram arsitektur BFF agregasi validasi stok dan penyimpanan draft klien",
            en: "BFF architecture diagram showing batched inventory validation and client draft persistence",
          },
          caption: {
            id: "Arsitektur BFF Route Handler: menggabungkan validasi stok, tarif truk, dan plafon kredit ke 1 round-trip.",
            en: "BFF Route Handler architecture: batching stock checks, freight pricing, and credit limits into 1 round-trip.",
          },
          width: 1200,
          height: 750,
        },
      ],
      takeaways: [
        {
          id: "Menonton 15 rekaman sesi pengguna nyata mengungkap masalah hilangnya input NPWP jauh lebih cepat daripada rapat asumsi internal.",
          en: "Watching 15 real buyer session recordings uncovered the lost tax-ID bug faster than weeks of internal debate.",
        },
        {
          id: "Merancang rilis lewat feature flag membuat tim bisnis percaya diri karena metrik konversi bisa dibandingkan secara langsung antara kelompok lama dan baru.",
          en: "Rolling out behind feature flags built stakeholder trust because conversion metrics could be verified side by side.",
        },
      ],
    },
  },
  {
    slug: "nusa-design-system",
    featured: true,
    category: "UI Systems",
    status: "shipped",
    year: "2024",
    duration: { id: "16 Minggu (v1 & Adopsi)", en: "16 Weeks (v1 & Adoption)" },
    role: { id: "Senior UI Systems Engineer", en: "Senior UI Systems Engineer" },
    team: {
      id: "2 Product Designers, 1 Frontend Engineer, 4 Squad Representatives",
      en: "2 Product Designers, 1 Frontend Engineer, 4 Squad Representatives",
    },
    companyOrContext: {
      id: "PT Nusa Niaga Digital — Design System Lintas Produk",
      en: "PT Nusa Niaga Digital — Cross-Product Design System",
    },
    tools: ["React", "TypeScript", "Tailwind CSS", "Radix UI"],
    title: {
      id: "Mempercepat Rilis Fitur 2,3× — Design System Multi-Brand 48 Komponen",
      en: "Accelerated Feature Shipping 2.3× — 48-Component Multi-Brand Design System",
    },
    summary: {
      id: "Menyatukan 4 aplikasi web yang sebelumnya memiliki tombol, modal, dan tabel berbeda ke dalam satu paket komponen ber-token dengan jaminan aksesibilitas WCAG 2.1 AA.",
      en: "Unified 4 web products that previously maintained diverging buttons, modals, and data tables into one token-driven component library compliant with WCAG 2.1 AA.",
    },
    thumbnail: "/images/projects-v2/nusa-design-system.svg",
    thumbnailAlt: {
      id: "Pratinjau arsitektur token warna, tipografi, dan 48 komponen aksesibel Nusa UI Design System",
      en: "Preview of Nusa UI Design System color tokens, typography scale, and 48 accessible components",
    },
    keyMetrics: [
      {
        label: { id: "Kecepatan Rilis UI", en: "UI Delivery Speed" },
        value: "2.3×",
        numericValue: 2.3,
        suffix: "×",
        decimals: 1,
        detail: { id: "Waktu implementasi fitur front-end baru turun > 50%", en: "New feature UI implementation time cut by > 50%" },
      },
      {
        label: { id: "Kepatuhan WCAG 2.1 AA", en: "WCAG 2.1 AA Compliance" },
        value: "100%",
        numericValue: 100,
        suffix: "%",
        detail: { id: "Seluruh 48 komponen teruji keyboard & screen reader", en: "All 48 components verified for keyboard & screen readers" },
      },
      {
        label: { id: "Bug Inkonsistensi UI", en: "UI Inconsistency Bugs" },
        value: "-64%",
        numericValue: 64,
        prefix: "-",
        suffix: "%",
        detail: { id: "Penurunan tiket QA visual lintas 4 skuad produk", en: "Drop in visual QA defects across 4 product squads" },
      },
    ],
    liveUrl: "https://nusa-ui-docs.bagaspratama.dev",
    repoUrl: "https://github.com/bagaspratama-dev/nusa-ui-system",
    caseStudy: {
      situation: [
        {
          id: "Empat produk web internal berkembang secara terpisah selama 3 tahun. Akibatnya, terdapat 7 implementasi modal dialog, 5 variasi date-picker, dan 19 shade warna biru berbeda di repositori produksi.",
          en: "Four internal web apps grew independently over 3 years, leaving 7 modal implementations, 5 date-picker variants, and 19 competing blue hex values in production.",
        },
        {
          id: "Setiap perubahan branding atau perbaikan fokus keyboard harus diulang 4 kali, sementara proses QA desain memakan hampir 30% durasi sprint.",
          en: "Every brand update or keyboard-focus fix had to be repeated 4 times, and design QA consumed nearly 30% of each sprint.",
        },
      ],
      constraints: [
        {
          id: "Adopsi tidak boleh memaksa rewrite besar-besaran; komponen baru harus dapat dipakai berdampingan dengan kode CSS lama.",
          en: "Adoption could not require a big-bang rewrite; new components had to coexist safely alongside legacy CSS.",
        },
        {
          id: "Mendukung 2 tema brand (Nusa Grosir & Nusa Mitra) plus mode gelap tanpa menggandakan file komponen.",
          en: "Needed to theme 2 brands (Nusa Grosir & Nusa Mitra) plus dark mode without duplicating component code.",
        },
      ],
      decisions: [
        {
          title: {
            id: "1. Arsitektur 3 lapis Design Token (Primitive → Semantic → Component)",
            en: "1. Three-layer Design Token pipeline (Primitive -> Semantic -> Component)",
          },
          context: {
            id: "Warna mentah (hex) yang ditulis langsung di komponen membuat switching tema dan audit kontras tidak mungkin diotomatisasi.",
            en: "Hardcoded hex values scattered in components made theme switching and automated contrast checks impossible.",
          },
          decision: {
            id: "Menyinkronkan Figma Variables ke CSS Custom Properties semantik (`--surface-card`, `--ink-primary`, `--accent-action`) dengan uji rasio kontras otomatis di CI.",
            en: "Synced Figma Variables to semantic CSS Custom Properties (`--surface-card`, `--ink-primary`, `--accent-action`) paired with automated contrast tests in CI.",
          },
          tradeoff: {
            id: "Memerlukan 2 minggu di awal untuk menyepakati penamaan token bersama desainer, namun menghilangkan perdebatan warna di sprint berikutnya.",
            en: "Took 2 upfront weeks to align naming with designers, eliminating color-naming churn in all future sprints.",
          },
        },
        {
          title: {
            id: "2. Menggunakan Radix UI Primitives sebagai fondasi interaksi kompleks",
            en: "2. Built complex interactive widgets on Radix UI Primitives",
          },
          context: {
            id: "Membangun focus trap, roving tabindex, dan ARIA combobox dari nol rawan bug di lintas browser.",
            en: "Hand-rolling focus traps, roving tabindex, and ARIA comboboxes is error-prone across browsers.",
          },
          decision: {
            id: "Membungkus Radix Primitives dengan styling Tailwind terkontrol dan API props ringkas sehingga engineer cukup memakai `<Dialog>` atau `<Select>` yang sudah aksesibel secara bawaan.",
            en: "Wrapped Radix Primitives in styled, strongly-typed Tailwind APIs so engineers get accessible `<Dialog>` and `<Select>` behavior by default.",
          },
          tradeoff: {
            id: "Menambah sedikit ketergantungan eksternal terukur (~8 KB gzipped per primitif terpakai), tetapi menghemat ratusan jam maintenance aksesibilitas.",
            en: "Added modest tree-shakable dependency size (~8 KB gzipped per primitive used), saving hundreds of accessibility maintenance hours.",
          },
        },
      ],
      resultsNarrative: {
        id: "Dalam 2 kuartal, 92% layar aktif di keempat produk telah memakai komponen Nusa UI. Siklus implementasi halaman baru turun dari rata-rata 9 hari kerja menjadi 4 hari kerja (2,3× lebih cepat).",
        en: "Within 2 quarters, 92% of active screens across all four products ran on Nusa UI. New screen implementation dropped from an average of 9 working days to 4 days (2.3× faster).",
      },
      benchmarks: [
        {
          metric: { id: "Waktu Implementasi Halaman Baru", en: "New Screen Build Time" },
          before: "9.0 hari",
          after: "3.9 hari",
          beforeScore: 90,
          afterScore: 39,
          delta: "2.3×",
          higherIsBetter: false,
        },
        {
          metric: { id: "Tiket Bug Inkonsistensi UI / Sprint", en: "Visual QA Defects / Sprint" },
          before: "28 tiket",
          after: "10 tiket",
          beforeScore: 88,
          afterScore: 32,
          delta: "-64%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Audit Kontras & Keyboard WCAG AA", en: "WCAG AA Contrast & Keyboard Pass" },
          before: "58%",
          after: "100%",
          beforeScore: 58,
          afterScore: 100,
          delta: "+42 pp",
          higherIsBetter: true,
        },
      ],
      beforeAfter: {
        title: {
          id: "Audit Konsistensi Komponen: Sebelum vs Sesudah Nusa UI",
          en: "Component Consistency Audit: Before vs After Nusa UI",
        },
        beforeLabel: { id: "Sebelum (Ad-Hoc CSS per Skuad)", en: "Before (Ad-Hoc Squad CSS)" },
        afterLabel: { id: "Sesudah (Token & 48 Komponen Terpusat)", en: "After (Unified Tokens & 48 Components)" },
        beforeSrc: "/images/projects/ds-before.svg",
        afterSrc: "/images/projects/ds-after.svg",
        beforeAlt: {
          id: "Tampilan komponen tidak konsisten sebelum penyeragaman design system",
          en: "Inconsistent button, input, and badge styles prior to design system adoption",
        },
        afterAlt: {
          id: "Tampilan sistem komponen seragam dengan token warna dan fokus keyboard yang konsisten",
          en: "Unified component system with consistent color tokens and keyboard focus indicators",
        },
        summary: {
          id: "Perbandingan langsung antara antarmuka terfragmentasi sebelum standarisasi dan pola komponen terpadu setelah Nusa UI diterapkan.",
          en: "Direct comparison between fragmented pre-system controls and unified token-backed Nusa UI primitives.",
        },
      },
      artifacts: [
        {
          id: "ds-tokens",
          src: "/images/projects/ds-token-layers.svg",
          alt: {
            id: "Diagram tiga lapisan token desain dari primitive ke semantic hingga component",
            en: "Three-layer design token architecture from primitive to semantic to component variables",
          },
          caption: {
            id: "Pemetaan 3 lapis token desain yang memungkinkan perpindahan tema tanpa menyentuh JSX komponen.",
            en: "Three-layer token mapping enabling brand and dark-mode switching without touching component JSX.",
          },
          width: 1200,
          height: 750,
        },
      ],
      takeaways: [
        {
          id: "Design system berhasil bukan karena jumlah komponennya, melainkan karena dokumentasi contoh pakai nyata dan proses adopsi bertahap yang rendah friksi.",
          en: "A design system succeeds not by component count, but by practical usage docs and low-friction incremental adoption.",
        },
        {
          id: "Menyertakan uji aksesibilitas di CI mencegah regresi kontras atau focus ring masuk kembali saat tim sibuk mengejar deadline.",
          en: "Putting automated accessibility checks into CI stopped contrast and focus-ring regressions during tight release weeks.",
        },
      ],
    },
  },
  {
    slug: "logistik-fleet-performance",
    featured: true,
    category: "Performance",
    status: "client",
    year: "2024",
    duration: { id: "10 Minggu", en: "10 Weeks" },
    role: { id: "Performance & Full-Stack Engineer", en: "Performance & Full-Stack Engineer" },
    team: {
      id: "CTO Klien, 2 Backend Engineers, 1 Ops Lead",
      en: "Client CTO, 2 Backend Engineers, 1 Ops Lead",
    },
    companyOrContext: {
      id: "JalurCepat Logistics Tech — Proyek Klien",
      en: "JalurCepat Logistics Tech — Client Engagement",
    },
    tools: ["Next.js", "TypeScript", "WebSockets", "Redis"],
    title: {
      id: "Menurunkan LCP dari 4,8 dtk ke 1,2 dtk — Dashboard Armada Real-Time",
      en: "Reduced LCP from 4.8s to 1.2s — Real-Time Fleet Telemetry Dashboard",
    },
    summary: {
      id: "Mengoptimasi dashboard pelacakan 12.000+ pengiriman harian yang sebelumnya membeku di browser operator dengan virtualisasi tabel, batching WebSocket, dan pemangkasan bundle JS 58%.",
      en: "Optimized a live 12,000+ shipment tracking dashboard that previously froze dispatcher browsers using row virtualization, WebSocket batching, and a 58% JS bundle cut.",
    },
    thumbnail: "/images/projects-v2/fleet-telemetry.svg",
    thumbnailAlt: {
      id: "Pratinjau dashboard telemetri armada real-time dengan penurunan LCP dari 4,8 detik menjadi 1,2 detik",
      en: "Real-time fleet telemetry dashboard preview showing LCP reduction from 4.8s to 1.2s",
    },
    keyMetrics: [
      {
        label: { id: "Largest Contentful Paint", en: "Largest Contentful Paint" },
        value: "1.2s",
        numericValue: 1.2,
        suffix: "s",
        decimals: 1,
        detail: { id: "Turun dari 4,8 detik pada laptop operasional standar", en: "Down from 4.8s on standard dispatcher laptops" },
      },
      {
        label: { id: "Ukuran JS Bundle Awal", en: "Initial JS Bundle" },
        value: "-58%",
        numericValue: 58,
        prefix: "-",
        suffix: "%",
        detail: { id: "Dari 890 KB menjadi 374 KB gzipped", en: "From 890 KB down to 374 KB gzipped" },
      },
      {
        label: { id: "Frame Rate Tabel 12K Baris", en: "12K-Row Table Frame Rate" },
        value: "60 FPS",
        numericValue: 60,
        suffix: " FPS",
        detail: { id: "Stabil saat menerima 80 pembaruan GPS/detik", en: "Steady while ingesting 80 GPS updates/sec" },
      },
    ],
    liveUrl: "https://fleet-perf-demo.bagaspratama.dev",
    repoUrl: "https://github.com/bagaspratama-dev/fleet-telemetry-perf",
    caseStudy: {
      situation: [
        {
          id: "Operator pusat kendali JalurCepat memantau ribuan truk pengiriman secara langsung dari pukul 06.00 hingga 22.00. Setelah volume pengiriman naik 3×, tab browser mulai menggunakan > 1,8 GB RAM dan sering crash di tengah jam sibuk.",
          en: "JalurCepat dispatchers monitored thousands of delivery trucks live from 6 AM to 10 PM. After shipment volume tripled, browser tabs climbed past 1.8 GB RAM and routinely crashed during peak hours.",
        },
        {
          id: "Profiling Chrome DevTools menunjukkan 3 penyebab utama: seluruh 12.000 baris tabel dirender ke DOM sekaligus, setiap pesan WebSocket memicu re-render penuh pohon React, dan library peta serta export Excel dimuat sinkron di halaman awal.",
          en: "Chrome DevTools profiling exposed 3 root causes: all 12,000 table rows were mounted in the DOM at once, every WebSocket packet re-rendered the full React tree, and map plus Excel export libraries loaded synchronously on boot.",
        },
      ],
      constraints: [
        {
          id: "Perangkat keras operator di gudang daerah sebagian besar memakai laptop RAM 8 GB dan koneksi 10 Mbps.",
          en: "Regional hub dispatchers operated mostly on 8 GB RAM laptops over 10 Mbps links.",
        },
        {
          id: "Keterlambatan tampilan status pengiriman darurat tidak boleh melebihi 2 detik dari sinyal GPS masuk.",
          en: "Emergency shipment alerts had to surface within 2 seconds of GPS ingestion.",
        },
      ],
      decisions: [
        {
          title: {
            id: "1. Buffer WebSocket per 500ms + Normalisasi Store berbasis ID",
            en: "1. 500ms WebSocket frame buffering + ID-normalized state store",
          },
          context: {
            id: "80 event GPS per detik memicu 80 siklus reconciler React yang menghabiskan main thread.",
            en: "80 GPS packets per second triggered 80 React reconciliation cycles, starving the main thread.",
          },
          decision: {
            id: "Mengumpulkan pembaruan WebSocket ke dalam ring buffer selama 500ms, lalu menerapkan patch hanya ke baris truk yang berubah melalui selector per-ID.",
            en: "Collected WebSocket deltas into a 500ms ring buffer and flushed granular updates only to subscribed row IDs.",
          },
          tradeoff: {
            id: "Menambah jeda visual maksimum 0,5 detik yang tidak terasa manusia, tetapi menurunkan penggunaan CPU browser hingga 76%.",
            en: "Introduced a 0.5s max visual batch window imperceptible to dispatchers while cutting browser CPU load by 76%.",
          },
        },
        {
          title: {
            id: "2. Virtualisasi Tabel + Lazy-Loading Modul Peta & Ekspor CSV/XLSX",
            en: "2. Windowed row virtualization + on-demand map and export bundles",
          },
          context: {
            id: "Hanya 22–28 baris pengiriman yang terlihat di layar pada satu waktu, namun 12.000 node DOM sebelumnya tetap hidup.",
            en: "Only 22–28 rows were visible at any moment, yet 12,000 DOM nodes remained mounted.",
          },
          decision: {
            id: "Menerapkan virtualisasi jendela (hanya ~40 baris terpasang di DOM) dan memisahkan modul peta + generator Excel ke dynamic import saat tab dibuka.",
            en: "Implemented windowed virtualization (~40 mounted rows) and moved map rendering plus Excel export behind dynamic imports.",
          },
          tradeoff: {
            id: "Fitur pencarian cepat browser (`Ctrl+F`) tidak bisa mencari baris offscreen, sehingga kami membangun kolom filter instan server+indeks klien berkecepatan < 20ms.",
            en: "Native `Ctrl+F` cannot match unmounted rows, so we shipped an indexed instant search bar responding in under 20ms.",
          },
        },
      ],
      resultsNarrative: {
        id: "Pemakaian RAM stabil di kisaran 210 MB setelah 8 jam pemakaian non-stop (turun dari 1,8 GB), LCP turun dari 4,8 detik ke 1,2 detik, dan insiden browser hang di ruang kendali hilang sepenuhnya.",
        en: "Memory stayed flat around 210 MB across 8-hour shifts (down from 1.8 GB), LCP fell from 4.8s to 1.2s, and mid-shift browser freezes dropped to zero.",
      },
      benchmarks: [
        {
          metric: { id: "Largest Contentful Paint (LCP)", en: "Largest Contentful Paint (LCP)" },
          before: "4.8 dtk",
          after: "1.2 dtk",
          beforeScore: 95,
          afterScore: 24,
          delta: "-75%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Interaction to Next Paint (INP)", en: "Interaction to Next Paint (INP)" },
          before: "540 ms",
          after: "68 ms",
          beforeScore: 92,
          afterScore: 14,
          delta: "-87%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Konsumsi Memori (Shift 8 Jam)", en: "Memory Footprint (8h Shift)" },
          before: "1,840 MB",
          after: "210 MB",
          beforeScore: 96,
          afterScore: 12,
          delta: "-89%",
          higherIsBetter: false,
        },
        {
          metric: { id: "Ukuran JS Bundle Awal", en: "Initial JS Bundle" },
          before: "890 KB",
          after: "374 KB",
          beforeScore: 89,
          afterScore: 37,
          delta: "-58%",
          higherIsBetter: false,
        },
      ],
      artifacts: [
        {
          id: "fleet-perf-flame",
          src: "/images/projects/fleet-pipeline.svg",
          alt: {
            id: "Diagram perbandingan pipeline pembaruan WebSocket sebelum dan sesudah batching 500ms",
            en: "Comparison diagram of WebSocket update pipeline before and after 500ms batching",
          },
          caption: {
            id: "Alur batching WebSocket 500ms dan virtualisasi baris yang menurunkan beban main-thread 76%.",
            en: "500ms WebSocket batching and row virtualization pipeline that cut main-thread work by 76%.",
          },
          width: 1200,
          height: 750,
        },
      ],
      takeaways: [
        {
          id: "Optimasi performa harus selalu dimulai dari pengukuran profil nyata (heap snapshot & flame chart), bukan tebakan refactoring.",
          en: "Performance work must start from real profiler traces (heap snapshots and flame charts), never guesswork refactors.",
        },
        {
          id: "Saat memvirtualisasi tabel operasional, menyertakan shortcut pencarian keyboard sendiri sangat penting agar kebiasaan kerja operator tidak terganggu.",
          en: "When virtualizing operational tables, shipping a fast keyboard-driven filter preserves dispatcher muscle memory.",
        },
      ],
    },
  },
  {
    slug: "enterprise-treasury-platform",
    featured: true,
    category: "Web Apps",
    status: "nda",
    ndaProtected: true,
    year: "2025",
    duration: { id: "18 Minggu", en: "18 Weeks" },
    role: { id: "Full-Stack Engineer", en: "Full-Stack Engineer" },
    team: {
      id: "1 Product Lead, 1 Security Architect, 3 Engineers",
      en: "1 Product Lead, 1 Security Architect, 3 Engineers",
    },
    companyOrContext: {
      id: "Grup Jasa Keuangan Nasional (Anonim — NDA)",
      en: "National Financial Services Group (Anonymized — NDA)",
    },
    tools: ["Next.js", "Node.js", "PostgreSQL", "RBAC"],
    title: {
      id: "Mengurangi Error Rekonsiliasi 73% — Portal Treasury Korporasi (NDA)",
      en: "Cut Reconciliation Errors by 73% — Enterprise Treasury Portal (NDA)",
    },
    summary: {
      id: "Merancang antarmuka persetujuan transfer multi-level dan mesin pencocokan mutasi bank untuk tim keuangan korporasi. Detail arsitektur dilindungi NDA dan tervalidasi di sisi server.",
      en: "Built a multi-tier transfer approval workflow and bank statement reconciliation engine for corporate treasury teams. Architectural details are server-side NDA protected.",
    },
    thumbnail: "/images/projects-v2/treasury-portal.svg",
    thumbnailAlt: {
      id: "Pratinjau teranonimisasi portal treasury korporasi dengan indikator pengurangan error rekonsiliasi 73 persen dan status NDA",
      en: "Anonymized corporate treasury portal preview showing 73 percent reconciliation error reduction and NDA lock badge",
    },
    keyMetrics: [
      {
        label: { id: "Error Rekonsiliasi", en: "Reconciliation Errors" },
        value: "-73%",
        numericValue: 73,
        prefix: "-",
        suffix: "%",
        detail: { id: "Selisih input manual turun drastis lewat aturan pencocokan otomatis", en: "Manual matching discrepancies cut via automated rules" },
      },
      {
        label: { id: "Waktu Tutup Buku Harian", en: "Daily Close Duration" },
        value: "3.5 jam → 48 mnt",
        detail: { id: "Tim finance menyelesaikan verifikasi akhir hari lebih cepat", en: "Finance ops finishes end-of-day verification significantly faster" },
      },
      {
        label: { id: "Audit Trail", en: "Audit Trail Coverage" },
        value: "100%",
        numericValue: 100,
        suffix: "%",
        detail: { id: "Setiap persetujuan tercatat immutable dengan RBAC berlapis", en: "Every approval logged immutably under layered RBAC" },
      },
    ],
    ndaPublicTeaser: {
      scope: {
        id: "Konten lengkap mencakup studi kasus arsitektur RBAC 3-tingkat, perbandingan alur rekonsiliasi sebelum/sesudah yang telah dianonimkan, serta keputusan validasi sisi server.",
        en: "The full case study covers the 3-tier RBAC architecture, anonymized before/after reconciliation workflows, and server-side validation trade-offs.",
      },
      anonymizationNote: {
        id: "Seluruh nama entitas, nomor rekening, dan nominal transaksi telah disamarkan sesuai perjanjian kerahasiaan klien.",
        en: "All entity names, account numbers, and transaction figures are anonymized per client confidentiality agreements.",
      },
      demoHint: {
        id: "Untuk kebutuhan evaluasi HRD / Hiring Manager saat mencoba portofolio ini, gunakan kode akses demo: HRD-2026 (dapat diubah lewat env NDA_ACCESS_CODE).",
        en: "For HRD / Hiring Manager evaluation of this portfolio, use demo access code: HRD-2026 (configurable via NDA_ACCESS_CODE env var).",
      },
    },
  },
  {
    slug: "kasir-pos-offline-first",
    featured: false,
    category: "Web Apps",
    status: "concept",
    year: "2024",
    duration: { id: "4 Minggu (Eksplorasi)", en: "4 Weeks (Exploration)" },
    role: { id: "Solo Full-Stack Engineer", en: "Solo Full-Stack Engineer" },
    team: { id: "Proyek Eksplorasi Mandiri", en: "Independent Exploration" },
    companyOrContext: {
      id: "Proyek Konsep / Eksplorasi Teknis",
      en: "Concept / Technical Exploration Project",
    },
    tools: ["Next.js", "IndexedDB", "TypeScript", "Service Worker"],
    title: {
      id: "Sinkronisasi Offline-First 0 Data Hilang — Eksplorasi POS UMKM",
      en: "Zero-Loss Offline-First Sync — SME Point-of-Sale Exploration",
    },
    summary: {
      id: "Proyek konsep untuk menguji antrean transaksi IndexedDB + idempotency key agar kasir kafe dan ritel kecil tetap beroperasi lancar saat internet putus total.",
      en: "Concept project testing IndexedDB transaction queues and idempotency keys so small cafes and retail counters keep ringing sales during full internet outages.",
    },
    thumbnail: "/images/projects-v2/offline-pos.svg",
    thumbnailAlt: {
      id: "Pratinjau antarmuka kasir offline-first proyek konsep dengan status antrean sinkronisasi",
      en: "Offline-first point-of-sale concept interface preview showing local sync queue status",
    },
    keyMetrics: [
      {
        label: { id: "Transaksi Duplikat", en: "Duplicate Transactions" },
        value: "0%",
        numericValue: 0,
        suffix: "%",
        detail: { id: "Diuji dengan 500 simulasi putus-sambung koneksi berulang", en: "Tested across 500 simulated disconnect/reconnect cycles" },
      },
      {
        label: { id: "Respon Input Kasir", en: "Cashier Input Latency" },
        value: "< 16 ms",
        detail: { id: "Seluruh operasi keranjang berjalan lokal sebelum sinkronisasi", en: "All cart mutations commit locally before background sync" },
      },
      {
        label: { id: "Status Proyek", en: "Project Label" },
        value: "Konsep",
        detail: { id: "Eksplorasi arsitektur mandiri (bukan produk komersial)", en: "Self-initiated architecture study (non-commercial)" },
      },
    ],
    liveUrl: "https://offline-pos-concept.bagaspratama.dev",
    repoUrl: "https://github.com/bagaspratama-dev/offline-pos-sync",
    caseStudy: {
      situation: [
        {
          id: "Catatan transparansi: Ini adalah proyek konsep/eksplorasi pribadi yang saya buat setelah melihat beberapa kedai kopi sekitar mengalami antrean panjang setiap kali jaringan Wi-Fi terputus.",
          en: "Transparency note: This is a self-initiated concept project built after watching local coffee shops stall at checkout whenever venue Wi-Fi dropped.",
        },
        {
          id: "Tujuannya adalah membuktikan pola sinkronisasi outbox berbasis IndexedDB dan idempotency key pada web app biasa (PWA) tanpa aplikasi native.",
          en: "The goal was to validate an IndexedDB outbox queue paired with server idempotency keys inside a standard web app without native wrappers.",
        },
      ],
      constraints: [
        {
          id: "Harus bekerja di tablet Android kelas menengah melalui browser Chrome standar tanpa instalasi aplikasi tambahan.",
          en: "Must run smoothly on mid-range Android tablets inside standard Chrome without app store installation.",
        },
      ],
      decisions: [
        {
          title: {
            id: "1. Pola Outbox Lokal + Idempotency Key per Struk",
            en: "1. Local Outbox Pattern + Per-Receipt Idempotency Keys",
          },
          context: {
            id: "Retry otomatis pada jaringan tidak stabil sering menghasilkan transaksi tercatat ganda di server.",
            en: "Automatic retries on flaky networks routinely create duplicate sales on the server.",
          },
          decision: {
            id: "Menghasilkan UUID v7 di perangkat saat tombol bayar ditekan, menyimpannya ke IndexedDB, dan menolak entri ganda dengan unique constraint di server.",
            en: "Generated UUID v7 keys client-side on payment confirmation, queued them in IndexedDB, and enforced uniqueness on the server.",
          },
          tradeoff: {
            id: "Stok inventaris real-time antar-cabang bersifat eventual consistency, yang dijelaskan lewat indikator status sinkronisasi yang transparan di header kasir.",
            en: "Cross-branch inventory becomes eventually consistent, surfaced transparently through a live sync indicator in the cashier header.",
          },
        },
      ],
      resultsNarrative: {
        id: "Pada 500 simulasi pemutusan jaringan menggunakan Playwright network throttling, 100% transaksi tersinkronisasi utuh tanpa duplikasi setelah koneksi pulih.",
        en: "Across 500 Playwright-simulated network drop tests, 100% of queued sales synced cleanly with zero duplicates upon reconnection.",
      },
      benchmarks: [
        {
          metric: { id: "Keberhasilan Sinkronisasi 500 Uji Offline", en: "Sync Integrity Across 500 Offline Runs" },
          before: "78% (tanpa outbox)",
          after: "100%",
          beforeScore: 78,
          afterScore: 100,
          delta: "+22 pp",
          higherIsBetter: true,
        },
        {
          metric: { id: "Latensi Tambah Item ke Struk", en: "Add-to-Receipt Latency" },
          before: "340 ms (online)",
          after: "11 ms (lokal)",
          beforeScore: 85,
          afterScore: 8,
          delta: "-97%",
          higherIsBetter: false,
        },
      ],
      artifacts: [
        {
          id: "pos-sync",
          src: "/images/projects/pos-concept-thumb.svg",
          alt: {
            id: "Antarmuka kasir offline-first dengan antrean IndexedDB dan tombol status sinkronisasi",
            en: "Offline-first POS interface showing IndexedDB outbox queue and sync badge",
          },
          caption: {
            id: "Eksplorasi antarmuka POS yang memprioritaskan tombol sentuh >= 48px dan status antrean sinkronisasi yang jelas.",
            en: "POS UI study prioritizing >= 48px touch targets and explicit sync queue visibility.",
          },
          width: 1200,
          height: 750,
        },
      ],
      takeaways: [
        {
          id: "Memberi label jujur 'Proyek Konsep' dan melampirkan skrip pengujian yang bisa direproduksi jauh lebih bernilai bagi Hiring Manager daripada mengklaim proyek fiktif sebagai klien nyata.",
          en: "Labeling concept work honestly and attaching reproducible test harnesses earns far more trust from hiring managers than disguising mock projects.",
        },
      ],
    },
  },
  {
    slug: "ats-resume-linter",
    featured: false,
    category: "Performance",
    status: "concept",
    year: "2025",
    duration: { id: "3 Minggu (Open-Source)", en: "3 Weeks (Open-Source)" },
    role: { id: "Creator & Maintainer", en: "Creator & Maintainer" },
    team: { id: "Proyek Open-Source Mandiri", en: "Solo Open-Source Project" },
    companyOrContext: {
      id: "Proyek Konsep / Utilitas Open-Source",
      en: "Concept / Open-Source Utility",
    },
    tools: ["TypeScript", "Next.js", "JSON-LD", "PDF-Lib"],
    title: {
      id: "Audit Struktur Semantik CV dalam < 120 ms — Alat Bantu ATS Open-Source",
      en: "Sub-120ms Semantic Resume Audit — Open-Source ATS Helper Tool",
    },
    summary: {
      id: "Utilitas open-source untuk memeriksa apakah halaman portofolio dan PDF CV dapat dibaca bersih oleh parser ATS dan crawler AI tanpa mengorbankan keterbacaan manusia.",
      en: "Open-source checker that verifies whether portfolio web pages and resume PDFs parse cleanly for ATS and AI screeners without sacrificing human readability.",
    },
    thumbnail: "/images/projects-v2/ats-linter.svg",
    thumbnailAlt: {
      id: "Pratinjau alat pemeriksa struktur semantik HTML dan teks PDF ramah ATS",
      en: "Preview of ATS semantic HTML and selectable PDF text inspection tool",
    },
    keyMetrics: [
      {
        label: { id: "Waktu Analisis", en: "Audit Latency" },
        value: "< 120 ms",
        detail: { id: "Berjalan langsung di browser tanpa mengunggah data pribadi CV", en: "Runs locally in the browser without uploading personal resume files" },
      },
      {
        label: { id: "Pemeriksaan Aturan", en: "Checks Covered" },
        value: "18 aturan",
        detail: { id: "Validasi heading semantik, JSON-LD Person, dan teks PDF terseleksi", en: "Validates semantic headings, Person JSON-LD, and selectable PDF text" },
      },
      {
        label: { id: "Status Proyek", en: "Project Label" },
        value: "Open-Source",
        detail: { id: "Kode sumber terbuka dengan lisensi MIT", en: "Open source under MIT license" },
      },
    ],
    repoUrl: "https://github.com/bagaspratama-dev/ats-portfolio-linter",
    caseStudy: {
      situation: [
        {
          id: "Banyak kandidat mengirim portofolio dalam bentuk gambar utuh atau PDF hasil ekspor kanvas yang teksnya tidak bisa diseleksi, sehingga gagal terbaca oleh sistem penyaringan ATS.",
          en: "Many candidates submit portfolios exported as flat images or non-selectable PDFs, causing automated ATS parsers to extract empty text.",
        },
      ],
      constraints: [
        {
          id: "Seluruh pemrosesan berkas CV harus terjadi 100% di sisi klien agar data pribadi pelamar tidak pernah meninggalkan perangkat mereka.",
          en: "All resume parsing had to run 100% client-side so applicants' personal data never leaves their device.",
        },
      ],
      decisions: [
        {
          title: {
            id: "1. Analisis lokal 100% di browser dengan Web Worker",
            en: "1. 100% client-side parsing inside a dedicated Web Worker",
          },
          context: {
            id: "Membaca struktur PDF besar di main thread dapat menghambat respons tombol antarmuka.",
            en: "Parsing large PDF byte streams on the main thread can stall UI responsiveness.",
          },
          decision: {
            id: "Memindahkan ekstraksi teks PDF dan validasi JSON-LD ke Web Worker sehingga UI tetap responsif 60 FPS.",
            en: "Offloaded PDF text extraction and JSON-LD validation into a Web Worker to preserve 60 FPS UI responsiveness.",
          },
          tradeoff: {
            id: "Ukuran bundle worker terpisah sekitar 95 KB, namun baru diunduh ketika pengguna menjatuhkan file untuk diaudit.",
            en: "Adds a ~95 KB isolated worker bundle loaded lazily only when a file is dropped.",
          },
        },
      ],
      resultsNarrative: {
        id: "Alat ini mengaudit kelengkapan teks terseleksi PDF, metadata OpenGraph, dan skema JSON-LD dalam rata-rata 94 ms secara lokal.",
        en: "The checker inspects PDF selectable text, OpenGraph metadata, and JSON-LD schemas in a median of 94 ms locally.",
      },
      benchmarks: [
        {
          metric: { id: "Median Waktu Audit (PDF 12 Halaman)", en: "Median Audit Time (12-Page PDF)" },
          before: "620 ms (main thread)",
          after: "94 ms (worker)",
          beforeScore: 84,
          afterScore: 16,
          delta: "-85%",
          higherIsBetter: false,
        },
      ],
      artifacts: [
        {
          id: "ats-checker",
          src: "/images/projects/ats-linter-thumb.svg",
          alt: {
            id: "Tampilan hasil audit keterbacaan ATS dan validasi JSON-LD",
            en: "ATS readability and JSON-LD validation report screen",
          },
          caption: {
            id: "Laporan otomatis keterbacaan teks PDF, urutan heading, dan metadata OpenGraph.",
            en: "Automated report covering selectable PDF text, heading hierarchy, and OpenGraph metadata.",
          },
          width: 1200,
          height: 750,
        },
      ],
      takeaways: [
        {
          id: "Merancang alat yang memprioritaskan privasi lokal dari hari pertama menghilangkan kebutuhan server penyimpanan dan meningkatkan kepercayaan pengguna.",
          en: "Designing local-first privacy from day one eliminated backend storage costs and raised user trust.",
        },
      ],
    },
  },
];

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured).slice(0, 5);
}

export function getArchiveProjects(): Project[] {
  return projects.filter((p) => !p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(currentSlug: string): Project {
  const index = projects.findIndex((p) => p.slug === currentSlug);
  const nextIndex = index === -1 ? 0 : (index + 1) % projects.length;
  return projects[nextIndex];
}
