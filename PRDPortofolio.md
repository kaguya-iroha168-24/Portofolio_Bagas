# Product Requirements Document (PRD) & UI/UX Design Specification
## Website Portofolio Interaktif Modern — `PRDPortofolio.md`

| Metadata Dokumen | Detail |
| :--- | :--- |
| **Nama Produk** | Interactive Personal Portfolio Website (Flagship Web + 3D + Storytelling) |
| **Versi Dokumen** | `v1.1.0` (Diperkaya dengan Audit Komentar Link 1 & 2 — Total 7 Situs Live + 3 Video TikTok) |
| **Tanggal Penyusunan** | 28 November 2026 |
| **Peran Penyusun** | Senior Full-Stack Web Developer & Principal UI/UX Designer |
| **Target Deployment** | Vercel (`*.vercel.app` / Custom Domain) + Supabase Backend |
| **Referensi Utama** | 3 Video TikTok (`@ekawahyumaulidan`, `@_ngedit`, `@mie_ayamm__3`) + 2 Live Website Kreator (`ekawahyu-portofolio.vercel.app`, `alfari.my.id`) + **5 Live Website dari Komentar Link 1** (`bachtiar-porto.vercel.app`, `enjuen.vercel.app`, `taqy.tech`, `dchinyz.netlify.app`, `stirring-haupia-f31e79.netlify.app`) |

---

## 1. Executive Summary & Product Vision

### 1.1 Latar Belakang & Objektif
Dokumen ini merumuskan **Product Requirements Document (PRD)** sekaligus **Spesifikasi Desain UI/UX dan Arsitektur Teknis** untuk membangun sebuah **Website Portofolio Pribadi Kelas Profesional**. Rancangan ini merupakan hasil studi menyeluruh, dekonstruksi visual, dan sintesis arsitektur dari **3 referensi video TikTok beserta 2 situs portofolio live** yang menyertainya:

1. **Referensi 1 (VT1 & Live Vercel)** — Portofolio **Eka Wahyu Maulidan** ([`https://ekawahyu-portofolio.vercel.app`](https://ekawahyu-portofolio.vercel.app)) via `@ekawahyumaulidan`
2. **Referensi 2 (VT2 — Framer)** — Portofolio **Denis Surya** (`@_ngedit` — *Graphic Designer | Motion Graphic | Editor Video*)
3. **Referensi 3 (VT3 & Live Web)** — Portofolio **Muhammad Al-Fari Yusuf** ([`https://alfari.my.id`](https://alfari.my.id)) via `@mie_ayamm__3`

Alih-alih menggabungkan ketiganya secara mentah tanpa arah, PRD ini menyatukan **DNA visual yang sama di antara ketiganya** — yaitu **Deep Obsidian/Midnight Canvas (`#030712` / `#050510`) + Electric/Cobalt Blue Accent (`#2563EB` / `#2C67ED`) + Crisp High-Contrast Typography** — ke dalam satu sistem desain yang kohesif, modular, cepat, dan mudah dikustomisasi.

### 1.2 Target Pengguna (User Personas)
1. **Tech Recruiter / Hiring Manager**: Membutuhkan pemindaian cepat (*< 30 detik*) terhadap profil, pendidikan, pengalaman kerja, tech stack, CV, dan 3–6 proyek terbaik beserta dampaknya.
2. **Klien Freelance / Agency**: Membutuhkan bukti kualitas visual (*case study*, hasil desain/aplikasi, statistik pengalaman, *FAQ* proses kerja) serta jalur kontak yang minim hambatan.
3. **Komunitas Developer / Designer & Pengunjung Umum**: Mencari inspirasi interaksi (*3D lanyard*, *3D folders*, *liquid glass*, *parallax*), mengeksplorasi detail teknis proyek, dan meninggalkan apresiasi di buku tamu (*guestbook*).

### 1.3 Nilai Utama & Pembeda (Unique Value Proposition)
- **Immersive First Impression**: Kombinasi *preloader* halus, *3D Physics Lanyard ID Card* interaktif (dengan QR Code di sisi belakang), *Parallax Scene* opsional, dan *Liquid-Glass Refractive Navbar*.
- **Narrative Scroll Storytelling**: Transisi dramatis dari *Dark Topographic / Cosmic Mode* menuju *Light Topographic Editorial Mode* melalui *Typographic Portal Zoom*, disertai *3D Glass Folders* dan *3D Floating Photo Cluster*.
- **Conversion-Oriented Showcase**: Kartu disiplin layanan *scroll-in-view*, halaman detail proyek mendalam (`/project/:slug`), halaman showcase kategori/brand (`/portfolio/:category`), *KPI Impact Counter*, dan *FAQ Accordion*.
- **Living Portfolio (Dinamis & Sosial)**: Terhubung penuh ke **Supabase** (CMS data proyek/sertifikat/pengalaman + buku tamu komentar *real-time* dengan unggah foto profil) dan **Spotify Playlist Embed** untuk sentuhan personal.

---

## 2. Studi Mendalam & Matriks Sintesis 3 Referensi

### 2.1 Ringkasan Sumber Terverifikasi

| Sumber | Link TikTok | Kreator | Live Site / Platform | Stack & Library Utama | Ciri Khas Desain Utama |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Ref 1 (VT1)** | `vt.tiktok.com/ZSsDS6Tdq` | `@ekawahyumaulidan` | `https://ekawahyu-portofolio.vercel.app` | React, Vite, Tailwind CSS, Framer Motion, AOS, SweetAlert2, Supabase, 21st.dev-style UI | 4-Layer Forest Parallax Hero, Cute Mascot Adaptive Pill Navbar, Topographic Contours (Dark & Light), Numbered Stepper Timeline, 3D Glass Folders, Giant `PORTOFOLIO` Portal Zoom, Horizontal Sticky Gallery, 3D Photo Cluster, Lightbox Modal, Guestbook |
| **Ref 2 (VT2)** | `vt.tiktok.com/ZSsDSUtCx` | `@_ngedit` (Denis Surya) | Framer *(tautan live privat via DM)* | Framer (`layer in view` scroll animation) | Obsidian Dark + Radial Cobalt Glow & Semicircular Arches, Brand-Matched Skill Progress Bars + Tool Icon Row, KPI Stats (`4+`, `750+`, `3+`, `5+`), 2-Kolom Bento Experience Cards dengan dot durasi & `✦` bullets, Stacked Discipline Feature Cards, Brand-Colored Campaign Showcase Sub-Pages + iPhone Mockups, FAQ Accordion |
| **Ref 3 (VT3)** | `vt.tiktok.com/ZSsDShNXG` | `@mie_ayamm__3` (Al-Fari Yusuf) | `https://alfari.my.id` | React, Vite (Rolldown), Custom CSS, Three.js / WebGL, GSAP, React Bits (`GlassSurface`, `Lanyard`), Lucide Icons, Supabase, Spotify Embed, Vercel Insights | Numeric Preloader (`0–100%`), Starfield + Shooting Stars Canvas, Refractive Liquid-Glass Navbar + Audio Mute Toggle, Interactive Double-Sided 3D Swinging Lanyard (Front Bio / Back QR), Typewriter Role Hero, Cursor Spotlight Hover-Reveal Portrait (Spider-Man suit overlay), Spotify Coding Playlist Embed, 4-Tab Hub (+ Tech Stack Tile Grid), Multi-Column Terminal Footer + Back-to-Top |

### 2.1B Audit Komentar Link 1 & Link 2 — 5 Portofolio Live Tambahan (Komunitas)

Hasil penelusuran mendalam seluruh komentar & *expanded replies* pada **Link 1 (`70+` komentar)** dan **Link 2 (`57` komentar penuh + 100% balasan)**:
- **Link 2 (`@_ngedit` / Denis Surya)**: **Tidak ada** tautan portofolio Vercel/Framer publik di komentar maupun balasan (kreator hanya membagikan link lewat DM; hanya terdapat 2 komentar promosi eksternal ke `lynk.id/accastore`).
- **Link 1 (`@ekawahyumaulidan`)**: Ditemukan **5 tautan portofolio live tambahan** dari komentar (termasuk **2 portofolio Vercel baru**):

| # | URL Live & Posisi Komentar | Pemilik & Bidang | Stack Utama | Pola UI/UX Unik yang Dipelajari |
| :--- | :--- | :--- | :--- | :--- |
| **Kom #6** | [`bachtiar-porto.vercel.app`](https://bachtiar-porto.vercel.app) *(Vercel)* | Bachtiar Aryansyah Putra (*Creative Director / Videographer*) | React + Vite (`HashRouter`), Tailwind, `StPageFlip`, YouTube BG | **Audience Intent Onboarding Gate** (*"What brings you here today?"* memilih konteks audiens), Hero monogram editorial + stroke outline + floating bottom dock CTA, **Interactive Flip Portrait (`CLICK TO FLIP`)**, **First-Visit Coachmark Overlay** dengan panah kurva menuju filter kategori, **StPageFlip** album foto realistis, Testimonials/Client Stories, & BTS Shorts feed. |
| **Kom #8** | [`dchinyz.netlify.app`](https://dchinyz.netlify.app) *(Netlify)* | Bùi Đức Chiến (*Marketing / 3D Web*) | React + Vite, Three.js Lanyard, **Firebase Auth (Google) & Firestore** | **Artistic Reaching-Hands Preloader** (2 tangan mendekat mengikuti `0–100%` + tombol *Skip*), 3D Lanyard + Spider-Man hover-reveal, serta **Authenticated Google Sign-In Guestbook** berbasis Firestore (mengurangi spam anonim). |
| **Kom #12** | [`stirring-haupia-f31e79.netlify.app`](https://stirring-haupia-f31e79.netlify.app/) *(Netlify)* | BAIM DESIGN (*Visual & Graphic Designer*) | HTML + Tailwind v3, Supabase Storage, Space Grotesk | Pola **Freelance Service Storefront**: Hero dengan dual CTA (`Lihat Portofolio` + `Konsultasi via WhatsApp`), chip kategori layanan (`Poster Event`, `ID Card`, `Logo`), **3-Tier Paket Harga (`Basic / Standard / Premium`)** dengan kartu tengah menyala, serta tombol pesan langsung multi-kanal (*WhatsApp, Instagram, Discord*). |
| **Kom #29** | [`enjuen.vercel.app`](https://enjuen.vercel.app) *(Vercel)* | Juan Javier S. Zaluchu (*AI / ML Engineer*) | Next.js/React, Tailwind, Three.js (5 canvas), Space Grotesk + Inter | **Interactive "Wipe the Glass" Frost Preloader** (+ tombol `Skip`), **Interactive "Shake Me" Snow Globe Avatar** + aurora + tombol toggle Light Glacial / Dark Arctic (`#02122F`), **Scroll-Driven Flight-Path Map (`Educational Journey`)** dengan pesawat kertas & odometer jarak (`558 km flown` + `Skip the flight`), serta **Metric-First Experience Cards** (3 kotak angka KPI langsung di dalam kartu kerja + tombol **`Full log`** dengan angka pencapaian ter-highlight). |
| **Kom #51** | [`taqy.tech`](https://taqy.tech) *(Custom Domain)* | Muhammad Akmal Faris Taqiyuddin (*Creative Developer*) | **Nuxt.js (Vue 3)**, 3D Spiral Engine, Web Audio API | **Astronaut Bot Intro Gate** (`enter with sound` / `enter without sound` + klik avatar mengubah ekspresi & sapaan + latar berubah sesuai waktu lokal), **Dual `spiral` (3D helical warped cards) \| `list` Mode Switcher**, **Edge-Pinned Repeating `open menu` Ticker Strip** membuka *warm-stone slide-over drawer*, tombol **`open fullscreen ↗`** + galeri `01 / 08` + navigasi `PREVIOUS / NEXT WORK`, dan one-click **`copy email`**. |

### 2.2 Matriks Keputusan Sintesis (Apa yang Diambil & Disempurnakan)

| Area | Diadopsi dari Ref 1 | Diadopsi dari Ref 2 | Diadopsi dari Ref 3 | Penyempurnaan UI/UX Profesional |
| :--- | :--- | :--- | :--- | :--- |
| **Preloader & Audio** | — | — | Numeric progress bar (`0%–100%`) + tombol audio navbar | Audio **default OFF** (mematuhi kebijakan browser & UX non-intrusif); *preloader* maks. `1.2s` dan hanya tampil 1x per sesi (`sessionStorage`). |
| **Navbar** | Adaptive Dark→Light morph + Cute Mascot aktif (opsional) | Tombol CTA `Contact` kontras tinggi | Refractive Liquid-Glass Pill (`GlassSurface`) + Audio Toggle + Mobile Drawer | Menjamin `z-index: 50` konsisten di atas seluruh iframe/canvas + fallback CSS `backdrop-filter` bagi browser tanpa dukungan SVG displacement. |
| **Hero Section** | 4-Layer Parallax Forest + Giant `PORTOFOLIO` background text (Mode B) | Cobalt radial glow + multi-role pipe bar + editorial display typography | Cosmic starfield + shooting stars + split-color H1 + typewriter + **3D Swinging Lanyard** (Mode A) | Menyediakan **Mode A (Cosmic 3D Lanyard — Default)** dan **Mode B (Atmospheric Parallax — Configurable)** lewat 1 flag konfigurasi. |
| **About Me** | Dark topographic contour + `View CV` / `View Projects` CTA + 3D tilt portrait | Rim-light biru pada potret + narasi perjalanan karier | **Spotlight Hover-Reveal Portrait** (lapisan tersembunyi mengikuti kursor) | Memperbaiki spasi tipografi agar deskripsi tidak menabrak *baseline* nama di layar tablet/menengah; menyediakan fallback *tap-to-reveal* di mobile. |
| **Experience, Edu & Stats** | Numbered Vertical Stepper Timeline (`1, 2, 3`) + logo instansi + badge | Glowing cobalt arch + 4 KPI counters + 2-kolom Bento cards (`• 2 Tahun`, `✦` bullets) + Color-coded Skill Bars | 3 KPI summary cards + 4-kolom Tech Stack dark icon grid | Menggabungkan KPI Arch + Stepper Education + Bento/Expandable Experience + Dual Skills (Progress Bars + Tech Stack Grid) tanpa repetisi konten. |
| **Interactive Showcase & Transition** | 3D Glass Folders (`.gf-root`) + Giant `PORTOFOLIO` Portal Zoom (Dark→Light) + Horizontal Sticky Rail + 3D Photo Cluster | Stacked Discipline Feature Cards (`View Project`) + Sub-halaman Kategori dengan Brand Banners & iPhone Mockups | Spotify Playlist Widget + 4-Tab Cosmic Hub (`Projects`, `Certificates`, `Achievements`, `Tech Stack`) | Isolasi `stacking context` pada Spotify embed agar tidak pernah menabrak navbar; dukungan mode `Pure Dark` atau `Dark-to-Light Portal` via config. |
| **Detail & Lightbox** | `/project/:slug` dark cobalt detail + collapsible description + Certificate/Award Lightbox Modal | Filter pills (`Social Media`, `Marketing`, `Logo`, `Carousel`) pada halaman kategori | `/project/:slug` dengan dashboard mockup besar & tech icon chips | Penambahan tombol **Live Demo**, **Source Code (GitHub)**, *focus trap* keyboard (`Esc`), dan navigasi Next/Prev Project. |
| **FAQ, Contact & Guestbook** | Split Contact Form (`Hubungi Saya`) + `Find Me` + Live Supabase Guestbook + avatar upload `≤5MB` + SweetAlert2 | **FAQ Accordion** dengan cobalt ring graphic | Full-width `FIND ME` social cards + komentar relatif (`2 jam lalu`) + pagination + 3-kolom Terminal Footer + `Kembali ke Atas ↑` | Menambah validasi MIME/ukuran gambar, kompresi *client-side*, sanitasi XSS, honeypot anti-spam, serta RLS Supabase yang ketat. |

### 2.3 Audit Temuan Bug / Pitfall di Situs Live Referensi (Wajib Dihindari)
Hasil inspeksi langsung terhadap `ekawahyu-portofolio.vercel.app` dan `alfari.my.id` menemukan isu nyata yang **harus dicegah sejak tahap arsitektur**:
1. **Z-Index Collision pada Spotify Iframe (`alfari.my.id`)**: Saat halaman digulir, kotak `<iframe>` Spotify sempat menutupi bagian tengah *floating liquid-glass navbar*. **Solusi**: Tetapkan hierarki z-index ketat (`--z-canvas: 0`, `--z-content: 10`, `--z-sticky: 20`, `--z-navbar: 50`, `--z-modal: 70`, `--z-toast: 90`) dan bungkus iframe dalam container `isolation: isolate; position: relative; z-index: 1`.
2. **Typography Overlap di Viewport Menengah (`ekawahyu-portofolio.vercel.app`)**: Pada bagian *About Me*, teks paragraf sempat bertumpuk dengan bagian bawah heading nama saat layout mengecil. **Solusi**: Gunakan `flex/grid` berjarak eksplisit (`gap-4` / `gap-6`) dan `clamp()` responsif — dilarang memakai *negative margin* atau *absolute positioning* untuk teks mengalir.
3. **Bundle & GPU Overhead (3D + Parallax + Shooting Stars)**: Menjalankan 8 `<canvas>` secara bersamaan berisiko menurunkan FPS pada perangkat mobile/laptop non-GPU. **Solusi**: Gunakan **maksimal 2 canvas terpisah** (1 background starfield 2D ringan berbasis `requestAnimationFrame` dengan *pause on offscreen* + 1 WebGL canvas khusus *3D Lanyard* yang di-*lazy-load* dan dihentikan render loop-nya saat keluar dari *viewport* via `IntersectionObserver`).
4. **Aksesibilitas Motion (`prefers-reduced-motion`)**: Animasi zoom portal, horizontal scroll, dan 3D tilt dapat memicu *motion sickness*. **Solusi**: Wajib mematikan parallax, tilt 3D, dan scroll-jacking saat `@media (prefers-reduced-motion: reduce)` aktif, beralih ke transisi *fade* halus.
5. **Lanyard Overlap terhadap Social Icons (`dchinyz.netlify.app`)**: Pada situs tersebut, tali 3D Lanyard digantung tepat di tengah bawah tombol CTA sehingga menimpa ikon `FIND ME`. **Solusi**: Selalu tempatkan *3D Lanyard* pada kolom terpisah (kanan di desktop, atau kontainer khusus berjarak aman di mobile) dengan `pointer-events` terisolasi agar tidak pernah menutup teks/tombol.
6. **Preloader Tanpa Escape Hatch & Pricing API Error (`stirring-haupia-f31e79.netlify.app` & `enjuen.vercel.app`)**: Preloader interaktif tanpa tombol `Skip` bisa menghambat recruiter yang terburu-buru, dan *endpoint* tabel pricing yang tidak punya fallback/RLS akan gagal `401`. **Solusi**: Setiap *preloader/gate* wajib menyediakan tombol **`Skip ↗`** yang langsung tampil sejak awal (pola `enjuen.vercel.app`, `dchinyz.netlify.app`, `taqy.tech`), dan seluruh data Supabase wajib memiliki *static fallback* serta kebijakan RLS *public-read* yang terverifikasi.

---

## 3. Information Architecture (IA), Sitemap & User Flow

### 3.1 Struktur Halaman & Routing
Aplikasi dibangun sebagai **Single Page Application (SPA)** dengan *client-side routing* (atau SSR/SSG bila memakai Next.js, lihat Bab 6) yang mendukung *deep linking* dan *anchor smooth scrolling*.

| Route | Nama Halaman | Fungsi Utama | Sumber Inspirasi |
| :--- | :--- | :--- | :--- |
| `/` | **Landing / Main Portfolio** | Perjalanan narasi 8 babak (Preloader → Hero → About → Stats/Timeline/Skills → 3D Folders & Music → Portal Transition → Portfolio Showcase → FAQ → Contact/Guestbook/Footer) | Ref 1 + Ref 2 + Ref 3 |
| `/project/:slug` | **Project Case Study Detail** | Tampilan mendalam proyek individual: hero preview, deskripsi lengkap (*expandable*), peran, tantangan & solusi, *tech stack chips*, tautan Live Demo & Repo, serta navigasi proyek berikutnya | Ref 1 + Ref 3 |
| `/portfolio/:category` | **Category & Brand Campaign Showcase** | Halaman khusus per disiplin (mis. `/portfolio/web-dev`, `/portfolio/ui-ux`, `/portfolio/graphic-design`, `/portfolio/motion`) berisi sub-filter pills dan *Brand-Colored Showcase Banners* + *Device Mockups* | Ref 2 |
| `/cv` *(atau Modal/PDF Viewer)* | **Interactive CV Preview & Download** | Menampilkan pratinjau CV rapi dengan tombol unduh PDF langsung | Ref 1 |
| `*` | **404 Not Found** | Halaman fallback bertema kosmik dengan tombol kembali ke `/` | Best Practice |

### 3.2 Diagram Alur Navigasi & Interaksi Pengguna

```mermaid
flowchart TD
    Entry["Pengunjung Membuka URL"] --> Preloader["Preloader 0% - 100% (1x / Sesi)"]
    Preloader --> Hero["Act 1: Hero Section (3D Lanyard / Parallax + Navbar)"]
    Hero -->|"Klik CTA Lihat Projek"| Portfolio["Act 5: Portfolio Hub"]
    Hero -->|"Klik CTA Hubungi Saya / Nav Contact"| Contact["Act 7: Contact & Live Guestbook"]
    Hero -->|"Scroll ke Bawah"| About["Act 2: About Me (Spotlight Portrait + Bio + CV)"]
    About -->|"Klik View CV"| CVModal["Modal / PDF Viewer CV"]
    About --> Credentials["Act 3: KPI Arch + Timeline Edu/Exp + Skills Bars"]
    Credentials --> Interactive["Act 4: 3D Glass Folders + Spotify Widget"]
    Interactive -->|"Klik Item di Folder"| Lightbox["Lightbox / Quick Preview Modal"]
    Interactive --> Portal["Portal Zoom Transition (Dark -> Light Topographic)"]
    Portal --> Gallery["Horizontal Sticky Showcase + 3D Photo Cluster"]
    Gallery --> Disciplines["Stacked Discipline Cards (Web / UI-UX / Motion)"]
    Disciplines -->|"Klik View Project"| CatPage["Route: /portfolio/:category (Brand Banners & Filters)"]
    Disciplines --> Portfolio
    Portfolio -->|"Tab Projects -> Klik Details"| ProjDetail["Route: /project/:slug (Case Study Detail)"]
    Portfolio -->|"Tab Certificates / Awards -> Klik Card"| Lightbox
    Portfolio -->|"Tab Tech Stack"| TechGrid["4-Kolom Interactive Tech Grid"]
    Portfolio --> FAQ["Act 6: FAQ Accordion"]
    FAQ --> Contact
    Contact -->|"Submit Form Kontak"| EmailAPI["Supabase / Email Notification + Toast"]
    Contact -->|"Submit Komentar + Avatar"| SupabaseDB["Supabase DB & Storage (Realtime Feed)"]
    Contact --> Footer["Footer 3-Kolom + Back to Top"]
```

---

## 4. Design System & Visual Token Specification

Mengikuti arsitektur **3-Layer Design Tokens** (*Primitive → Semantic → Component*) untuk menjaga konsistensi lintas *Dark Mode* dan *Light Mode*.

### 4.1 Color Palette Tokens

#### A. Primitive & Brand Tokens
| Token | Hex / Value | Kegunaan |
| :--- | :--- | :--- |
| `--color-obsidian-950` | `#030712` | Latar belakang utama *Dark Topographic Mode* (Ref 1) |
| `--color-cosmic-950` | `#050510` | Latar belakang utama *Cosmic Space & Hero Canvas* (Ref 2 & 3) |
| `--color-slate-900` | `#0B1120` | Permukaan kartu gelap sekunder (*surface card*) |
| `--color-zinc-900` | `#18181B` | Permukaan elemen terangkat / chip gelap |
| `--color-alabaster-50` | `#FAFAFA` | Latar belakang utama *Light Topographic Mode* pasca-portal (Ref 1) |
| `--color-white` | `#FFFFFF` | Kartu proyek terang, teks primer di mode gelap |
| `--color-cobalt-500` | `#2C67ED` | Warna aksen utama (CTA aktif, active tab pill, link highlight) |
| `--color-cobalt-600` | `#1D4ED8` | Hover state tombol primer & *radial ambient glow* |
| `--color-sky-400` | `#60A5FA` | Stop akhir gradien headline (`Welcome to`, `Hi, I'm`) |
| `--color-emerald-400` | `#34D399` | Dot status aktif (`• Available`, `• 2 Tahun` pada kartu pengalaman Ref 2) |
| `--color-amber-400` | `#F59E0B` | Aksen highlight brand showcase / iridescent sheen |
| `--color-rose-500` | `#F43F5E` | Error validation & hover accent sekunder |

#### B. Semantic Surface & Text Tokens
| Semantic Token | Dark Zone (`#030712` / `#050510`) | Light Zone (`#FAFAFA`) | Rasio Kontras Minimum |
| :--- | :--- | :--- | :--- |
| `--bg-canvas` | `#050510` (Hero/Cosmic), `#030712` (About/Timeline) | `#FAFAFA` (Portfolio/Contact Light) | — |
| `--bg-surface` | `rgba(15, 23, 42, 0.65)` | `#FFFFFF` | — |
| `--bg-surface-elevated` | `rgba(24, 24, 27, 0.85)` | `#F4F4F5` | — |
| `--border-subtle` | `rgba(255, 255, 255, 0.10)` | `#E4E4E7` (`zinc-200`) | — |
| `--border-accent` | `rgba(44, 103, 237, 0.45)` | `rgba(44, 103, 237, 0.35)` | — |
| `--text-primary` | `#F8FAFC` | `#09090B` (`zinc-950`) | ≥ 14:1 (AAA) |
| `--text-secondary` | `#94A3B8` (`slate-400`) | `#52525B` (`zinc-600`) | ≥ 6.5:1 (AA+) |
| `--text-muted` | `#64748B` (`slate-500`) | `#71717A` (`zinc-500`) | ≥ 4.5:1 (AA) |

#### C. Skill Proficiency Brand Gradients (Adopsi Ref 2)
Setiap *skill progress bar* menggunakan warna gradien yang selaras dengan identitas *tool*:
- **React / TypeScript / Tailwind**: `linear-gradient(90deg, #38BDF8, #2563EB)`
- **Figma / UI-UX**: `linear-gradient(90deg, #F43F5E, #A855F7)`
- **Illustrator / Motion**: `linear-gradient(90deg, #F59E0B, #EA580C)`
- **Photoshop / Canva**: `linear-gradient(90deg, #06B6D4, #3B82F6)`
- **After Effects / Premiere**: `linear-gradient(90deg, #6366F1, #9333EA)`
- **Backend / Node / Supabase**: `linear-gradient(90deg, #10B981, #059669)`

### 4.2 Typography System & Font Pairings
| Peran | Font Family | Weight | Ukuran Responsif (`clamp`) | Line Height | Tracking |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Portal / Mega Display** | `Plus Jakarta Sans` / `Space Grotesk` | `900 (Black)` | `clamp(3.5rem, 13vw, 11rem)` | `0.95` | `-0.04em` |
| **Hero H1** | `Space Grotesk` / `Plus Jakarta Sans` | `800 (ExtraBold)` | `clamp(2.5rem, 5.5vw, 4.75rem)` | `1.05` | `-0.03em` |
| **Editorial Serif Accent** *(opsional gaya Ref 2)* | `Instrument Serif` (Italic) | `400` | Inherit display | `1.0` | `0em` |
| **Section Heading (H2)** | `Space Grotesk` | `700 (Bold)` | `clamp(1.875rem, 3.5vw, 3rem)` | `1.15` | `-0.025em` |
| **Card Title (H3)** | `Plus Jakarta Sans` | `700 (Bold)` | `clamp(1.125rem, 1.5vw, 1.375rem)` | `1.3` | `-0.015em` |
| **Body Primary** | `Inter` | `400 / 500` | `clamp(0.9375rem, 1.1vw, 1.0625rem)` | `1.65` | `0em` |
| **Meta / Badge / Code / Counter** | `JetBrains Mono` | `400 / 500 / 700` | `0.75rem – 0.875rem` | `1.4` | `+0.02em` |

### 4.3 Spacing, Grid, Radius & Z-Index Scale
- **Grid Container**: `max-width: 1280px` (`max-w-7xl`), horizontal padding `16px` (mobile), `24px` (tablet), `48px` (desktop).
- **Section Vertical Rhythm**: `py-20` (`80px`) mobile, `py-28` (`112px`) desktop.
- **Border Radius**: Pill (`9999px`) untuk Navbar, Tab aktif, CTA & Badges; `24px` (`rounded-3xl`) untuk Showcase Banners & 3D Folders; `16px` (`rounded-2xl`) untuk Project/Experience/Form Cards; `12px` (`rounded-xl`) untuk Input fields & Tech tiles.
- **Z-Index Hierarchy**:
  - `z-0`: Background Starfield Canvas / SVG Topographic Layer / Radial Orbs
  - `z-10`: Main Page Content & Interactive Sections
  - `z-20`: Sticky Horizontal Rail & 3D Lanyard Interactive Layer
  - `z-50`: Floating Liquid-Glass / Adaptive Pill Navbar + Mobile Drawer
  - `z-70`: Project / Certificate Lightbox Modal & CV Viewer
  - `z-90`: Toast Notifications (`Sonner` / `SweetAlert2`) & Preloader Splash

### 4.4 Surface Patterns & Atmospheric Textures
1. **Continuous Topographic Contour Pattern (Ref 1)**: Pattern SVG vektor *tileable* (`stroke-width: 1px`, opacity `0.06` di dark mode `#FFFFFF` dan `0.08` di light mode `#09090B`) yang menyambung mulus antara zona gelap dan zona terang.
2. **Cosmic Starfield + Shooting Stars Canvas (Ref 3)**: 80–120 partikel bintang statis/berkedip lambat + 1–2 meteor diagonal tiap 3–5 detik (`linear-gradient` ekor putih-biru memudar) + 2–3 *radial nebula orbs* buram (`#1D4ED8` / `#0EA5E9` opacity `12%–18%`).
3. **Cobalt Semicircular Glow Arch (Ref 2)**: Elemen dekoratif berbentuk setengah lingkaran / cincin bercahaya cobalt (`box-shadow: 0 0 120px rgba(37,99,235,0.45)`) di belakang KPI Stats dan FAQ section.

### 4.5 Motion & Micro-Interaction Specification
| Interaksi | Mekanisme / Library | Parameter Spesifik | Fallback `prefers-reduced-motion` |
| :--- | :--- | :--- | :--- |
| **Scroll Smoothness** | Lenis Smooth Scroll *(opsional)* + CSS `scroll-behavior` | `lerp: 0.1`, *wheel multiplier* `1.0` | Native instant scroll |
| **Scroll Reveal (`In View`)** | Framer Motion (`whileInView`) / GSAP ScrollTrigger | `y: 28 -> 0`, `opacity: 0 -> 1`, `duration: 0.55s`, `ease: [0.22, 1, 0.36, 1]`, `once: true` | `opacity: 0 -> 1` saja (`0.2s`) |
| **Navbar Active Pill & Mascot** | Framer Motion `layoutId="activeNavPill"` | Spring `stiffness: 380, damping: 30`; maskot kecil melompat/meluncur mulus ke tab aktif | Instant active background swap |
| **Liquid-Glass Refraction** | React Bits `GlassSurface` (SVG `<feDisplacementMap>` + RGB channel offset) | `borderRadius: 999`, `distortionScale: -140`, `blur: 12px`, `saturation: 1.4` | Standard frosted glass (`backdrop-filter: blur(16px)`) |
| **3D Swinging Lanyard** | Three.js + `@react-three/fiber` + `@react-three/rapier` | 4-segmen *rope joint*, gravitasi `[0, -40, 0]`, *angular damping* `4`, drag pointer menggerakkan *kinematic anchor*, flip 360° memperlihatkan sisi QR Code | Static 3D/2D tilted ID Card dengan tombol klik "Flip to QR" |
| **3D Glass Folder Tilt & Fan** | CSS 3D Transform + Pointer Tracking | `perspective: 1400px`, `rotateX/Y` ±10°, open state `--gf-hinge: -24deg`, `--gf-lift: -96px`, `--gf-spread: 40px` | Hover elevation ringan + klik membuka modal grid langsung |
| **Typographic Portal Zoom** | GSAP `ScrollTrigger` (`scrub: 1`, `pin: true`) | Teks `PORTOFOLIO` membesar dari `scale(1)` → `scale(28)` sambil menukar *background color* `#030712` → `#FAFAFA` | Cross-fade divider transisi Dark→Light standar |
| **Spotlight Portrait Reveal** | CSS `clip-path` / `mask-image: radial-gradient(...)` terikat koordinat kursor | Radius `135px`, *soft feather* `35%`, mengikuti `onPointerMove` secara halus (`lerp`) | Toggle button / tap reveal pada perangkat sentuh |

---

## 5. Spesifikasi Detail Section-by-Section & Komponen UI

### Act 0: Cinematic Preloader & Global Controls
- **Preloader (`Preloader.tsx`)** *(Ref 3)*:
  - Layar penuh `#050510`, menampilkan logo/inisial minimalis di atas progress bar tipis (`width: 220px`, `height: 3px`, fill `#2C67ED` dengan glow), dan angka persentase `JetBrains Mono` (`0%` → `100%`).
  - Memuat aset kritis (font & gambar Hero), otomatis selesai maks. `1200ms` (tidak menahan FCP terlalu lama), lalu *slide-up / fade-out*. Disimpan flag di `sessionStorage` agar tidak mengganggu saat *reload* navigasi internal.
- **Floating Navigation Bar (`Navbar.tsx`)** *(Ref 1 + Ref 2 + Ref 3)*:
  - **Desktop (`≥ 768px`)**: Kapsul mengambang tetap di atas (`fixed top-5 left-1/2 -translate-x-1/2`, `z-50`).
    - Menggunakan efek **Liquid-Glass Refractive (`GlassSurface`)** di atas *Dark Zone*, dan **bermorph otomatis** menjadi kapsul putih solid/frosted (`bg-white/90 text-zinc-900 shadow-lg border-zinc-200`) saat memasuki *Light Zone* (deteksi via `IntersectionObserver`).
    - Item navigasi: `Home`, `About`, `Experience`, `Portfolio`, `FAQ`, `Contact` (atau versi ringkas 4 item `Home`, `About`, `Portfolio`, `Contact` seperti Ref 1 & 3 — dapat dikonfigurasi).
    - **Active Pill Indicator**: Kapsul `#2C67ED` berpindah halus (`layoutId`) mengikuti *scroll spy*. Di atas pill aktif terdapat opsi **Cute Ghost/Mascot SVG** dengan pipi merah muda yang mengintip & mengikuti perpindahan tab (Ref 1, bisa diaktifkan/dimatikan di config).
    - **Right Utility Slot**: Garis pemisah tipis + tombol **Audio Ambient Toggle** (`Volume2` / `VolumeX`, `aria-pressed`, memutar musik lofi/ambient ringan bila diklik user — Ref 3) + opsi tombol cepat `Hire Me / Contact` (Ref 2).
  - **Mobile (`< 768px`)**: Kapsul kaca penuh lebar (`mx-4`) berisi Brand Mark (`Brand.dev`), tombol Audio Toggle, dan tombol Hamburger (`Menu` / `X`) yang membuka *glassmorphism dropdown/sheet drawer*.

### Act 1: Hero Section (`#home`)
Mendukung **2 Mode Konfigurasi** yang keduanya dirancang lengkap:

#### Mode A — Flagship Cosmic + Interactive 3D Lanyard *(Default, Sintesis Ref 2 & Ref 3)*
- **Layout Desktop**: Grid 12-kolom (`min-h-screen`, `items-center`), di atas kanvas *Starfield + Shooting Stars* dengan *radial cobalt glow* di sisi kiri atas.
  - **Kolom Kiri (7 kolom)**:
    - Status badge pill: titik hijau berdenyut + `"Open for Opportunities / Freelance"`.
    - Display Heading (`h1`): Baris 1 `"Welcome to"` (`bg-gradient-to-r from-[#2C67ED] to-[#60A5FA] bg-clip-text text-transparent`) + Baris 2 `"My Portfolio"` (`text-white`).
    - Sub-headline dinamis: **Typewriter Role Cycler** (`"Full-Stack Web Developer"`, `"UI/UX Designer"`, `"3D Creative Coder"`) + pipe role tag (`Web Dev | UI/UX | Motion & 3D`).
    - Paragraf intro singkat (2–3 baris, santai namun profesional, maksimal ~240 karakter).
    - **Dual Pill CTA**:
      1. Primary: `Lihat Projek →` (`bg-[#2C67ED] hover:bg-[#1D4ED8] shadow-[0_0_24px_rgba(44,103,237,0.45)]`).
      2. Secondary: `Hubungi Saya` + ikon `Send` (`bg-white/5 border border-white/15 hover:border-[#2C67ED]/60`).
    - **Find Me Row**: Label `FIND ME` (`text-xs tracking-widest uppercase text-[#60A5FA]`) + tombol ikon persegi ber-radius (`GitHub`, `LinkedIn`, `Instagram`, `TikTok`).
  - **Kolom Kanan (5 kolom)**:
    - **Interactive 3D Swinging Lanyard (`LanyardCanvas.tsx`)**: Tali lanyard menggantung dari batas atas *viewport* dengan klip logam 3D dan kartu ID kaku yang dapat ditarik, diayun, dan diputar oleh kursor/sentuhan.
    - **Tekstur Sisi Depan**: Foto potret, tipografi editorial (`ROLE / DEVELOPER`), nama pemilik, logo kecil, tekstur kertas/grid modern.
    - **Tekstur Sisi Belakang**: **QR Code nyata** (`SCAN HERE — CONNECT WITH ME`) mengarah ke LinkedIn/vCard/linktree pemilik.
    - *Micro-hint* halus di bawah kartu (`"Drag & swing the badge ↻"` yang memudar setelah interaksi pertama).
- **Layout Mobile (`< 768px`)**: Teks Hero tersusun terpusat rapi di atas kanvas bintang; *3D Lanyard* diletakkan di bagian atas/kanan dengan tinggi proporsional (`280px`) atau dapat digeser sentuh tanpa menghalangi *scroll* vertikal (`touch-action: pan-y` di luar area badge).

#### Mode B — Atmospheric Nature Parallax Hero *(Alternatif Lengkap dari Ref 1)*
- **Struktur 4-Layer Parallax SVG/PNG**:
  - Layer 0 (Langit + Bulan/Matahari): kecepatan scroll `0.15x`
  - Layer 1 (Pegunungan / Latar Belakang): kecepatan scroll `0.30x`
  - Layer 2 (Mega Typography `"PORTOFOLIO"` semi-transparan di belakang siluet): kecepatan scroll `0.45x`
  - Layer 3 (Siluet Pemilik menghadap cakrawala / berdiri di bukit): kecepatan scroll `0.60x`
  - Layer 4 (Bingkai Pepohonan & Dedaunan Foreground kiri-kanan-bawah): kecepatan scroll `0.85x`
- Bagian bawah diberi *alpha fade mask* (`linear-gradient(to bottom, black 75%, transparent 100%)`) agar menyatu mulus ke *Dark Topographic About Section* (`#030712`).

### Act 2: About Me & Dual-Layer Interactive Portrait (`#about`)
- **Background**: Dark Topographic Contour (`#030712`) + *radial blue rim-light glow* lembut di belakang potret (Ref 1 + Ref 2).
- **Layout Desktop**: 2 kolom seimbang (`lg:grid-cols-12`, `gap-12`, `items-center`):
  - **Sisi Narasi (6–7 kolom)**:
    - Eyebrow biru `"Hi, I'm"` + Heading Nama Lengkap (`clamp(2rem, 4vw, 3.25rem)`, putih kontras tinggi).
    - 2 paragraf biografi ringkas (latar belakang pendidikan/pengalaman, fokus *engineering + UI/UX design*, filosofi produk).
    - Baris tombol aksi:
      - `View CV` (ikon `FileText`, membuka Modal PDF Viewer / unduh CV — Ref 1)
      - `Lihat Projek ↗` (outline glass button scroll ke `#portfolio` — Ref 1 & 3)
    - Mini baris ikon media sosial (Instagram, TikTok, LinkedIn, GitHub — Ref 2).
  - **Sisi Visual Potret (5–6 kolom)**:
    - Potret *cutout* (PNG/WebP transparan) di atas *glowing cobalt circular arc* (Ref 2) dengan efek **3D Subtle Pointer Tilt** (Ref 1).
    - **Interactive Spotlight Hover-Reveal Layer (Ref 3)**: Mengarahkan kursor pada potret membuka lingkaran *spotlight mask* (`radial-gradient`) yang memperlihatkan lapisan alternatif di baliknya (misalnya: *blueprint wireframe UI*, *cyber/superhero suit*, atau *sketch illustration*). Di mobile, pengguna dapat mengetuk tombol kecil *"Hold / Tap to Reveal"*.

### Act 3: Impact KPI Arch, Education/Experience Timeline & Skills Matrix (`#experience`)

#### 3A. Impact KPI Strip over Cobalt Semicircular Arch *(Ref 2 + Ref 1/3)*
- Dekorasi lengkungan setengah lingkaran biru cobalt bercahaya di belakang baris metrik.
- 4 kartu/kolom angka animasi (*count-up on view*):
  1. `X+` — *Years Experience*
  2. `Y+` — *Projects Delivered*
  3. `Z+` — *Certificates Earned*
  4. `W+` — *Awards & Achievements*

#### 3B. Education & Experience Dual View *(Ref 1 + Ref 2)*
- **Sub-section 1 — Numbered Vertical Stepper (`Education` & `Timeline Ringkas`, Ref 1)**:
  - Grid 2 kolom di desktop: Kiri `Education`, Kanan `Experience Highlights` (atau *toggle view* antara **Timeline Mode** dan **Detail Bento Mode**).
  - Setiap item memiliki lingkaran nomor (`1` aktif bersinar putih + garis konektor vertikal ke `2`, `3` redup), logo institusi/perusahaan, nama organisasi, *pill* rentang tahun (`2025 – Present`), judul peran, dan tag kategori (`Undergraduate`, `Ambassador`, `Internship`, `Community`).
  - Klik pada item Experience membuka *expandable drawer* atau modal berisi foto dokumentasi & rincian kontribusi.
- **Sub-section 2 — Bento Work Experience Cards (`2-Column Grid`, Ref 2)**:
  - Kartu kaca gelap terangkat (`bg-[#0B1120]/80 border-white/10 rounded-2xl p-6`), berisi:
    - Header baris atas: Role (`Creative UI/UX Designer`) di kiri + Badge durasi dengan dot hijau (`• 2 Tahun` / `• 8 Bulan`) di kanan.
    - Nama Perusahaan besar berwarna Cobalt Blue (`#3B82F6`) + label tipe kontrak (`Full-time`, `Contract`, `Internship`).
    - Daftar 3–4 pencapaian/tanggung jawab menggunakan bullet bintang/sparkle (`✦`).

#### 3C. Skills & Software Proficiency Bar *(Ref 2)*
- Baris atas: **Interactive Tool Logo Strip / Marquee** (ikon resmi berwarna: Figma, React, Next.js, TypeScript, Tailwind, Three.js, Photoshop, Illustrator, After Effects, dll.) dengan *pause on hover*.
- Baris bawah: **Color-Coded Gradient Progress Bars** per kategori/tool (label nama tool + indikator persentase/level teranimasi saat masuk viewport).

### Act 4: Interactive 3D Glass Folders, Music Section & Dark-to-Light Portal

#### 4A. Interactive 3D Glassmorphism Folders (`ThreeDFolders.tsx`, Ref 1)
- 3 folder 3D interaktif berjajar (3 kolom desktop, 1–2 kolom mobile): **`Projects`**, **`Certificates`**, **`Awards`**.
- **Anatomi Visual**:
  - *Backplate* folder berbentuk tab macOS berwarna gelap *matte-gradient*.
  - 3–4 kartu pratinjau dokumen/proyek mini terselip di dalam saku folder.
  - *Front pocket* kaca buram semi-transparan (`backdrop-filter: blur(12px)`, border tipis bercahaya) menampilkan **angka jumlah bold** + **label kategori** di kiri bawah, serta tombol pil `•••` di kanan bawah.
- **Interaksi**:
  - *Hover*: Folder miring 3D mengikuti posisi kursor (`perspective(1400px)`), saku depan sedikit membuka (`--gf-hinge: -24deg`), dan kartu-kartu di dalamnya **mengembang seperti kipas** ke atas (`--gf-lift: -96px`, `--gf-spread: 40px`).
  - *Click*: Klik folder melompat halus ke tab terkait pada *Portfolio Hub* atau membuka *Quick Preview Modal* kartu yang diklik.

#### 4B. Personal Music / Playlist Section (`MusicWidget.tsx`, Ref 3)
- Heading emosional: `"A little music. A lot of ideas."` + sub-link `"Daily Rotation di Spotify ↗"`.
- Kartu container gelap elegan berbingkai *cobalt border subtle* dengan `isolation: isolate; z-index: 1` (menghindari tumpang tindih dengan Navbar).
- Memuat **Spotify Playlist Embed (`<iframe>`)** secara *lazy* (`loading="lazy"`) dengan *skeleton loader* sebelum iframe siap dan fallback kartu playlist statis jika Spotify diblokir di jaringan pengguna.

#### 4C. Scroll-Driven Typographic Portal Transition (`PortalTransition.tsx`, Ref 1)
- Bagian *sticky* (`height: 180vh–220vh`) di perbatasan zona gelap dan zona terang:
  - Menampilkan teks raksasa **`PORTOFOLIO`** dengan huruf-huruf yang dapat disorot kursor (`#2C67ED`).
  - Saat pengguna menggulir ke bawah, huruf tengah / blok portal membesar (*zoom & subtle tilt*) memenuhi layar, **mengubah kanvas dari Dark Topographic (`#030712`) menjadi Light Topographic (`#FAFAFA`)** secara sinematik.
  - Secara otomatis memicu *Navbar Morph* menjadi kapsul putih bersih.
  - *(Konfigurasi opsional: `enableLightPortal: boolean` — jika `false`, situs tetap berada dalam tema Dark Cosmic konsisten dari atas ke bawah seperti Ref 2 & 3).*

### Act 5: Multi-Layer Portfolio Showcase Ecosystem (`#portfolio`)

#### 5A. Sticky Horizontal Featured Gallery & 3D Floating Photo Cluster *(Ref 1)*
- **Horizontal Scroll Track**: Wrapper tinggi (`~220vh`) yang menggerakkan deretan 4–6 kartu karya unggulan secara horizontal (`translateX`) seiring guliran vertikal (*fallback* di mobile: *native horizontal snap scroll* `overflow-x-auto snap-x`).
- **3D Z-Depth Floating Photo Cluster**: Kolase 6 foto dokumentasi kegiatan/tim/penghargaan yang melayang pada kedalaman sumbu-Z berbeda (`perspective: 1200px`, `translate3d(x, y, -z)`, `rotateZ`) dan masuk ke fokus saat digulir.

#### 5B. Stacked Discipline Feature Cards *(Ref 2)*
- 3 kartu besar berurutan dengan animasi *layer-in-view* (menampilkan spesialisasi utama pemilik, mis. **`WEB DEVELOPMENT`**, **`UI/UX DESIGN`**, **`MOTION & 3D INTERACTIVE`** — atau sesuai profil pemilik seperti *Graphic Designer / Motion Graphic / Video Editor*):
  - **Sisi Kiri**: Judul kategori uppercase tebal, paragraf nilai/pengalaman (3–4 baris), dan tombol pill biru **`View Project`** mengarah ke `/portfolio/:category`.
  - **Sisi Kanan**: Panel pratinjau visual berbingkai kontras (mockup layar, 3D angled phones, poster, atau *state* **`COMING SOON`** bila kategori masih disiapkan).

#### 5C. Unified 4-Tab Portfolio Hub *(Ref 1 + Ref 3)*
- Judul terpusat **`Portofolio`** + **Segmented Capsule Tab Bar** (putih elevated di Light Mode / dark glass di Dark Mode) dengan 4 tab berikon Lucide:
  1. `</> Projects`: Grid 2–3 kolom kartu proyek. Setiap kartu memiliki thumbnail `16:10` (klik thumbnail = quick zoom preview), judul bold, ringkasan 2 baris (*line-clamp-2*), tag teknologi singkat, dan tombol pill **`Details →`** menuju `/project/:slug`. Dilengkapi *sub-filter pills* kategori (`All`, `Web App`, `UI/UX`, `Mobile`, `3D`).
  2. `🏅 Certificates`: Grid 2–3 kolom kartu sertifikat berbingkai bersih; klik membuka **High-Res Lightbox Modal** (tombol `X` biru di kanan atas, info penerbit & tanggal, tombol verifikasi kredensial bila ada).
  3. `🏆 Awards / Achievements`: Grid penghargaan & piagam dengan **Lightbox Modal** dan badge peringkat (Gold/Silver/Bronze/Finalist).
  4. `⚙️ Tech Stack`: Grid 4–6 kolom ubin (*tile*) ikon teknologi (`React`, `TypeScript`, `Next.js`, `Tailwind`, `Three.js`, `GSAP`, `Figma`, `Node.js`, `Supabase`, `PostgreSQL`, `Git`, `Vercel`, dll.) dengan efek *hover glow* sesuai warna brand masing-masing.

### Sub-Halaman 1: Project Case Study Detail (`/project/:slug`) *(Ref 1 + Ref 3)*
- Latar belakang `#030712` dengan *ambient radial cobalt glow* lembut di sisi atas.
- Baris navigasi atas: tombol pill **`← Back`** + Breadcrumb (`Projects > Nama Proyek`).
- **Hero Visual Showcase**: Bingkai besar (`rounded-2xl`) menampilkan tangkapan layar/mockup proyek (mendukung galeri multi-gambar/carousel).
- **Detail Konten**:
  - `H1` Nama Proyek + metadata ringkas (Tahun, Role, Klien/Event).
  - Deskripsi proyek lengkap dengan tombol **`Lihat selengkapnya v`** / **`Sembunyikan ^`** bila melebihi 4 baris (Ref 1).
  - Tombol aksi eksternal: **`Live Preview ↗`** dan **`Source Code (GitHub)`** (tampil kondisional bila URL tersedia).
  - **`</> Technologies Used`**: Deretan *pill chips* berikon (Figma, React, Tailwind, Python, Supabase, dll.).
  - **Key Highlights / Fitur Utama**: Daftar poin terstruktur (*Problem → Solution → Impact*).
  - Footer halaman detail: Navigasi cepat `← Previous Project` / `Next Project →`.

### Sub-Halaman 2: Category & Brand Campaign Showcase (`/portfolio/:category`) *(Ref 2)*
- Navigasi tetap konsisten (`← Back` + Breadcrumb `Portfolio > [Category]`).
- **Sub-Filter Pill Bar** di bawah judul (mis. `Social Media`, `Marketing`, `Logo`, `Carousel` atau `SaaS`, `Landing Page`, `E-Commerce`, `Design System`).
- **Full-Width Brand-Colored Campaign Banners**:
  - Setiap proyek klien besar ditampilkan dalam blok container penuh dengan **warna identitas brand klien** (contoh Ref 2: Kuning/Amber untuk *DIGIMO*, Deep Navy untuk *PMD*).
  - Di dalamnya tersusun **layout bento asimetris**: Logo/Nama Brand + deskripsi singkat + grid 4–6 kartu visual hasil karya + **Mockup Smartphone/Laptop** yang menampilkan implementasi nyata di perangkat!

### Act 6: Frequently Asked Questions (`#faq`) *(Ref 2)*
- Latar belakang gelap/terang selaras dengan cincin/arc dekoratif biru cobalt.
- Judul **`Frequently Asked Questions.`**
- Daftar **5–7 Accordion Items** yang dapat dibuka-tutup satu per satu (keyboard accessible `Enter`/`Space`, `aria-expanded`, ikon `+`/`−` atau chevron berputar halus):
  - Contoh pertanyaan: *"Kapan bisa mulai bekerja / kolaborasi?"*, *"Layanan apa saja yang ditawarkan?"*, *"Bagaimana alur kerja pembuatan website/desain?"*, *"Teknologi apa yang biasa digunakan?"*, *"Bagaimana estimasi waktu dan biaya?"*.

### Act 7: Contact, Social Hub (`Find Me`), Live Guestbook & Footer (`#contact`) *(Ref 1 + Ref 3)*
- **Layout Desktop**: Grid 2 kolom seimbang (`lg:grid-cols-12`, `gap-8`):
  - **Kolom Kiri (5–6 kolom)**:
    1. **Kartu Form `Hubungi Saya`**:
       - Subjudul ramah: *"Ada yang mau didiskusikan? Langsung kirim pesan aja ya!"*
       - Input dengan *leading icon*: `Nama Anda` (`User`), `Email Anda` (`Mail`), `Pesan Anda` (`MessageSquare`, textarea).
       - Validasi *client-side* (Zod) + field *honeypot* tersembunyi anti-bot.
       - Tombol penuh **`Kirim Pesan`** (`#2C67ED`, state *loading spinner*, notifikasi toast sukses/gagal via `Sonner` / `SweetAlert2`).
    2. **Kartu `FIND ME` Social Hub**:
       - Daftar kartu baris penuh (*full-width row cards*) untuk **LinkedIn**, **GitHub**, **Instagram**, dan **TikTok** — masing-masing menampilkan ikon warna resmi, nama platform, `@handle`, dan ikon panah diagonal `↗` yang bergeser saat *hover* (Ref 3) + opsional foto profil mini pemilik (Ref 1).
  - **Kolom Kanan (6–7 kolom)**:
    - **Live Guestbook (`Komentar (N)`)**:
      - Form **`Tulis Komentar`**: Input `Nama`, textarea `Pesan`, dan area unggah **Foto Profil Opsional** (*drag & drop / click*, format PNG/JPG/WebP, maks. `5MB`, dengan *preview thumbnail* & kompresi otomatis ke `< 200KB` sebelum unggah ke Supabase Storage).
      - Daftar komentar *scrollable* (`max-h-[520px]`) menampilkan avatar (atau inisial/ikon default), nama pengirim, timestamp relatif bahasa Indonesia (`"2 jam lalu"`, `"4 hari lalu"`), dan isi komentar (disanitasi murni sebagai teks, anti-XSS).
      - Tombol **`Lihat komentar lainnya`** (*cursor/offset pagination*, muat 10 komentar per halaman) + dukungan *real-time insert* dari Supabase.
- **Structured Multi-Column Footer (`Footer.tsx`, Ref 3 + Ref 1)**:
  - Baris atas (3 kolom):
    1. Brand Terminal Mark (`>_ NamaBrand.dev`) + deskripsi 2 baris tentang spesialisasi.
    2. `NAVIGASI` (Beranda, Tentang Saya, Pengalaman, Portofolio, FAQ, Kontak).
    3. `TERHUBUNG` (Ikon sosial GitHub, LinkedIn, Instagram, TikTok).
  - Garis pemisah tipis + Baris bawah: `© 2026 [Nama Pemilik]. All rights reserved.` di kiri + tombol pill **`Kembali ke Atas ↑`** di kanan.

### 5.8 Modul Opsional / Pengayaan dari 5 Portofolio Komunitas (Feature-Flagged di `portfolio.config.ts`)
Agar seluruh inovasi berkelas dari 5 portofolio komunitas yang ditemukan di komentar Link 1 juga dapat diaktifkan secara modular sesuai kebutuhan pemilik:

1. **Metric-First Experience Cards + Expandable `"Full log"`** *(dari `enjuen.vercel.app`)*: Menambahkan 2–3 kotak angka KPI kontras tinggi langsung di bagian atas setiap kartu pengalaman kerja (mis. `99.9% Uptime`, `32K+ Users`, `-40% LCP`) plus tombol **`Open Full Log v`** berisi daftar pencapaian teknis dengan angka ter-highlight. Sangat direkomendasikan aktif secara default bagi *Software / AI Engineer*.
2. **Audience Intent Onboarding Gate & Interactive Coachmark** *(dari `bachtiar-porto.vercel.app`)*: Opsional modal pembuka (*"What brings you here today?"* — mis. `Recruiter / Hiring` vs `Freelance Client`) yang memfilter penekanan konten Hero/Portfolio, lengkap dengan tombol `Skip` + *coachmark* 1x kunjungan untuk fitur interaktif.
3. **Dual View Mode Switcher (`Grid / 3D Spiral / Editorial List`) + One-Click `Copy Email` + `Open Fullscreen`** *(dari `taqy.tech`)*: Menambahkan toggle `Grid | Spiral | List` di bagian *Portfolio Showcase* (mode `Spiral` merender kartu 3D melengkung berputar secara halus), tombol **`Open Fullscreen ↗`** pada preview `/project/:slug`, dan tombol **1-klik `Copy Email`** di bagian Contact dengan feedback toast *"Email disalin!"*.
4. **Freelance Service Pricing Packages (3-Tier Cards) + Direct WhatsApp CTA** *(dari `stirring-haupia-f31e79.netlify.app`)*: Bagian opsional `Paket Layanan / Price List` (3 kolom: `Basic`, `Standard [Popular]`, `Premium`) dengan daftar fitur checklist dan tombol langsung `Konsultasi via WhatsApp` — sangat ideal bila portofolio juga dipakai untuk menerima proyek jasa/freelance.
5. **Interactive Journey Flight-Path Map** *(dari `enjuen.vercel.app`)*: Opsional visualisasi peta rute perjalanan pendidikan/karier antar kota (SVG map + pesawat kertas + odometer km + tombol `Skip the flight`) sebagai alternatif/pendamping *Education Stepper*.
6. **Optional Google Sign-In Verification untuk Guestbook** *(dari `dchinyz.netlify.app`)*: Opsi switch antara komentar anonim (Supabase) atau login cepat 1-klik Google OAuth (Supabase Auth) untuk mencegah spam saat trafik tinggi.

---

## 6. Technical Architecture, Tech Stack & Database Schema

### 6.1 Rekomendasi Tech Stack (Unified Modern Architecture)
Dipilih untuk menggabungkan **ekosistem komponen Ref 1 (`Tailwind + Framer Motion + Supabase`)**, **animasi presisi Ref 2**, dan **kekuatan 3D/WebGL Ref 3 (`Three.js + GSAP + React Bits`)**:

| Layer | Teknologi & Versi Rekomendasi | Alasan Pemilihan |
| :--- | :--- | :--- |
| **Core Framework** | **React 19 + TypeScript 5.x + Vite 6** *(atau Next.js 15 App Router jika butuh SEO SSR penuh)* | SPA ultra-cepat, dukungan mulus React Three Fiber, *hot reload* instan, sesuai basis Ref 1 & Ref 3. |
| **Routing** | **React Router v7** | Mendukung `/`, `/project/:slug`, `/portfolio/:category`, *scroll restoration*. |
| **Styling** | **Tailwind CSS v4** + CSS Variables Custom Tokens | Produktivitas tinggi + kontrol presisi *3D folder transforms* & *glass refraction*. |
| **Animasi 2D & Scroll** | **Framer Motion (`motion`)** + **GSAP (`ScrollTrigger`)** | Framer Motion untuk *shared layout* (`layoutId` navbar, tab, modal); GSAP untuk *pinned portal zoom* & *horizontal scrub rail*. |
| **3D & Physics Engine** | **Three.js** + **`@react-three/fiber`** + **`@react-three/drei`** + **`@react-three/rapier`** | Implementasi *3D Swinging Lanyard* berbasis fisika tali nyata (React Bits Lanyard pattern). |
| **UI Primitives & Icons** | **Lucide React** + **Radix UI Dialog/Accordion** + **Sonner** *(atau SweetAlert2)* | Aksesibilitas WCAG bawaan (*focus trap*, ARIA keyboard), ukuran *bundle* ringan. |
| **Form & Validasi** | **React Hook Form** + **Zod** | Validasi skema *type-safe* untuk form kontak & guestbook. |
| **Backend, DB & Storage** | **Supabase** (PostgreSQL + Storage + Edge Functions / Resend untuk notifikasi email) | Terbukti digunakan pada Ref 1 & Ref 3 untuk data dinamis dan *live guestbook*. |
| **Analytics & Hosting** | **Vercel** + `@vercel/analytics` + `@vercel/speed-insights` | Deployment CI/CD otomatis, edge CDN global, pemantauan Core Web Vitals. |

### 6.2 Skema Database Supabase (PostgreSQL + RLS)

```sql
-- 1. Tabel Projects
CREATE TABLE public.projects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  short_description TEXT NOT NULL,
  full_description TEXT NOT NULL,
  category TEXT NOT NULL, -- 'web-dev' | 'ui-ux' | 'mobile' | 'graphic-design' | 'motion' | '3d'
  sub_category TEXT,      -- 'Social Media' | 'SaaS' | 'Landing Page' | dll.
  brand_color TEXT,       -- Hex warna banner untuk Brand Showcase (Ref 2), mis. '#F59E0B'
  thumbnail_url TEXT NOT NULL,
  gallery_urls JSONB DEFAULT '[]'::jsonb,
  tech_stack JSONB DEFAULT '[]'::jsonb, -- [{ "name": "React", "icon": "react" }]
  highlights JSONB DEFAULT '[]'::jsonb, -- ["Poin fitur/dampak 1", ...]
  live_url TEXT,
  repo_url TEXT,
  role TEXT,
  year TEXT,
  is_featured BOOLEAN DEFAULT false,
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 2. Tabel Certificates & Awards
CREATE TABLE public.credentials (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('certificate', 'award')),
  title TEXT NOT NULL,
  issuer TEXT NOT NULL,
  issued_date TEXT,
  image_url TEXT NOT NULL,
  credential_url TEXT,
  badge_label TEXT, -- mis. 'Bronze Medal', 'Juara III', 'Verified'
  display_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 3. Tabel Education & Experience
CREATE TABLE public.experiences (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  type TEXT NOT NULL CHECK (type IN ('education', 'experience')),
  organization TEXT NOT NULL,
  role_or_major TEXT NOT NULL,
  period TEXT NOT NULL,          -- '2025 – Present'
  duration_badge TEXT,           -- '2 Tahun' | '8 Bulan' (Ref 2)
  employment_tag TEXT,           -- 'Undergraduate' | 'Contract' | 'Internship' | 'Ambassador'
  logo_url TEXT,
  cover_image_url TEXT,
  responsibilities JSONB DEFAULT '[]'::jsonb, -- Bullet list ✦
  display_order INT DEFAULT 0
);

-- 4. Tabel Gallery Photos (untuk 3D Floating Photo Cluster)
CREATE TABLE public.gallery_photos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  caption TEXT,
  image_url TEXT NOT NULL,
  display_order INT DEFAULT 0
);

-- 5. Tabel Live Guestbook Comments
CREATE TABLE public.portfolio_comments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  author_name TEXT NOT NULL CHECK (char_length(author_name) BETWEEN 2 AND 60),
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 2 AND 500),
  avatar_url TEXT,
  is_pinned BOOLEAN DEFAULT false,
  is_approved BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- 6. Tabel Contact Messages
CREATE TABLE public.contact_messages (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name TEXT NOT NULL CHECK (char_length(sender_name) BETWEEN 2 AND 80),
  sender_email TEXT NOT NULL,
  message TEXT NOT NULL CHECK (char_length(message) BETWEEN 5 AND 2000),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Row Level Security (RLS) Policies
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.credentials ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.gallery_photos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_comments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public Read untuk konten portofolio & komentar terpublikasi
CREATE POLICY "Public read projects" ON public.projects FOR SELECT USING (true);
CREATE POLICY "Public read credentials" ON public.credentials FOR SELECT USING (true);
CREATE POLICY "Public read experiences" ON public.experiences FOR SELECT USING (true);
CREATE POLICY "Public read gallery" ON public.gallery_photos FOR SELECT USING (true);
CREATE POLICY "Public read approved comments" ON public.portfolio_comments
  FOR SELECT USING (is_approved = true);

-- Public Insert terbatas untuk Guestbook & Contact Form (tanpa UPDATE/DELETE publik)
CREATE POLICY "Public insert comments" ON public.portfolio_comments
  FOR INSERT WITH CHECK (is_pinned = false AND is_approved = true);
CREATE POLICY "Public insert contact messages" ON public.contact_messages
  FOR INSERT WITH CHECK (true);
```

> **Catatan Storage & Rate Limit**: Bucket `comment-avatars` (public read, insert terbatas `file_size_limit = 5MB`, `allowed_mime_types = ['image/png', 'image/jpeg', 'image/webp']`). Disarankan menggunakan **Supabase Edge Function** dengan rate-limit berbasis IP (maks. 3 komentar / 10 menit) atau Cloudflare Turnstile jika situs mengalami trafik viral TikTok.

---

## 7. Project Structure, Commands, Code Style & Testing Strategy

### 7.1 Struktur Direktori Proyek
```text
portofolio-web/
├── PRDPortofolio.md                # Dokumen spesifikasi induk ini
├── public/
│   ├── models/                     # Model 3D (.glb) & tekstur Lanyard (front/back QR)
│   ├── audio/                      # Opsional track ambient lofi (.mp3/.ogg)
│   ├── images/                     # Layer parallax hero, potret cutout + spotlight layer
│   └── cv/                         # File CV PDF terbaru
├── src/
│   ├── config/
│   │   └── portfolio.config.ts     # Single source of truth: profil, heroMode, enableLightPortal, links, FAQ, skills
│   ├── styles/
│   │   ├── tokens.css              # Design tokens (warna, radius, z-index, topographic SVG vars)
│   │   └── folders-3d.css          # CSS 3D transform variabel --gf-hinge, --gf-lift, --gf-spread
│   ├── components/
│   │   ├── layout/                 # Preloader, Navbar (GlassSurface + Mascot), MobileDrawer, Footer
│   │   ├── canvas/                 # StarfieldCanvas (2D), Lanyard3DCanvas (R3F+Rapier, lazy-loaded)
│   │   ├── ui/                     # Button, Badge, ModalLightbox, GlassCard, Accordion, Toast
│   │   └── sections/               # HeroSection, AboutSection, StatsArch, TimelineExperience,
│   │                               # SkillsMatrix, ThreeDFolders, MusicWidget, PortalTransition,
│   │                               # HorizontalGallery, PhotoCluster3D, DisciplineCards,
│   │                               # PortfolioTabs, FaqSection, ContactGuestbook
│   ├── pages/
│   │   ├── HomePage.tsx            # Orkestrasi Act 1–7
│   │   ├── ProjectDetailPage.tsx   # Route /project/:slug
│   │   ├── CategoryShowcasePage.tsx# Route /portfolio/:category (Brand Banners & Filters)
│   │   └── NotFoundPage.tsx        # Route *
│   ├── lib/
│   │   ├── supabase.ts             # Supabase client & typed queries
│   │   ├── imageCompress.ts        # Kompresi avatar client-side sebelum upload
│   │   └── formatters.ts           # Timestamp relatif ID ("2 jam lalu")
│   ├── hooks/                      # useActiveSection, useThemeZone, useReducedMotion, useGuestbook
│   └── types/                      # Interface TypeScript untuk seluruh entitas DB & config
├── tests/
│   ├── unit/                       # Vitest unit & component tests
│   └── e2e/                        # Playwright E2E (Desktop 1440x900 & Mobile 390x844)
├── supabase/
│   └── migrations/                 # SQL migration schema & RLS policies
└── package.json
```

### 7.2 Executable Commands
```bash
# Development server (Vite HMR)
npm run dev

# Type checking (TypeScript strict)
npm run typecheck          # tsc --noEmit

# Linting & formatting
npm run lint               # eslint . --max-warnings=0
npm run format:check       # prettier --check .

# Production build & preview lokal
npm run build              # tsc -b && vite build
npm run preview            # vite preview --port 4173

# Unit & component tests (Vitest + React Testing Library)
npm run test               # vitest run --coverage

# End-to-End & visual/a11y verification (Playwright)
npm run test:e2e           # playwright test
```

### 7.3 Code Style & Conventions
- **Penamaan**: Komponen React `PascalCase.tsx`, hooks `useCamelCase.ts`, utilitas `camelCase.ts`, konstanta `UPPER_SNAKE_CASE`, route/slug `kebab-case`.
- **TypeScript Strict**: Wajib `strict: true`, hindari `any`, semua payload Supabase dipetakan ke interface eksplisit.
- **Konfigurasi Terpusat**: Seluruh teks personal, toggle mode hero (`"cosmic-3d"` | `"nature-parallax"`), toggle portal (`enableLightPortal`), dan link sosial dikendalikan dari `src/config/portfolio.config.ts` sehingga perubahan identitas tidak perlu menyentuh logika komponen.

Contoh gaya kode standar untuk komponen interaktif & aman:
```tsx
// src/components/ui/ThemeAdaptivePill.tsx
import { motion } from 'framer-motion';

interface ThemeAdaptivePillProps {
  readonly isLightZone: boolean;
  readonly children: React.ReactNode;
}

export function ThemeAdaptivePill({ isLightZone, children }: ThemeAdaptivePillProps) {
  return (
    <motion.nav
      aria-label="Navigasi utama"
      className={[
        'fixed top-5 left-1/2 z-50 -translate-x-1/2 rounded-full px-3 py-2 transition-colors duration-300',
        isLightZone
          ? 'bg-white/90 text-zinc-900 border border-zinc-200 shadow-lg backdrop-blur-md'
          : 'bg-slate-950/60 text-slate-100 border border-white/15 shadow-2xl backdrop-blur-xl',
      ].join(' ')}
    >
      {children}
    </motion.nav>
  );
}
```

### 7.4 Testing Strategy
| Level Uji | Framework | Cakupan Utama | Target |
| :--- | :--- | :--- | :--- |
| **Unit & Utility** | Vitest | Format waktu relatif ID, validasi form Zod (kontak & guestbook), sanitasi input, filter proyek/kategori, kompresi ukuran file avatar | ≥ 85% *branch coverage* pada `src/lib` |
| **Component** | Vitest + React Testing Library | Pergantian 4 tab Portfolio, buka/tutup FAQ Accordion, modal Lightbox (`Esc` close), folder 3D state open/close, state error & loading guestbook | Semua komponen interaktif kritis teruji |
| **End-to-End (E2E)** | Playwright | Alur lengkap pada Desktop (`1440x900`) & Mobile (`390x844`): scroll dari Hero ke Footer, cek tidak ada horizontal overflow, cek navbar tidak tertimpa iframe Spotify, navigasi ke `/project/:slug` & `/portfolio/:category`, submit form kontak & komentar (mocked Supabase) | 100% *critical user journeys* lolos |
| **A11y & Perf** | `@axe-core/playwright` + Lighthouse CI | 0 pelanggaran *critical/serious* WCAG 2.1 AA, verifikasi LCP/CLS/INP | Performance ≥ 90, Accessibility ≥ 95, SEO ≥ 95 |

---

## 8. Non-Functional Requirements (NFR)

### 8.1 Performance Budgets
- **LCP (Largest Contentful Paint)**: `< 2.5s` pada koneksi 4G simulasi.
- **CLS (Cumulative Layout Shift)**: `< 0.1` (seluruh gambar & iframe wajib memiliki `aspect-ratio` / dimensi eksplisit).
- **INP (Interaction to Next Paint)**: `< 200ms`.
- **Code Splitting**: Modul berat (`Three.js`, `@react-three/rapier`, `GSAP`, `Lightbox`) wajib di-*lazy-load* (`React.lazy` + dynamic import) agar *initial JS bundle* inti `< 180KB` gzipped.
- **Asset Optimization**: Semua potret, thumbnail proyek, dan sertifikat disajikan dalam format **WebP/AVIF** dengan `loading="lazy"` (kecuali *Hero above-the-fold* memakai `fetchpriority="high"`).
- **GPU Budget**: Render loop *3D Lanyard* dan *Starfield Canvas* otomatis berhenti (`frameloop="demand"` atau pause RAF) saat berada di luar *viewport* atau saat tab browser tidak aktif (`document.hidden`).

### 8.2 Accessibility (WCAG 2.1 AA)
- Navigasi penuh via keyboard (`Tab`, `Shift+Tab`, `Enter`, `Space`, `Esc`) dengan indikator `focus-visible` biru jelas (`ring-2 ring-[#2C67ED] ring-offset-2`).
- Struktur semantic landmark (`<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`).
- Komponen Tab menggunakan `role="tablist"`, `role="tab"`, `aria-selected`, `role="tabpanel"`; Accordion menggunakan `aria-expanded` & `aria-controls`; Modal menggunakan *focus trap*.
- Kepatuhan mutlak terhadap `@media (prefers-reduced-motion: reduce)`.

### 8.3 Security & Data Integrity
- Seluruh input komentar *guestbook* dirender sebagai teks React standar (tanpa `dangerouslySetInnerHTML`) guna mencegah Stored XSS.
- Validasi ketat tipe file (`image/jpeg`, `image/png`, `image/webp`) dan ukuran `≤ 5MB` pada *client* maupun *bucket policy* Supabase.
- Kunci rahasia (`SUPABASE_SERVICE_ROLE_KEY`, API key Email/Resend) **dilarang keras** masuk ke bundle frontend (`VITE_*`); hanya `ANON_KEY` yang dilindungi RLS ketat yang dipakai di *client*.
- Header keamanan di `vercel.json`: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, dan `Content-Security-Policy` yang mengizinkan origin Supabase & `open.spotify.com` secara eksplisit.

### 8.4 SEO & Social Sharing
- Meta tag dinamis per rute (`/`, `/project/:slug`, `/portfolio/:category`): `<title>`, `<meta name="description">`, OpenGraph (`og:title`, `og:description`, `og:image`), Twitter Card, dan `theme-color: #050510`.
- `robots.txt` dan `sitemap.xml` otomatis.

---

## 9. Development Boundaries & Acceptance Criteria

### 9.1 Boundaries (Aturan Kerja Implementasi)
- **Always Do (Wajib Dilakukan)**:
  - Jalankan `npm run typecheck`, `npm run lint`, dan `npm run test` sebelum setiap milestone selesai.
  - Verifikasi visual pada *viewport* Desktop (`1440px`), Tablet (`768px`), dan Mobile (`390px`) termasuk pengujian `z-index` navbar terhadap Spotify iframe & canvas.
  - Pastikan semua teks konten mudah diubah dari `portfolio.config.ts` atau tabel Supabase.
- **Ask First (Konfirmasi Pengguna Dulu)**:
  - Penambahan library 3D/animasi eksternal baru di luar stack yang disetujui.
  - Perubahan skema database Supabase atau migrasi tabel produksi.
  - Pengaktifan layanan berbayar (domain kustom, Resend paid tier, atau Cloudflare Turnstile).
- **Never Do (Dilarang Keras)**:
  - Melakukan *commit* file `.env`, *service role key*, atau kredensial ke repositori Git.
  - Memutar audio otomatis (*autoplay*) tanpa interaksi klik eksplisit dari pengguna.
  - Memblokir *vertical scroll* halaman pada perangkat sentuh akibat kanvas 3D atau *scroll-jacking*.

### 9.2 Success / Acceptance Criteria (Checklist Penyelesaian)
- [ ] **Navigasi & Tema**: Floating *Liquid-Glass Navbar* berfungsi dengan *scroll spy*, *Audio Toggle*, dan bertransisi mulus ke gaya terang saat memasuki zona Light Topographic (jika portal diaktifkan), serta tetap berada di atas seluruh elemen termasuk Spotify embed.
- [ ] **Hero & 3D Interaktif**: Preloader tampil halus (`≤ 1.2s`), Hero menampilkan 3D Swinging Lanyard yang dapat ditarik & dibalik memperlihatkan QR Code (atau 4-layer Nature Parallax sesuai mode aktif), dengan *typewriter role* dan CTA responsif.
- [ ] **About & Credentials**: Spotlight Hover-Reveal Portrait bekerja di desktop (dan *tap-reveal* di mobile), KPI Arch teranimasi, Education Stepper + Experience Bento Cards + Color-Coded Skill Progress Bars tampil rapi tanpa tumpang tindih teks di semua ukuran layar.
- [ ] **3D Folders & Portal**: 3 folder 3D (`Projects`, `Certificates`, `Awards`) miring dan mengipas saat di-*hover*/klik; Spotify widget memuat playlist dengan *lazy load*; Portal `PORTOFOLIO` bertransisi mulus tanpa patah FPS.
- [ ] **Showcase & Sub-Halaman**: 4 Tab Portfolio (`Projects`, `Certificates`, `Awards`, `Tech Stack`), Horizontal Gallery, 3D Photo Cluster, Stacked Discipline Cards, halaman `/project/:slug`, halaman `/portfolio/:category` (dengan Brand Banners & filter pills), serta Certificate/Award Lightbox Modal seluruhnya berfungsi normal.
- [ ] **FAQ, Contact & Live Guestbook**: FAQ Accordion dapat dioperasikan dengan mouse & keyboard; Form Kontak memvalidasi input & mengirim notifikasi; Guestbook tersambung ke Supabase untuk membaca, menambah komentar, dan mengunggah avatar `≤ 5MB` secara aman.
- [ ] **Kualitas Teknis**: `npm run build` bebas error, 0 *console error*, 0 horizontal overflow di `390px`, Lighthouse Performance ≥ 90 & Accessibility ≥ 95, serta lulus E2E Playwright.

---

## 10. Phased Implementation Roadmap

1. **Fase 1 — Foundation & Design System**: Setup Vite + React + TypeScript + Tailwind v4, konfigurasi `tokens.css`, font pairings, `portfolio.config.ts`, routing SPA, Preloader, Liquid-Glass Adaptive Navbar, dan Footer.
2. **Fase 2 — Core Storytelling Sections**: Implementasi Hero (Mode A Cosmic + Mode B Parallax), About Me (Spotlight Portrait + CV Modal), KPI Semicircular Arch, Education Stepper + Experience Bento Cards, Skills Bars, dan FAQ Accordion.
3. **Fase 3 — Interactive 3D & Cinematic Motion**: Implementasi *3D Swinging Lanyard* (`@react-three/fiber` + `rapier`), *3D Glass Folders*, *Typographic Portal Zoom* (GSAP), *Sticky Horizontal Rail*, *3D Photo Cluster*, dan *Spotify Music Widget*.
4. **Fase 4 — Showcase Pages & Supabase Backend**: Pembuatan tabel & RLS Supabase, halaman `/project/:slug`, halaman `/portfolio/:category` (Brand Banners + Filters), 4-Tab Portfolio Hub + Lightbox, Contact Form, dan Live Guestbook + Avatar Upload.
5. **Fase 5 — Hardening, Testing & Vercel Launch**: Optimasi WebP/lazy-load, audit WCAG 2.1 AA + `prefers-reduced-motion`, pengujian Vitest + Playwright (Desktop & Mobile), konfigurasi `vercel.json`, dan deploy produksi ke Vercel.

---

## 11. Asumsi Awal & Open Questions (Perlu Konfirmasi Sebelum Coding)

### Asumsi yang Digunakan dalam PRD Ini
1. Proyek dibangun sebagai aplikasi web modern (**React + TypeScript + Vite + Tailwind CSS + Three.js + Framer Motion + GSAP**) yang di-deploy ke **Vercel** dengan backend **Supabase**.
2. Bahasa antarmuka utama adalah **Bahasa Indonesia** (selaras dengan ketiga referensi), dengan istilah teknis/label navigasi dalam Bahasa Inggris yang natural (*Home, About, Portfolio, Contact, Projects, Certificates, Awards, Tech Stack*).
3. Identitas pemilik portofolio, daftar proyek, foto potret, CV PDF, dan tautan playlist Spotify saat ini menggunakan struktur *placeholder* terkonfigurasi hingga data asli pemilik diberikan.

### Pertanyaan Terbuka (Mohon Konfirmasi Anda)
1. **Profil & Bidang Utama Anda**: Apakah portofolio ini ditujukan untuk **Web Developer / UI-UX Designer**, **Graphic Designer / Motion / Video Editor**, atau **Hybrid (Dev + Design)**? *(Menentukan isi Stacked Discipline Cards, kategori filter, dan baris Skill Progress Bars).*
2. **Pilihan Hero Default**: Mana yang ingin dijadikan tampilan Hero utama?
   - **Opsi A (Rekomendasi)**: Cosmic Starfield + **Interactive 3D Swinging Lanyard (QR di sisi belakang)** *(gaya Ref 3 + glow Ref 2)*.
   - **Opsi B**: **4-Layer Illustrated Nature Parallax** dengan siluet & teks `PORTOFOLIO` besar *(gaya Ref 1)*.
3. **Alur Tema Warna**: Apakah Anda ingin memakai **Transisi Dark → Light Portal Zoom** *(gaya Ref 1)* atau **Pure Dark Cosmic dari atas sampai bawah** *(gaya Ref 2 & Ref 3)*?
4. **Elemen Personal & Easter Egg**:
   - Apakah ingin mempertahankan **Maskot imut di atas Navbar Pill** *(Ref 1)*, **Efek Hover-Reveal pada Potret About** *(Ref 3 — jika ya, ingin tema reveal apa: wireframe UI / alter-ego / superhero?)*, **Spotify Playlist Widget** *(Ref 3)*, dan **Live Guestbook Komentar** *(Ref 1 & 3 — anonim atau login Google seperti `dchinyz.netlify.app`?)*?
5. **Modul Tambahan dari 5 Portofolio Komunitas**: Apakah Anda tertarik mengaktifkan salah satu modul bonus berikut?
   - **Metric-First Experience Cards + `Full log`** *(gaya `enjuen.vercel.app` — sangat bagus untuk recruiter)*
   - **3-Tier Paket Layanan & Tombol WhatsApp** *(gaya `stirring-haupia-f31e79.netlify.app` — bagus untuk freelance)*
   - **Toggle `Grid | 3D Spiral | List` + `Copy Email` + `Fullscreen Preview`** *(gaya `taqy.tech`)*
   - **Audience Intent Gate (`Recruiter` vs `Client`)** *(gaya `bachtiar-porto.vercel.app`)*
6. **Framework Pilihan**: Lebih memilih **React + Vite** *(ringan, cepat untuk SPA 3D seperti Ref 1 & 3)* atau **Next.js App Router** *(lebih kuat untuk SEO SSR seperti `enjuen.vercel.app`)*?
