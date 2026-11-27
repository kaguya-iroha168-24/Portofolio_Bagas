export type SkillFilterCategory = "Frontend" | "Backend" | "Tools";
export type ObjectiveSkillLevel = "Core Stack" | "Proficient" | "Familiar";

export type SkillCardItem = {
  id: string;
  name: string;
  category: SkillFilterCategory;
  level: ObjectiveSkillLevel;
  usage: string;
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

export type CompetencyPillar = {
  id: string;
  title: string;
  description: string;
  icon: "code" | "layout" | "git";
};

/**
 * 3 Distinct Competency Pillars for the 2-column About Me section (PRD v2.0 S3)
 */
export const competencyPillars: CompetencyPillar[] = [
  {
    id: "web-development",
    title: "Web Development",
    description:
      "Implementasi antarmuka responsif berbasis React, Next.js, dan TypeScript dengan struktur kode bersih serta performa Core Web Vitals di atas 95.",
    icon: "code",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    description:
      "Merancang alur pengguna yang jelas, hierarki tipografi yang mudah dipindai, serta komponen aksesibel yang memenuhi standar WCAG 2.1 AA.",
    icon: "layout",
  },
  {
    id: "product-collaboration",
    title: "Product & Collaboration",
    description:
      "Mengelola rilis secara terstruktur melalui alur Git, pengujian otomatis Playwright di CI, dan komunikasi terbuka bersama PM maupun desainer.",
    icon: "git",
  },
];

/**
 * Objective Skill Cards (PRD v2.0 S4)
 * Strictly NO subjective percentage bars (95%, 60%) — replaced by objective HRD-friendly tiers.
 */
export const skillCards: SkillCardItem[] = [
  {
    id: "react",
    name: "React",
    category: "Frontend",
    level: "Core Stack",
    usage: "Digunakan harian di 6 proyek produksi",
    icon: "react",
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Frontend",
    level: "Core Stack",
    usage: "App Router, SSR/SSG & API Routes di 5 proyek",
    icon: "nextjs",
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    level: "Core Stack",
    usage: "Strict mode penuh di frontend & backend",
    icon: "typescript",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    level: "Core Stack",
    usage: "Token desain & UI sistem multi-brand",
    icon: "tailwind",
  },
  {
    id: "nodejs",
    name: "Node.js",
    category: "Backend",
    level: "Core Stack",
    usage: "BFF agregasi, WebSocket & REST services",
    icon: "nodejs",
  },
  {
    id: "postgresql",
    name: "PostgreSQL",
    category: "Backend",
    level: "Proficient",
    usage: "Desain skema relasional & query terindeks",
    icon: "postgresql",
  },
  {
    id: "rest-auth",
    name: "REST API & Auth",
    category: "Backend",
    level: "Proficient",
    usage: "Validasi Zod, RBAC server-side & rate limit",
    icon: "api",
  },
  {
    id: "redis",
    name: "Redis",
    category: "Backend",
    level: "Familiar",
    usage: "Caching tarif & antrean sinkronisasi ringan",
    icon: "redis",
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    category: "Tools",
    level: "Core Stack",
    usage: "Code review, branching & GitHub Actions CI",
    icon: "git",
  },
  {
    id: "playwright",
    name: "Playwright",
    category: "Tools",
    level: "Proficient",
    usage: "Uji regresi E2E lintas desktop & mobile",
    icon: "playwright",
  },
  {
    id: "figma",
    name: "Figma",
    category: "Tools",
    level: "Proficient",
    usage: "Handoff desain, variables & audit kontras",
    icon: "figma",
  },
  {
    id: "docker-deploy",
    name: "Docker & Vercel",
    category: "Tools",
    level: "Familiar",
    usage: "Deployment CDN, environment & container dev",
    icon: "docker",
  },
];
