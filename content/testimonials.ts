import type { Testimonial } from "./types";

export const testimonials: Testimonial[] = [
  {
    id: "dimas-engineering-manager",
    quote: {
      id: "Bagas tidak pernah sekadar mengerjakan tiket. Saat kami merombak checkout B2B, dia ikut membaca rekaman sesi pembeli, memangkas 4 langkah form yang tidak perlu, dan mengirim kode yang stabil di rilis pertama. Waktu checkout turun 41% tanpa menambah beban backend.",
      en: "Bagas never just closes tickets. During our B2B checkout rebuild, he reviewed buyer session logs, removed 4 redundant form steps, and shipped stable code on the first rollout. Checkout time dropped 41% with zero extra load on the backend.",
    },
    name: "Dimas Wijaya",
    role: {
      id: "Engineering Manager",
      en: "Engineering Manager",
    },
    company: "PT Nusa Niaga Digital",
    relationship: {
      id: "Atasan Langsung",
      en: "Direct Manager",
    },
    linkedinUrl: "https://linkedin.com/in/dimas-wijaya-em",
    initials: "DW",
  },
  {
    id: "nadia-product-design-lead",
    quote: {
      id: "Bekerja dengan Bagas membuat jarak antara file Figma dan aplikasi produksi nyaris hilang. Setiap komponen Nusa UI yang ia bangun sudah mematuhi navigasi keyboard, rasio kontras AA, dan token spasi sejak PR pertama—tim desain menghemat hampir separuh waktu QA.",
      en: "Working with Bagas nearly erased the gap between Figma files and production UI. Every Nusa UI component he built shipped with keyboard navigation, AA contrast checks, and spacing tokens from the first pull request—cutting design QA time almost in half.",
    },
    name: "Nadia Kusuma",
    role: {
      id: "Lead Product Designer",
      en: "Lead Product Designer",
    },
    company: "PT Nusa Niaga Digital",
    relationship: {
      id: "Rekan Tim Desain",
      en: "Design Partner",
    },
    linkedinUrl: "https://linkedin.com/in/nadia-kusuma-design",
    initials: "NK",
  },
  {
    id: "hendrik-client-cto",
    quote: {
      id: "Dashboard operasional armada kami sebelumnya sering macet saat operator membuka lebih dari 5.000 pengiriman aktif. Bagas memetakan bottleneck memori dalam 3 hari, membangun ulang tabel virtualisasi, dan membawa LCP turun ke 1,2 detik. Operator di lapangan langsung merasakan bedanya.",
      en: "Our fleet operations dashboard used to stall whenever dispatchers opened more than 5,000 active shipments. Bagas isolated the memory bottleneck in 3 days, rebuilt the virtualized table, and brought LCP down to 1.2s. Dispatchers felt the change on day one.",
    },
    name: "Hendrik Santoso",
    role: {
      id: "CTO & Co-Founder",
      en: "CTO & Co-Founder",
    },
    company: "JalurCepat Logistics Tech",
    relationship: {
      id: "Klien & Eksekutif Teknis",
      en: "Client & Technical Sponsor",
    },
    linkedinUrl: "https://linkedin.com/in/hendrik-santoso-cto",
    initials: "HS",
  },
];
