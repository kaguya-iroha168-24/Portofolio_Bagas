import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

function toWinAnsi(input) {
  return String(input)
    .replaceAll("→", "->")
    .replaceAll("×", "x")
    .replaceAll("–", "-")
    .replaceAll("—", "-")
    .replaceAll("·", "|")
    .replaceAll("“", '"')
    .replaceAll("”", '"')
    .replaceAll("’", "'")
    .replace(/[^\x20-\x7E\xA0-\xFF]/g, "");
}

function wrap(text, font, size, maxWidth) {
  const words = toWinAnsi(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = "";
  for (const w of words) {
    const next = line ? `${line} ${w}` : w;
    if (font.widthOfTextAtSize(next, size) <= maxWidth) {
      line = next;
    } else {
      if (line) lines.push(line);
      line = w;
    }
  }
  if (line) lines.push(line);
  return lines;
}

async function main() {
  const doc = await PDFDocument.create();
  doc.setTitle("Bagas Pratama — Curriculum Vitae");
  doc.setAuthor("Bagas Pratama");
  doc.setSubject("Full-Stack & Front-End Web Developer CV (ATS-Friendly)");

  const regular = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  const width = 595.28;
  const height = 841.89;
  const margin = 46;
  const contentW = width - margin * 2;
  let page = doc.addPage([width, height]);
  let y = height - margin;

  const ensure = (need) => {
    if (y - need < margin) {
      page = doc.addPage([width, height]);
      y = height - margin;
    }
  };

  const write = (text, { size = 10, isBold = false, color = rgb(0.1, 0.12, 0.16), indent = 0, gap = 4 } = {}) => {
    const f = isBold ? bold : regular;
    const lh = size + gap;
    for (const line of wrap(text, f, size, contentW - indent)) {
      ensure(lh + 2);
      page.drawText(line, { x: margin + indent, y: y - size, size, font: f, color });
      y -= lh;
    }
  };

  const section = (title) => {
    y -= 8;
    ensure(24);
    page.drawText(toWinAnsi(title.toUpperCase()), {
      x: margin,
      y: y - 9.5,
      size: 9.5,
      font: bold,
      color: rgb(0.055, 0.647, 0.914),
    });
    y -= 13;
    page.drawLine({
      start: { x: margin, y },
      end: { x: width - margin, y },
      thickness: 0.75,
      color: rgb(0.84, 0.87, 0.91),
    });
    y -= 8;
  };

  write("Bagas Pratama", { size: 20, isBold: true, color: rgb(0.03, 0.05, 0.09), gap: 5 });
  write("Full-Stack & Front-End Web Developer | 5+ Tahun | Web Apps & UI Systems", {
    size: 11,
    isBold: true,
    color: rgb(0.055, 0.647, 0.914),
    gap: 5,
  });
  write("Jakarta, Indonesia (Remote / Hybrid) | halo@bagaspratama.dev | +62 812-3456-7890 | https://bagaspratama.dev", {
    size: 9,
    color: rgb(0.32, 0.37, 0.45),
    gap: 4,
  });
  write("LinkedIn: https://linkedin.com/in/bagas-pratama-dev | GitHub: https://github.com/bagaspratama-dev", {
    size: 8.8,
    color: rgb(0.32, 0.37, 0.45),
    gap: 4,
  });

  section("Ringkasan Profesional");
  write(
    "Membangun aplikasi web produksi untuk 60.000+ pengguna aktif, memangkas waktu checkout B2B 41%, dan menjaga Core Web Vitals di atas 95.",
    { size: 9.8, isBold: true, gap: 4 }
  );
  write(
    "Berfokus pada pertemuan antara arsitektur antarmuka (React, Next.js, TypeScript, Design Systems) dan keandalan backend (Node.js, PostgreSQL, REST API) dengan keputusan teknis berbasis metrik bisnis nyata.",
    { size: 9.4, gap: 4 }
  );

  section("Pengalaman Kerja");
  const exps = [
    {
      header: "Senior Frontend & UI Systems Engineer — PT Nusa Niaga Digital (Jakarta) | Mar 2023 – Sekarang",
      bullets: [
        "Memangkas waktu checkout pesanan grosir sebesar 41% (3,8 menit ke 2,2 menit) melalui pembaruan state form dan optimasi API validasi stok.",
        "Membangun Nusa UI (48 komponen React + Radix aksesibel WCAG 2.1 AA) yang mempercepat rilis fitur baru 2,3x dan menekan bug visual 64%.",
        "Menerapkan uji regresi E2E Playwright di CI untuk alur checkout dan approval sehingga insiden regresi produksi turun ke 0 dalam 9 bulan.",
      ],
      stack: "Next.js, TypeScript, React, Tailwind CSS, PostgreSQL, Playwright",
    },
    {
      header: "Full-Stack Software Engineer — JalurCepat Logistics Tech (Remote) | Jul 2021 – Feb 2023",
      bullets: [
        "Menurunkan LCP dashboard armada real-time dari 4,8 detik menjadi 1,2 detik lewat code-splitting, virtualisasi tabel 12.000 baris, dan caching query.",
        "Merancang agregasi WebSocket + Node.js yang menstabilkan pembaruan GPS di koneksi 3G/4G dengan pemakaian RAM stabil di 210 MB.",
      ],
      stack: "React, TypeScript, Node.js, WebSockets, Redis, PostgreSQL",
    },
    {
      header: "Frontend Engineer — Karya Digital Studio (Bandung) | Jan 2020 – Jun 2021",
      bullets: [
        "Mengonversi 6 situs klien ke arsitektur SSR/SSG dengan skor Lighthouse SEO >= 96 dan kenaikan trafik organik rata-rata 34% dalam 4 bulan.",
        "Menyusun checklist review aksesibilitas keyboard dan kontras warna untuk tim berisi 8 engineer dan 3 desainer.",
      ],
      stack: "React, Next.js, JavaScript, CSS Grid, REST API",
    },
  ];

  for (const e of exps) {
    ensure(50);
    write(e.header, { size: 10, isBold: true, gap: 3.5 });
    for (const b of e.bullets) {
      write(`- ${b}`, { size: 9.3, indent: 8, gap: 3.5 });
    }
    write(`Stack: ${e.stack}`, { size: 8.7, indent: 8, color: rgb(0.35, 0.4, 0.48), gap: 4 });
    y -= 4;
  }

  section("Keterampilan Utama");
  write("Core Stack: React, Next.js, TypeScript, Tailwind CSS, Node.js, Git & GitHub", { size: 9.3, gap: 3.5 });
  write("Proficient: PostgreSQL, REST API & RBAC Auth, Playwright E2E, Figma Handoff, Core Web Vitals, WCAG 2.1 AA", { size: 9.3, gap: 3.5 });
  write("Familiar: Redis Caching, Docker, CI/CD GitHub Actions, Vercel & Cloudflare Pages", { size: 9.3, gap: 3.5 });

  section("Pendidikan");
  write("Institut Teknologi Bandung (ITB) — S1 Teknik Informatika (2016 – 2020)", { size: 9.8, isBold: true, gap: 3.5 });
  write("IPK 3,72/4,00 | Asisten Laboratorium Rekayasa Perangkat Lunak | Fokus HCI & Sistem Terdistribusi.", {
    size: 9.2,
    color: rgb(0.28, 0.32, 0.38),
    gap: 3.5,
  });

  const outPath = path.join("d:/WorkSpace_BBXz/Bagass Portofolio/public", "CV-Bagas-Pratama-Web-Developer.pdf");
  const bytes = await doc.save();
  fs.writeFileSync(outPath, bytes);
  console.log(`Static ATS CV PDF written: ${outPath} (${bytes.byteLength} bytes)`);
}

main();
