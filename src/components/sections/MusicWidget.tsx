import { useState } from "react";
import { ArrowUpRight, Disc3, Music2 } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";

/**
 * Act 4B: Unified 2-Column Glass Music Showcase (Inspired by alfari.my.id & Upgraded)
 * - Left (5 cols): Live equalizer pill + bold 2-line display heading ("A little music." / "A lot of ideas.")
 *                  + personal narrative + sleek Spotify rotation button
 * - Right (7 cols): User's personal Spotify Playlist ("Chilling TimeeeeeE") at clean 352px height
 *                   inside an isolated stacking context (z-1 << Navbar z-50)
 */
export function MusicWidget() {
  const [loaded, setLoaded] = useState(false);
  const [embedError, setEmbedError] = useState(false);

  if (!PORTFOLIO_CONFIG.enableSpotifyWidget) return null;

  return (
    <section
      aria-labelledby="music-heading"
      className="bg-topo-dark relative py-20 lg:py-28"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-12">
        {/* Unified Sleek Dark Glass 2-Column Showcase Card */}
        <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-gradient-to-br from-[#0D1529]/95 via-[#090E1C]/95 to-[#060914]/95 p-6 shadow-[0_32px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl sm:p-10 lg:p-12">
          {/* Ambient Subtle Cobalt & Emerald Glow Orbs */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#2C67ED]/18 blur-[95px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -bottom-24 h-72 w-72 rounded-full bg-emerald-500/12 blur-[100px]"
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (5 cols): Editorial Copy + Equalizer Pill + Spotify CTA */}
            <div className="flex flex-col items-start lg:col-span-5">
              {/* Subtle Animated Equalizer Status Badge */}
              <div className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-300">
                <span className="flex h-3 items-end gap-[2px]" aria-hidden="true">
                  <span className="h-2 w-[2.5px] animate-pulse rounded-full bg-emerald-400" />
                  <span className="h-3 w-[2.5px] animate-pulse rounded-full bg-emerald-400 [animation-delay:160ms]" />
                  <span className="h-1.5 w-[2.5px] animate-pulse rounded-full bg-emerald-400 [animation-delay:320ms]" />
                </span>
                <span>Now in Rotation</span>
              </div>

              <h2
                id="music-heading"
                className="mt-6 text-[clamp(2.1rem,3.8vw,3.15rem)] leading-[1.06] font-extrabold tracking-[-0.03em]"
              >
                <span className="block text-white">A little music.</span>
                <span className="block bg-gradient-to-r from-[#2C67ED] via-[#3B82F6] to-[#60A5FA] bg-clip-text text-transparent">
                  A lot of{" "}
                  <span className="font-editorial-serif font-normal text-[#60A5FA]">
                    ideas.
                  </span>
                </span>
              </h2>

              <p className="mt-5 text-sm leading-relaxed text-[#94A3B8] sm:text-base">
                Musik yang menemani proses saya mengubah ide acak menjadi produk web nyata.
                Intip playlist harian yang paling sering saya putar saat ngoding dan merancang
                antarmuka.
              </p>

              <a
                href={PORTFOLIO_CONFIG.owner.spotifyPlaylistOpenUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[46px] items-center gap-2.5 rounded-full border border-[#2C67ED]/40 bg-[#0B142B]/90 px-5 py-2.5 text-xs font-semibold text-white shadow-[0_0_24px_rgba(44,103,237,0.2)] transition-all hover:-translate-y-0.5 hover:border-emerald-400/70 hover:bg-emerald-500/15 hover:text-emerald-200"
              >
                <Music2 className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
                <span>Daily Rotation di Spotify</span>
                <ArrowUpRight className="h-4 w-4 text-[#60A5FA]" aria-hidden="true" />
              </a>
            </div>

            {/* Right Column (7 cols): Isolated Stacking Context Spotify Embed (z-1 << Navbar z-50) */}
            <div className="lg:col-span-7">
              <div
                data-testid="spotify-widget-wrapper"
                style={{ isolation: "isolate" }}
                className="relative z-[1] overflow-hidden rounded-2xl border border-white/12 bg-[#050812] p-2 shadow-2xl"
              >
                {!embedError ? (
                  <div className="relative h-[352px] w-full overflow-hidden rounded-xl bg-[#050510]">
                    {!loaded ? (
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 flex flex-col gap-4 bg-[#0B1120] p-6"
                      >
                        <div className="flex items-center gap-4">
                          <div className="h-24 w-24 shrink-0 animate-pulse rounded-xl bg-white/10" />
                          <div className="flex-1 space-y-2.5">
                            <div className="h-5 w-48 animate-pulse rounded bg-white/15" />
                            <div className="h-3.5 w-36 animate-pulse rounded bg-white/10" />
                          </div>
                        </div>
                        <div className="space-y-3 pt-2">
                          {[1, 2, 3, 4].map((row) => (
                            <div
                              key={row}
                              className="h-9 w-full animate-pulse rounded-lg bg-white/[0.06]"
                            />
                          ))}
                        </div>
                      </div>
                    ) : null}

                    <iframe
                      title="Spotify Personal Playlist — Chilling TimeeeeeE"
                      src={PORTFOLIO_CONFIG.owner.spotifyPlaylistEmbedUrl}
                      width="100%"
                      height="352"
                      loading="lazy"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      onLoad={() => setLoaded(true)}
                      onError={() => setEmbedError(true)}
                      className="relative z-[1] h-[352px] w-full rounded-xl border-0"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-4 rounded-xl bg-[#050510] p-6">
                    <div className="flex items-center gap-4">
                      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                        <Disc3 className="h-7 w-7" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="font-bold text-white">Chilling TimeeeeeE</p>
                        <p className="text-xs text-[#94A3B8]">
                          Buka langsung playlist Spotify pribadi di tab baru.
                        </p>
                      </div>
                    </div>
                    <a
                      href={PORTFOLIO_CONFIG.owner.spotifyPlaylistOpenUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full bg-emerald-500 px-4 py-2 text-xs font-bold text-[#050510]"
                    >
                      Buka Spotify
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
