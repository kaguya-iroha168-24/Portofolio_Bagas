import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "@fontsource/plus-jakarta-sans/400.css";
import "@fontsource/plus-jakarta-sans/500.css";
import "@fontsource/plus-jakarta-sans/600.css";
import "@fontsource/plus-jakarta-sans/700.css";
import "@fontsource/plus-jakarta-sans/800.css";
import { candidateProfile } from "@content/profile";
import { AppProviders } from "@/components/providers/app-providers";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import "./globals.css";

const geistMono = localFont({
  src: "./fonts/GeistMono-latin-wght.woff2",
  weight: "100 900",
  variable: "--font-geist-mono",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050811",
};

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || candidateProfile.domain
  ),
  title: {
    default: `${candidateProfile.fullName} — Web Developer Portfolio`,
    template: `%s | ${candidateProfile.fullName}`,
  },
  description: candidateProfile.credibilityLine.id,
  keywords: [
    candidateProfile.fullName,
    "Web Developer",
    "Front-End Developer",
    "Full-Stack Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Portfolio",
  ],
  authors: [{ name: candidateProfile.fullName, url: candidateProfile.domain }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: `${candidateProfile.fullName} — Web Developer Portfolio`,
    description: candidateProfile.credibilityLine.id,
    siteName: `${candidateProfile.fullName} Portfolio`,
  },
  twitter: {
    card: "summary_large_image",
    title: `${candidateProfile.fullName} — Web Developer Portfolio`,
    description: candidateProfile.credibilityLine.id,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: candidateProfile.fullName,
    jobTitle: "Full-Stack & Front-End Web Developer",
    description: candidateProfile.credibilityLine.id,
    url: candidateProfile.domain,
    email: `mailto:${candidateProfile.email}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Jakarta",
      addressCountry: "ID",
    },
    sameAs: [candidateProfile.linkedinUrl, candidateProfile.githubUrl],
    knowsAbout: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "PostgreSQL",
      "Playwright",
      "Web Accessibility (WCAG 2.1 AA)",
    ],
  };

  return (
    <html lang="id" className={`dark ${geistMono.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#050811] text-[#F8FAFC] antialiased selection:bg-[#0EA5E9]/30 selection:text-[#F8FAFC]">
        <AppProviders initialLocale="id">
          <a
            href="#main-content"
            className="no-print sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[#0EA5E9] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#050811]"
          >
            Lewati ke konten utama
          </a>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
        </AppProviders>
      </body>
    </html>
  );
}
