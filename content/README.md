# Panduan Pembaruan Konten Portofolio (`content/`)

Seluruh teks profil, riwayat kerja, keterampilan, studi kasus, testimoni, CV PDF, dan metadata SEO/JSON-LD diambil dari satu sumber kebenaran di folder `content/`. Anda tidak perlu mengubah kode tata letak untuk memperbarui portofolio.

## File Utama
1. **`content/profile.ts`** — Nama lengkap, headline 5-detik, badge ketersediaan, kontak (email, LinkedIn, GitHub, WhatsApp), pengalaman kerja, pendidikan, dan matriks keahlian.
2. **`content/projects.ts`** — Daftar proyek unggulan (`featured: true`, maksimal 5) dan arsip (`featured: false`). Setiap proyek memiliki label transparansi (`shipped` | `client` | `concept` | `nda`) serta struktur studi kasus STAR.
3. **`content/testimonials.ts`** — Kutipan testimoni terverifikasi beserta identitas & tautan LinkedIn pemberi testimoni.
4. **`src/lib/nda-content.server.ts`** — Detail privat untuk studi kasus bertanda NDA (tidak pernah dikirim ke browser sebelum sandi valid diverifikasi di server).
5. **Kode Akses NDA:** Atur variabel lingkungan `NDA_ACCESS_CODE` di `.env.local` atau dashboard hosting (default demo: `HRD-2026`).
6. **Notifikasi Email Formulir Kontak:** Tambahkan `RESEND_API_KEY` dan `CONTACT_TO_EMAIL` di `.env.local` agar pesan dari formulir kontak otomatis masuk ke kotak masuk Anda via Resend.
