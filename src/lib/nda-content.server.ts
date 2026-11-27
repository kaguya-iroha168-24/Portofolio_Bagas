import type { CaseStudySections } from "@content/types";

/**
 * SERVER-ONLY NDA CASE STUDY DATA
 * Never import this file into any "use client" module.
 * Rendered solely by Server Components or authenticated API routes after HMAC cookie verification.
 */
const ndaProtectedCaseStudies: Record<string, CaseStudySections> = {
  "enterprise-treasury-platform": {
    situation: [
      {
        id: "Tim treasury pada grup jasa keuangan nasional (entitas disamarkan) memproses rata-rata 1.900 instruksi pemindahbukuan dan rekonsiliasi mutasi multi-bank setiap hari. Sebelumnya, staf mencocokkan CSV mutasi bank secara manual di spreadsheet sebelum memasukkan ulang angka ke portal approval.",
        en: "The treasury operations group at a national financial services firm (anonymized) processed ~1,900 daily multi-bank transfers and statement reconciliations. Staff previously matched bank CSV exports manually in spreadsheets before re-keying totals into an approval portal.",
      },
      {
        id: "Proses manual itu menimbulkan rata-rata 44 selisih input per bulan dan memaksa tim lembur hingga 3,5 jam untuk tutup buku harian.",
        en: "Manual re-entry produced an average of 44 reconciliation discrepancies per month and stretched daily close to 3.5 hours.",
      },
    ],
    constraints: [
      {
        id: "Wajib mematuhi pemisahan tugas (Maker → Checker → Approver) dengan tanda tangan audit trail yang tidak dapat diubah.",
        en: "Mandatory segregation of duties (Maker -> Checker -> Approver) with immutable audit trail records.",
      },
      {
        id: "Sesi pengguna harus berakhir otomatis setelah 15 menit tidak aktif, dan seluruh ekspor data sensitif tervalidasi di sisi server.",
        en: "Strict 15-minute idle session expiry with all sensitive data exports enforced server-side.",
      },
    ],
    decisions: [
      {
        title: {
          id: "1. Mesin Pencocokan Deterministik + Antrean Pengecualian Terfokus",
          en: "1. Deterministic Matching Engine + Exception-Only Review Queue",
        },
        context: {
          id: "89% transaksi memiliki nomor referensi dan nominal identik, namun staf tetap memeriksa seluruh 1.900 baris satu per satu.",
          en: "89% of entries carried matching reference IDs and exact totals, yet analysts reviewed all 1,900 rows manually.",
        },
        decision: {
          id: "Membangun pipeline pencocokan otomatis di PostgreSQL/Node.js dan mendesain UI khusus exception queue sehingga analis hanya meninjau 11% transaksi yang memang memiliki selisih.",
          en: "Built an automated PostgreSQL/Node.js matching pipeline and focused the UI around an exception queue so analysts only inspect the 11% of mismatched records.",
        },
        tradeoff: {
          id: "Menambahkan aturan toleransi kurs valas memerlukan pengujian regresi ketat dengan 400 sampel mutasi historis teranonimisasi sebelum produksi.",
          en: "Supporting FX tolerance rules required a 400-case anonymized historical regression suite before launch.",
        },
      },
      {
        title: {
          id: "2. Penegakan RBAC Berlapis di Server Action & Database Policy",
          en: "2. Server-Enforced Multi-Tier RBAC + Idempotent Approval Locks",
        },
        context: {
          id: "Menyembunyikan tombol Approve di frontend saja tidak aman terhadap replay request atau konflik persetujuan ganda.",
          en: "Hiding an Approve button in the UI alone cannot prevent replayed requests or concurrent double approvals.",
        },
        decision: {
          id: "Menerapkan optimistic concurrency lock berbasis versi baris di PostgreSQL dan verifikasi izin peran pada setiap transisi status di server.",
          en: "Implemented row-version optimistic locking in PostgreSQL and enforced role-transition validation on every server mutation.",
        },
        tradeoff: {
          id: "Setiap persetujuan batch besar diproses secara asinkron dalam chunk 100 baris dengan status progress real-time agar transaksi DB tetap singkat.",
          en: "Large approval batches commit asynchronously in 100-row chunks with live progress feedback to keep DB locks short.",
        },
      },
    ],
    resultsNarrative: {
      id: "Dalam 3 bulan implementasi, error rekonsiliasi turun 73% (dari 44 menjadi 12 kasus minor/bulan), waktu tutup buku harian terpangkas dari 3,5 jam menjadi 48 menit, dan audit internal mencatat 100% kelengkapan jejak persetujuan.",
      en: "Within 3 months of rollout, reconciliation errors fell 73% (44 down to 12 minor items/month), daily close dropped from 3.5 hours to 48 minutes, and internal audit verified 100% approval traceability.",
    },
    benchmarks: [
      {
        metric: { id: "Insiden Error Rekonsiliasi / Bulan", en: "Reconciliation Errors / Month" },
        before: "44 kasus",
        after: "12 kasus",
        beforeScore: 92,
        afterScore: 25,
        delta: "-73%",
        higherIsBetter: false,
      },
      {
        metric: { id: "Durasi Tutup Buku Harian", en: "Daily Close Duration" },
        before: "210 mnt",
        after: "48 mnt",
        beforeScore: 95,
        afterScore: 22,
        delta: "-77%",
        higherIsBetter: false,
      },
      {
        metric: { id: "Cakupan Audit Trail Otomatis", en: "Automated Audit Trail Coverage" },
        before: "62%",
        after: "100%",
        beforeScore: 62,
        afterScore: 100,
        delta: "+38 pp",
        higherIsBetter: true,
      },
    ],
    artifacts: [
      {
        id: "treasury-rbac",
        src: "/images/projects/treasury-rbac-anonymized.svg",
        alt: {
          id: "Diagram teranonimisasi alur persetujuan Maker-Checker-Approver dan antrean pengecualian treasury",
          en: "Anonymized diagram of Maker-Checker-Approver workflow and treasury exception queue",
        },
        caption: {
          id: "Alur teranonimisasi: Maker-Checker-Approver dengan penguncian versi baris dan audit log immutable.",
          en: "Anonymized workflow: Maker-Checker-Approver with row-version locking and immutable audit logs.",
        },
        width: 1200,
        height: 750,
      },
    ],
    takeaways: [
      {
        id: "Pada perangkat lunak keuangan, merancang UI berbasis pengecualian (exception-first) memberikan lonjakan produktivitas jauh lebih besar dibanding sekadar mempercantik tabel data.",
        en: "In financial software, designing around exceptions delivers far greater leverage than simply restyling a full-data grid.",
      },
      {
        id: "Keamanan akses harus selalu ditegakkan di lapis server dan database, sementara frontend bertugas menyampaikan status izin dan alasan penolakan sejelas mungkin.",
        en: "Access control must live at the server and database boundary; the UI's job is to communicate role states and rejection reasons cleanly.",
      },
    ],
  },
};

export function getProtectedCaseStudyOnServer(
  slug: string
): CaseStudySections | null {
  return ndaProtectedCaseStudies[slug] ?? null;
}
