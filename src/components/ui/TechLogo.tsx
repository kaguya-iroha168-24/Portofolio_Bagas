import { cn } from "@/lib/cn";

export interface TechLogoProps {
  name: string;
  className?: string;
}

/**
 * Official Multicolor Vector Brand Logos for every Tech Stack / Tool item
 * Replaces text abbreviations ("Fg", "Sb", "Re", "TS") across Marquee, Cards & Tech Stack Grid.
 */
export function TechLogo({ name, className }: TechLogoProps) {
  const key = name.toLowerCase().replace(/[^a-z0-9]/g, "");
  const cls = cn("h-6 w-6 shrink-0", className);

  // React
  if (key.includes("react")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <circle cx="16" cy="16" r="2.7" fill="#61DAFB" />
        <ellipse cx="16" cy="16" rx="12.5" ry="4.8" stroke="#61DAFB" strokeWidth="1.6" />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          stroke="#61DAFB"
          strokeWidth="1.6"
          transform="rotate(60 16 16)"
        />
        <ellipse
          cx="16"
          cy="16"
          rx="12.5"
          ry="4.8"
          stroke="#61DAFB"
          strokeWidth="1.6"
          transform="rotate(120 16 16)"
        />
      </svg>
    );
  }

  // TypeScript
  if (key.includes("typescript") || key === "ts") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <rect x="2" y="2" width="28" height="28" rx="5" fill="#3178C6" />
        <path
          d="M17.8 16.4H13.9V25.5H11.3V16.4H7.4V14.2H17.8V16.4ZM26.6 22.3C26.6 24.4 25 25.8 22.2 25.8C20.5 25.8 19.1 25.3 18.2 24.5V22.1C19.2 23 20.6 23.6 22 23.6C23.3 23.6 24 23.1 24 22.4C24 21.7 23.4 21.3 21.8 20.8C19.4 20 18.2 19 18.2 17.2C18.2 15.2 19.8 13.9 22.4 13.9C23.8 13.9 25 14.3 25.9 14.9V17.2C25 16.5 23.9 16.1 22.6 16.1C21.4 16.1 20.8 16.5 20.8 17.1C20.8 17.8 21.4 18.2 23.1 18.7C25.5 19.5 26.6 20.5 26.6 22.3Z"
          fill="#FFFFFF"
        />
      </svg>
    );
  }

  // Next.js
  if (key.includes("next")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <circle cx="16" cy="16" r="14" fill="#09090B" stroke="#E2E8F0" strokeWidth="1.2" />
        <path
          d="M11.6 22.5V9.8L23.5 25.2"
          stroke="#FFFFFF"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M20.8 9.8V18.4" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    );
  }

  // Vite
  if (key.includes("vite")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <defs>
          <linearGradient id="vite-bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#41D1FF" />
            <stop offset="100%" stopColor="#BD34FE" />
          </linearGradient>
          <linearGradient id="vite-bolt" x1="0" y1="0" x2="0.4" y2="1">
            <stop offset="0%" stopColor="#FFEA83" />
            <stop offset="100%" stopColor="#FFA800" />
          </linearGradient>
        </defs>
        <path d="M28.6 6.2L16.7 27.6C16.4 28.1 15.6 28.1 15.3 27.6L3.4 6.2C3 5.5 3.6 4.7 4.4 4.9L16 7L27.6 4.9C28.4 4.7 29 5.5 28.6 6.2Z" fill="url(#vite-bg)" />
        <path d="M21.4 3.5L12.6 5.2L11.2 14.5L15.1 13.6L14.2 21.4L22.3 10.6L17.9 11.4L21.4 3.5Z" fill="url(#vite-bolt)" />
      </svg>
    );
  }

  // Tailwind CSS
  if (key.includes("tailwind") || key === "tw") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M16 8.5C12.2 8.5 9.8 10.4 8.9 14.2C10.3 12.3 11.9 11.6 13.8 12.1C14.9 12.4 15.6 13.2 16.5 14C17.8 15.4 19.4 17 22.8 17C26.6 17 29 15.1 29.9 11.3C28.5 13.2 26.9 13.9 25 13.4C23.9 13.1 23.2 12.3 22.3 11.5C21 10.1 19.4 8.5 16 8.5ZM9.2 17C5.4 17 3 18.9 2.1 22.7C3.5 20.8 5.1 20.1 7 20.6C8.1 20.9 8.8 21.7 9.7 22.5C11 23.9 12.6 25.5 16 25.5C19.8 25.5 22.2 23.6 23.1 19.8C21.7 21.7 20.1 22.4 18.2 21.9C17.1 21.6 16.4 20.8 15.5 20C14.2 18.6 12.6 17 9.2 17Z"
          fill="#38BDF8"
        />
      </svg>
    );
  }

  // Figma (Authentic 5-part multicolor Figma vector)
  if (key.includes("figma")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path d="M12.2 29C14.4 29 16.2 27.2 16.2 25V21H12.2C10 21 8.2 22.8 8.2 25C8.2 27.2 10 29 12.2 29Z" fill="#0ACF83" />
        <path d="M8.2 17C8.2 14.8 10 13 12.2 13H16.2V21H12.2C10 21 8.2 19.2 8.2 17Z" fill="#A259FF" />
        <path d="M8.2 9C8.2 6.8 10 5 12.2 5H16.2V13H12.2C10 13 8.2 11.2 8.2 9Z" fill="#F24E1E" />
        <path d="M16.2 5H20.2C22.4 5 24.2 6.8 24.2 9C24.2 11.2 22.4 13 20.2 13H16.2V5Z" fill="#FF7262" />
        <circle cx="20.2" cy="17" r="4" fill="#1ABCFE" />
      </svg>
    );
  }

  // Three.js (Authentic geometric wireframe triangle mesh)
  if (key.includes("three") || key === "3d") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M5 6L27 12.2L10.8 27.5L5 6Z"
          stroke="#818CF8"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M16 9.1L18.9 19.8L7.9 16.7L16 9.1Z"
          stroke="#C7D2FE"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
        <path
          d="M16 9.1L13.5 18.2L21.5 16L16 9.1Z"
          fill="#6366F1"
          fillOpacity="0.35"
        />
      </svg>
    );
  }

  // GSAP (GreenSock leaf/bolt emblem)
  if (key.includes("gsap")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <circle cx="16" cy="16" r="13.5" fill="#0AE448" fillOpacity="0.14" stroke="#0AE448" strokeWidth="1.6" />
        <path
          d="M21.8 11.4C20.2 9.8 18.1 9 15.8 9C11.4 9 8.2 12.2 8.2 16.2C8.2 20.3 11.3 23.2 15.6 23.2C19.7 23.2 22.6 20.6 22.8 16.4H16.2V18.8H19.8C19.3 20.1 17.8 20.9 15.8 20.9C13 20.9 10.9 18.9 10.9 16.2C10.9 13.4 13 11.4 15.9 11.4C17.5 11.4 18.9 12 20 13.1L21.8 11.4Z"
          fill="#0AE448"
        />
      </svg>
    );
  }

  // Framer Motion
  if (key.includes("framer") || key === "fm") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path d="M6 5H26V12.5H16L6 5Z" fill="#0055FF" />
        <path d="M6 12.5H16L26 20H6V12.5Z" fill="#A855F7" />
        <path d="M6 20H16V27.5L6 20Z" fill="#EC4899" />
      </svg>
    );
  }

  // Node.js (Authentic green hexagon)
  if (key.includes("node")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M16 3L27.5 9.6V22.4L16 29L4.5 22.4V9.6L16 3Z"
          fill="#539E43"
          fillOpacity="0.18"
          stroke="#539E43"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M16 9.5L22 13V19.6L16 23L10 19.6V13L16 9.5Z"
          fill="#68A063"
        />
      </svg>
    );
  }

  // Supabase (Authentic green lightning bolt)
  if (key.includes("supabase") || key === "sb") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M18.4 28.4C17.7 29.3 16.2 28.8 16.2 27.6V18.2H26.4C27.9 18.2 28.7 19.9 27.7 21.1L18.4 28.4Z"
          fill="#3ECF8E"
        />
        <path
          d="M13.6 3.6C14.3 2.7 15.8 3.2 15.8 4.4V13.8H5.6C4.1 13.8 3.3 12.1 4.3 10.9L13.6 3.6Z"
          fill="#3ECF8E"
          fillOpacity="0.72"
        />
      </svg>
    );
  }

  // PostgreSQL (Authentic blue elephant silhouette)
  if (key.includes("postgres") || key === "pg") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M22.2 6.5C19.6 5 16.4 5.5 14.8 6.4C13.2 5.5 10.2 5 7.8 6.5C5.2 8.2 4.8 12.4 5.8 16.2C6.8 19.8 9.2 21.4 11.4 21.2C11.9 21.1 12.4 21 12.8 20.8V24.6C12.8 26.2 14.1 27.5 15.7 27.5C17.4 27.5 18.6 26.2 18.6 24.4V20.5C21.4 21.2 24.5 19.5 25.8 15.8C27 12.2 25.4 8.3 22.2 6.5Z"
          fill="#336791"
          stroke="#60A5FA"
          strokeWidth="1.4"
        />
        <circle cx="12.2" cy="12.6" r="1.2" fill="#FFFFFF" />
        <circle cx="19.6" cy="12.6" r="1.2" fill="#FFFFFF" />
        <path d="M15.8 14.5V22.8C15.8 24.1 16.8 24.8 18 24.2" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    );
  }

  // Redis (Authentic crimson layered cube)
  if (key.includes("redis")) {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path d="M16 25.5L5 20.5V16.8L16 21.8L27 16.8V20.5L16 25.5Z" fill="#991B1B" />
        <path d="M16 21.2L5 16.2V12.5L16 17.5L27 12.5V16.2L16 21.2Z" fill="#DC2626" />
        <path d="M16 16.8L5 11.8L16 6.8L27 11.8L16 16.8Z" fill="#EF4444" />
        <polygon points="16,9.4 17.2,11.6 19.6,11.8 17.7,13.2 18.2,15.3 16,14.1 13.8,15.3 14.3,13.2 12.4,11.8 14.8,11.6" fill="#FFFFFF" />
      </svg>
    );
  }

  // Playwright (Authentic green & red theater masks)
  if (key.includes("playwright") || key === "pw") {
    return (
      <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
        <path
          d="M4.5 11.5C4.5 11.5 9.2 10.2 14.5 12.4C13.8 18.6 10.6 22.8 6.8 21.6C3.6 20.5 3.6 15.2 4.5 11.5Z"
          fill="#E2574C"
        />
        <path
          d="M11.6 10.2C11.6 10.2 18.5 7.2 26.8 9.2C27.8 18.6 23.4 25.2 17.4 24.4C11.8 23.6 10.6 16.6 11.6 10.2Z"
          fill="#2EAD33"
        />
        <circle cx="16.4" cy="14.5" r="1.4" fill="#050510" />
        <circle cx="22.4" cy="13.8" r="1.4" fill="#050510" />
        <path d="M15.8 18.2C17.4 20.4 21.4 20.2 22.8 17.6" stroke="#050510" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  // Fallback geometric node icon
  return (
    <svg viewBox="0 0 32 32" fill="none" className={cls} aria-hidden="true">
      <rect x="4" y="4" width="24" height="24" rx="8" fill="#2C67ED" fillOpacity="0.18" stroke="#60A5FA" strokeWidth="1.6" />
      <circle cx="16" cy="16" r="4.5" fill="#60A5FA" />
    </svg>
  );
}
