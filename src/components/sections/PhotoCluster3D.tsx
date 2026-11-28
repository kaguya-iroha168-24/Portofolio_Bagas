import { motion } from "framer-motion";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import type { LightboxItem } from "@/components/ui/ModalLightbox";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

const CLUSTER_ROTATIONS = [-4, 3, -2.5, 4.5, -3.5, 2.5];

interface PhotoCluster3DProps {
  onOpenLightbox: (item: LightboxItem) => void;
}

/**
 * Act 5A: Restored Tilted 3D Photo Cluster (User-preferred playful tilted scatter + new typography)
 */
export function PhotoCluster3D({ onOpenLightbox }: PhotoCluster3DProps) {
  const reduced = useReducedMotionPref();

  return (
    <section
      aria-labelledby="photo-cluster-heading"
      className="relative overflow-x-clip py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-2xl text-center">
          <span className="font-mono text-xs font-semibold uppercase tracking-[0.24em] text-[#2C67ED]">
            MOMENTS &amp; DOCUMENTATION
          </span>
          <h2
            id="photo-cluster-heading"
            className="mt-2 text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.1] font-extrabold tracking-tight text-zinc-950"
          >
            Behind the Build —{" "}
            <span className="font-editorial-serif font-normal text-[#2C67ED]">
              3D Photo Cluster
            </span>
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-600 sm:text-base">
            Kilasan sesi demo day, workshop sistem desain, hackathon, dan kolaborasi tim.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 [perspective:1200px] sm:grid-cols-2 lg:grid-cols-3">
          {PORTFOLIO_CONFIG.galleryPhotos.map((photo, idx) => {
            const rot = reduced
              ? 0
              : (CLUSTER_ROTATIONS[idx % CLUSTER_ROTATIONS.length] ?? 0);
            return (
              <motion.button
                key={photo.id}
                type="button"
                initial={reduced ? false : { opacity: 0, y: 28, rotate: rot * 1.35 }}
                whileInView={{ opacity: 1, y: 0, rotate: rot }}
                whileHover={reduced ? undefined : { scale: 1.04, rotate: 0, y: -8 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                onClick={() =>
                  onOpenLightbox({
                    title: photo.caption,
                    badge: photo.tag,
                    imageUrl: photo.imageUrl,
                  })
                }
                className="group overflow-hidden rounded-3xl border border-zinc-200 bg-white p-2.5 text-left shadow-[0_18px_40px_-14px_rgba(9,9,11,0.16)] transition-shadow hover:border-[#2C67ED]/50 hover:shadow-[0_28px_60px_-12px_rgba(44,103,237,0.28)]"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#050510]">
                  <img
                    src={photo.imageUrl}
                    alt={photo.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pt-3 pb-1">
                  <p className="font-mono text-[11px] font-semibold text-[#2C67ED]">
                    {photo.tag}
                  </p>
                  <p className="mt-0.5 font-display text-base leading-snug font-bold tracking-tight text-zinc-950">
                    {photo.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
