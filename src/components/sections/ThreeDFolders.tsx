import { useState } from "react";
import { Award, FolderKanban, Medal } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { LightboxItem } from "@/components/ui/ModalLightbox";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

export type PortfolioTabKey = "projects" | "certificates" | "awards" | "tech";

interface ThreeDFoldersProps {
  onSelectTab: (tab: PortfolioTabKey) => void;
  onOpenLightbox: (item: LightboxItem) => void;
}

interface FolderConfig {
  id: PortfolioTabKey;
  label: string;
  count: number;
  subtitle: string;
  accent: string;
  icon: typeof FolderKanban;
  previews: Array<{
    title: string;
    subtitle: string;
    badge: string;
    imageUrl: string;
  }>;
}

/**
 * Act 4A: Interactive 3D Glassmorphism Folders (.gf-root) — Fixed & Upgraded
 * - Closed state: all 3 cards neatly tucked inside pocket (ZERO side overflow!)
 * - Hover / Open: acrylic front flap hinges open & 3 cards fan into symmetrical 3-card arc
 */
export function ThreeDFolders({ onSelectTab, onOpenLightbox }: ThreeDFoldersProps) {
  const reduced = useReducedMotionPref();
  const [openFolderId, setOpenFolderId] = useState<string | null>(null);

  const certificates = PORTFOLIO_CONFIG.credentials.filter((c) => c.type === "certificate");
  const awards = PORTFOLIO_CONFIG.credentials.filter((c) => c.type === "award");

  const folders: FolderConfig[] = [
    {
      id: "projects",
      label: "Projects",
      count: PORTFOLIO_CONFIG.projects.length,
      subtitle: "Web SaaS, UI/UX & 3D",
      accent: "#38BDF8",
      icon: FolderKanban,
      previews: PORTFOLIO_CONFIG.projects.slice(0, 3).map((p) => ({
        title: p.title,
        subtitle: `${p.role} · ${p.year}`,
        badge: p.categoryLabel,
        imageUrl: p.thumbnailUrl,
      })),
    },
    {
      id: "certificates",
      label: "Certificates",
      count: certificates.length,
      subtitle: "Meta, Google, AWS & Dicoding",
      accent: "#A855F7",
      icon: Medal,
      previews: certificates.slice(0, 3).map((c) => ({
        title: c.title,
        subtitle: `${c.issuer} · ${c.issuedDate}`,
        badge: c.badgeLabel,
        imageUrl: c.imageUrl,
      })),
    },
    {
      id: "awards",
      label: "Awards",
      count: awards.length,
      subtitle: "GEMASTIK & National Hackathon",
      accent: "#F59E0B",
      icon: Award,
      previews: awards.slice(0, 3).map((a) => ({
        title: a.title,
        subtitle: `${a.issuer} · ${a.issuedDate}`,
        badge: a.badgeLabel,
        imageUrl: a.imageUrl,
      })),
    },
  ];

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced) return;
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    el.style.setProperty("--gf-rx", `${rx.toFixed(2)}deg`);
    el.style.setProperty("--gf-ry", `${ry.toFixed(2)}deg`);
  };

  const handlePointerLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty("--gf-rx", "0deg");
    e.currentTarget.style.setProperty("--gf-ry", "0deg");
  };

  return (
    <section
      aria-labelledby="folders-heading"
      className="bg-topo-dark relative overflow-x-clip py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#60A5FA]">
            INTERACTIVE ARCHIVE
          </span>
          <h2
            id="folders-heading"
            className="mt-3 text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.1] font-extrabold tracking-tight text-white"
          >
            Explore{" "}
            <span className="font-editorial-serif font-normal text-[#60A5FA]">
              3D Glass Folders
            </span>
          </h2>
          <p className="mt-3 text-sm text-[#94A3B8] sm:text-base">
            Arahkan kursor pada folder untuk membuka kipas 3 kartu pratinjau secara rapi,
            klik kartu untuk lightbox, atau klik &ldquo;Buka&rdquo; untuk lompat ke hub.
          </p>
        </div>

        {/* Generous top room so the fanned 3-card arc never collides with heading */}
        <div className="mt-24 grid grid-cols-1 gap-x-10 gap-y-24 pt-12 md:grid-cols-3">
          {folders.map((folder) => {
            const Icon = folder.icon;
            const isOpen = openFolderId === folder.id;
            return (
              <div key={folder.id} className="gf-stage">
                <div
                  data-testid={`glass-folder-${folder.id}`}
                  data-open={isOpen ? "true" : "false"}
                  onPointerMove={handlePointerMove}
                  onPointerLeave={handlePointerLeave}
                  className="gf-root"
                >
                  <div className="gf-backplate px-5 pt-6 pb-5">
                    <div aria-hidden="true" className="gf-tab" />

                    {/* Symmetrical 3-Card Fanned Stack */}
                    <div className="gf-cards-pocket">
                      {folder.previews.map((item, idx) => (
                        <button
                          key={item.title}
                          type="button"
                          data-slot={idx}
                          onClick={(e) => {
                            e.stopPropagation();
                            onOpenLightbox({
                              title: item.title,
                              subtitle: item.subtitle,
                              badge: item.badge,
                              imageUrl: item.imageUrl,
                            });
                          }}
                          aria-label={`Pratinjau cepat ${item.title}`}
                          className="gf-mini-card group/card focus-visible:outline-none"
                        >
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            loading="lazy"
                            className="h-full w-full object-cover"
                          />
                          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#050510]/95 via-[#050510]/60 to-transparent px-2.5 py-2 text-left">
                            <p className="truncate font-mono text-[9px] font-semibold text-[#60A5FA]">
                              {item.badge}
                            </p>
                            <p className="truncate text-[10px] font-bold text-white">
                              {item.title}
                            </p>
                          </div>
                        </button>
                      ))}
                    </div>

                    {/* Translucent Acrylic Front Flap */}
                    <div className="gf-front-pocket p-5">
                      <div className="flex items-start justify-between">
                        <span
                          style={{
                            backgroundColor: `${folder.accent}20`,
                            color: folder.accent,
                            borderColor: `${folder.accent}45`,
                          }}
                          className="grid h-10 w-10 place-items-center rounded-xl border"
                        >
                          <Icon className="h-5 w-5" aria-hidden="true" />
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setOpenFolderId((prev) =>
                              prev === folder.id ? null : folder.id
                            )
                          }
                          aria-expanded={isOpen}
                          aria-label={`Buka atau tutup kipas folder ${folder.label}`}
                          className="inline-flex min-h-[34px] items-center rounded-full border border-white/20 bg-white/10 px-3 font-mono text-xs font-bold tracking-widest text-white transition-colors hover:bg-[#2C67ED]"
                        >
                          •••
                        </button>
                      </div>

                      <div className="mt-8 flex items-end justify-between gap-2">
                        <div>
                          <p className="font-mono text-3xl font-bold tracking-tight text-white">
                            0{folder.count}
                          </p>
                          <h3 className="text-lg font-bold tracking-tight text-white">
                            {folder.label}
                          </h3>
                          <p className="text-xs text-slate-300">{folder.subtitle}</p>
                        </div>

                        <button
                          type="button"
                          onClick={() => {
                            onSelectTab(folder.id);
                            document
                              .getElementById("portfolio")
                              ?.scrollIntoView({ behavior: "smooth" });
                          }}
                          className="inline-flex min-h-[38px] items-center rounded-full bg-[#2C67ED] px-4 py-1.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(44,103,237,0.4)] transition-colors hover:bg-[#1D4ED8]"
                        >
                          Buka →
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
