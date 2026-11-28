import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { StatsArch } from "@/components/sections/StatsArch";
import { TimelineExperience } from "@/components/sections/TimelineExperience";
import { SkillsMatrix } from "@/components/sections/SkillsMatrix";
import { ThreeDFolders, type PortfolioTabKey } from "@/components/sections/ThreeDFolders";
import { MusicWidget } from "@/components/sections/MusicWidget";
import { PortalTransition } from "@/components/sections/PortalTransition";
import { HorizontalGallery } from "@/components/sections/HorizontalGallery";
import { PhotoCluster3D } from "@/components/sections/PhotoCluster3D";
import { DisciplineCards } from "@/components/sections/DisciplineCards";
import { PortfolioTabs } from "@/components/sections/PortfolioTabs";
import { FaqSection } from "@/components/sections/FaqSection";
import { ContactGuestbook } from "@/components/sections/ContactGuestbook";
import { ModalLightbox, type LightboxItem } from "@/components/ui/ModalLightbox";
import { CvModal } from "@/components/ui/CvModal";

/**
 * Main Landing Page — Orchestrates Acts 1 through 7 (PRDPortofolio.md §3.1)
 */
export function HomePage() {
  const location = useLocation();
  const [activePortfolioTab, setActivePortfolioTab] =
    useState<PortfolioTabKey>("projects");
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);
  const [cvOpen, setCvOpen] = useState(false);

  // Dynamic document title & hash scroll support
  useEffect(() => {
    document.title = `${PORTFOLIO_CONFIG.owner.fullName} — Full-Stack Web Developer & UI/UX Designer`;
    if (location.hash) {
      const id = location.hash.replace("#", "");
      window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
      }, 80);
    }
  }, [location.hash]);

  return (
    <main id="main-content" className="relative z-10">
      {/* Dark Cosmic & Dark Topographic Acts (1–4) */}
      <HeroSection />
      <AboutSection onOpenCv={() => setCvOpen(true)} />
      <StatsArch />
      <TimelineExperience />
      <SkillsMatrix />
      <ThreeDFolders
        onSelectTab={(tab) => setActivePortfolioTab(tab)}
        onOpenLightbox={(item) => setLightboxItem(item)}
      />
      <MusicWidget />

      {/* Scroll-Driven Portal Transition (Dark #030712 -> Light #FAFAFA) */}
      <PortalTransition />

      {/* Post-Portal Light Topographic Editorial Zone (triggers Navbar Dark -> Light Morph) */}
      <div
        id="light-zone-root"
        className={
          PORTFOLIO_CONFIG.enableLightPortal
            ? "bg-topo-light text-zinc-950"
            : "bg-topo-dark text-white"
        }
      >
        <HorizontalGallery />
        <PhotoCluster3D onOpenLightbox={(item) => setLightboxItem(item)} />
        <DisciplineCards />
        <PortfolioTabs
          activeTab={activePortfolioTab}
          onChangeTab={setActivePortfolioTab}
          onOpenLightbox={(item) => setLightboxItem(item)}
        />
        <FaqSection />
        <ContactGuestbook />
      </div>

      {/* Portaled Modals (z-[70]) */}
      <ModalLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </main>
  );
}
