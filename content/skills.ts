import type { LocalizedText } from "./types";

export type SkillFilterCategory = "Frontend" | "Backend" | "Tools";
export type ObjectiveSkillLevel = "Core Stack" | "Production" | "Familiar";

export type SkillCardItem = {
  id: string;
  name: string;
  category: SkillFilterCategory;
  level: ObjectiveSkillLevel;
  usage: LocalizedText;
  icon:
    | "react"
    | "nextjs"
    | "typescript"
    | "tailwind"
    | "nodejs"
    | "postgresql"
    | "api"
    | "redis"
    | "git"
    | "playwright"
    | "figma"
    | "docker";
};

export interface CompetencyPillar {
  id: string;
  title: LocalizedText;
  description: LocalizedText;
  icon: "code" | "layout" | "git";
}

/**
 * 3 Distinct Competency Pillars for About section (synced ID / EN)
 */
export const competencyPillars: CompetencyPillar[] = [
  {
    id: "web-development",
    title: {
      id: "Pengembangan Web",
      en: "Web Development",
    },
    description: {
      id: "Membangun aplikasi web responsif berbasis React, Next.js, dan TypeScript dengan struktur kode bersih serta skor Core Web Vitals di atas 95.",
      en: "Building responsive React, Next.js, and TypeScript web applications with clean architecture and Core Web Vitals consistently above 95.",
    },
    icon: "code",
  },
  {
    id: "ui-ux-design",
    title: {
      id: "Desain UI/UX & Sistem Desain",
      en: "UI/UX & Design Systems",
    },
    description: {
      id: "Menyusun alur pengguna yang jelas, konsistensi token desain, serta komponen antarmuka yang memenuhi standar aksesibilitas WCAG 2.1 AA.",
      en: "Designing clear user flows, unified design tokens, and accessible component primitives verified against WCAG 2.1 AA.",
    },
    icon: "layout",
  },
  {
    id: "product-collaboration",
    title: {
      id: "Produk & Kolaborasi Tim",
      en: "Product & Collaboration",
    },
    description: {
      id: "Mengelola rilis terstruktur lewat alur Git, pengujian otomatis Playwright di CI, dan kolaborasi erat bersama tim produk maupun desain.",
      en: "Managing predictable releases through Git workflows, automated Playwright CI checks, and close pairing with product and design.",
    },
    icon: "git",
  },
];

/**
 * Compact 3-Column Objective Skill Cards (Restored v2.2 layout with synced ID / EN copy)
 * Strictly NO subjective percentage bars (95%, 60%) — objective HRD-friendly tiers only.
 */
export const skillCards: SkillCardItem[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    level: "Core Stack",
    usage: {
      id: "Digunakan harian di 6 proyek produksi",
      en: "Used daily across 6 production projects",
    },
    icon: "react",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    level: "Core Stack",
    usage: {
      id: "App Router, SSR/SSG & API Routes di 5 proyek",
      en: "App Router, SSR/SSG & API Routes across 5 apps",
    },
    icon: "nextjs",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    level: "Core Stack",
    usage: {
      id: "Strict mode penuh di frontend & backend",
      en: "Full strict mode across frontend & backend",
    },
    icon: "typescript",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Core Stack",
    usage: {
      id: "Token desain & UI sistem multi-brand",
      en: "Design tokens & multi-brand UI systems",
    },
    icon: "tailwind",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    level: "Core Stack",
    usage: {
      id: "BFF agregasi, WebSocket & REST services",
      en: "BFF aggregation, WebSocket & REST services",
    },
    icon: "nodejs",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Backend",
    level: "Production",
    usage: {
      id: "Desain skema relasional & query terindeks",
      en: "Relational schema design & indexed queries",
    },
    icon: "postgresql",
  },
  {
    id: "rest-auth",
    name: "REST API & Auth",
    category: "Backend",
    level: "Production",
    usage: {
      id: "Validasi Zod, RBAC server-side & rate limit",
      en: "Zod validation, server-side RBAC & rate limits",
    },
    icon: "api",
  },
  {
    id: "redis",
    name: "Redis",
    category: "Backend",
    level: "Familiar",
    usage: {
      id: "Caching tarif & antrean sinkronisasi ringan",
      en: "Rate caching & lightweight sync queues",
    },
    icon: "redis",
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "Tools",
    level: "Core Stack",
    usage: {
      id: "Code review, branching & GitHub Actions CI",
      en: "Code review, branching & GitHub Actions CI",
    },
    icon: "git",
  },
  {
    id: "playwright",
    name: "Playwright",
    category: "Tools",
    level: "Production",
    usage: {
      id: "Uji regresi E2E lintas desktop & mobile",
      en: "Cross-browser desktop & mobile E2E testing",
    },
    icon: "playwright",
  },
  {
    id: "figma",
    name: "Figma",
    category: "Tools",
    level: "Production",
    usage: {
      id: "Handoff desain, variables & audit kontras",
      en: "Design handoff, variables & contrast audits",
    },
    icon: "figma",
  },
  {
    id: "docker-deploy",
    name: "Docker & Vercel",
    category: "Tools",
    level: "Familiar",
    usage: {
      id: "Deployment CDN, environment & container dev",
      en: "Edge CDN deployment & containerized dev setup",
    },
    icon: "docker",
  },
];
