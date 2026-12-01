import React, { Component, useEffect, useState } from "react";
import QRCode from "qrcode";
import { RotateCw } from "lucide-react";
import { PORTFOLIO_CONFIG } from "@/config/portfolio.config";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";
import ReactBitsLanyard from "./ReactBitsLanyard";

export interface Lanyard3DCanvasProps {
  /**
   * "full-bleed": Spans entire Hero section (top: 0 -> bottom: 0, full width 100%)
   *   so the lanyard strap hangs from the very top edge and the card swings freely across
   *   the whole Hero viewport with ZERO edge clipping (alfari.my.id style).
   * "inline": Compact stacked card stage for mobile/tablet screens (< 1024px).
   */
  layoutMode?: "full-bleed" | "inline";
}

/**
 * Generates High-Craft Editorial Press-Pass Textures (1024x1440) inspired by alfari.my.id
 * - Front: Warm architectural cream grid paper (#EAE7DF) + bold DEVELOPER masthead +
 *          studio portrait + crisp nameplate ("BAGAS SEPTIO RAMADHANI") + navy PORTFOLIO footer
 * - Back: Matching editorial pass with giant high-contrast scannable QR Code
 * - Strap: Sleek matte black woven ribbon with crisp vertical white "Bagas Septio Ramadhani" print
 */
function useEditorialPassAssets() {
  const [frontUrl, setFrontUrl] = useState<string>("");
  const [backUrl, setBackUrl] = useState<string>("");
  const [strapUrl, setStrapUrl] = useState<string>("");
  const [qrOnlyUrl, setQrOnlyUrl] = useState<string>("");

  useEffect(() => {
    let active = true;
    const ownerName = PORTFOLIO_CONFIG.owner.fullName;
    const ownerUpper = ownerName.toUpperCase();

    // 1. Matte Black Vertical Woven Lanyard Strap Texture (alfari.my.id style)
    // ReactBits paintStrap() takes a HORIZONTAL strip (width > height) and
    // rotates it 90° clockwise onto the vertical cloth band automatically!
    const buildStrap = () => {
      const c = document.createElement("canvas");
      c.width = 860;
      c.height = 192;
      const ctx = c.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#12151C";
      ctx.fillRect(0, 0, 860, 192);

      // Subtle horizontal woven edge borders (become left/right ribbon edges after 90° rotate)
      ctx.fillStyle = "rgba(255, 255, 255, 0.14)";
      ctx.fillRect(0, 12, 860, 3);
      ctx.fillRect(0, 177, 860, 3);

      // Circular monogram icon on left
      ctx.beginPath();
      ctx.arc(82, 96, 32, 0, Math.PI * 2);
      ctx.strokeStyle = "#F8FAFC";
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "800 34px 'Bricolage Grotesque', system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("B", 82, 98);

      // Bold crisp vertical brand name along woven ribbon
      ctx.fillStyle = "#F8FAFC";
      ctx.font = "700 44px 'Bricolage Grotesque', system-ui, sans-serif";
      ctx.textAlign = "left";
      ctx.fillText(ownerName, 134, 99, 690);

      if (active) setStrapUrl(c.toDataURL("image/png"));
    };

    // 2. Editorial Magazine Press-Pass Front Artwork (1024x1440)
    const buildFront = () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 1440;
      const ctx = c.getContext("2d");
      if (!ctx) return;

      const draw = (img?: HTMLImageElement) => {
        // Dark outer lanyard sleeve border
        ctx.fillStyle = "#0A0D14";
        ctx.fillRect(0, 0, 1024, 1440);

        // Warm Editorial Architectural Cream Card Inner Sheet
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(42, 42, 940, 1356, 48);
        ctx.clip();

        ctx.fillStyle = "#EAE7DF";
        ctx.fillRect(42, 42, 940, 1356);

        // Subtle architectural engineering grid lines
        ctx.strokeStyle = "rgba(15, 23, 42, 0.08)";
        ctx.lineWidth = 2;
        for (let x = 42; x < 982; x += 64) {
          ctx.beginPath();
          ctx.moveTo(x, 42);
          ctx.lineTo(x, 1398);
          ctx.stroke();
        }
        for (let y = 42; y < 1398; y += 64) {
          ctx.beginPath();
          ctx.moveTo(42, y);
          ctx.lineTo(982, y);
          ctx.stroke();
        }

        // Top-left role dark pill ("FULL-STACK")
        ctx.fillStyle = "#12141A";
        ctx.beginPath();
        ctx.roundRect(88, 126, 250, 56, 10);
        ctx.fill();
        ctx.fillStyle = "#F8FAFC";
        ctx.font = "800 28px 'IBM Plex Mono', monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("FULL-STACK", 213, 155);

        // Top-right institute / status stamp
        ctx.textAlign = "right";
        ctx.fillStyle = "#12141A";
        ctx.font = "800 24px 'IBM Plex Mono', monospace";
        ctx.fillText("USTB · MEDAN", 928, 142);
        ctx.fillStyle = "#DC2F17";
        ctx.font = "700 20px 'IBM Plex Mono', monospace";
        ctx.fillText("● AVAILABLE 2026", 928, 174);

        // Giant Bold Condensed Editorial Masthead ("DEVELOPER")
        ctx.textAlign = "center";
        ctx.fillStyle = "#12141A";
        ctx.font = "800 144px 'Bricolage Grotesque', system-ui, sans-serif";
        ctx.fillText("DEVELOPER", 512, 294);

        // Vermilion-to-charcoal editorial backing panel harmonized with artwork
        const accentGrad = ctx.createLinearGradient(88, 410, 620, 1020);
        accentGrad.addColorStop(0, "#DC2F17");
        accentGrad.addColorStop(0.55, "#7F1D1D");
        accentGrad.addColorStop(1, "#12141A");
        ctx.fillStyle = accentGrad;
        ctx.beginPath();
        ctx.roundRect(88, 392, 680, 740, 28);
        ctx.fill();

        // Subtle topographic arcs inside portrait backing
        ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
        ctx.lineWidth = 3;
        for (let r = 120; r <= 420; r += 75) {
          ctx.beginPath();
          ctx.arc(240, 640, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Right-side vertical editorial text ("WEB & UI/UX")
        ctx.save();
        ctx.translate(888, 760);
        ctx.rotate(-Math.PI / 2);
        ctx.fillStyle = "#12141A";
        ctx.font = "800 72px 'Bricolage Grotesque', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText("WEB & UI/UX", 0, 0);
        ctx.restore();

        // Crisp Center Illustration / Portrait (top-aligned cover fit so heads & details stay uncropped)
        ctx.save();
        ctx.beginPath();
        ctx.roundRect(114, 366, 650, 770, 26);
        ctx.clip();
        ctx.fillStyle = "#DC2F17";
        ctx.fillRect(114, 366, 650, 770);
        if (img) {
          const aspect = img.width / (img.height || 1);
          const targetW = 650;
          const targetH = 770;
          let drawW = targetW;
          let drawH = targetW / aspect;
          if (drawH < targetH) {
            drawH = targetH;
            drawW = targetH * aspect;
          }
          ctx.drawImage(img, 114 + (targetW - drawW) / 2, 366, drawW, drawH);
        }
        ctx.restore();

        // Crisp dark editorial border around portrait
        ctx.strokeStyle = "#12141A";
        ctx.lineWidth = 5;
        ctx.beginPath();
        ctx.roundRect(114, 366, 650, 770, 26);
        ctx.stroke();

        // Crisp White Nameplate Bar across lower portrait ("BAGAS SEPTIO RAMADHANI")
        ctx.fillStyle = "#F8FAFC";
        ctx.shadowColor = "rgba(15, 23, 42, 0.34)";
        ctx.shadowBlur = 24;
        ctx.shadowOffsetY = 10;
        ctx.beginPath();
        ctx.roundRect(128, 1032, 622, 76, 12);
        ctx.fill();
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;

        ctx.fillStyle = "#12141A";
        ctx.font = "800 35px 'Bricolage Grotesque', system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ownerUpper, 439, 1072, 586);

        // Deep Obsidian Bottom Footer Bar ("PORTFOLIO" + tagline)
        ctx.fillStyle = "#12141A";
        ctx.fillRect(42, 1170, 940, 228);

        // Vermilion top accent divider matching artwork background
        ctx.fillStyle = "#DC2F17";
        ctx.fillRect(42, 1170, 940, 8);

        ctx.textAlign = "left";
        ctx.fillStyle = "#F8FAFC";
        ctx.font = "800 66px 'Bricolage Grotesque', system-ui, sans-serif";
        ctx.fillText("PORTFOLIO", 92, 1278);

        ctx.textAlign = "right";
        ctx.fillStyle = "#CBD5E1";
        ctx.font = "500 24px 'IBM Plex Mono', monospace";
        ctx.fillText("Build fast.", 928, 1256);
        ctx.fillStyle = "#F59E0B";
        ctx.fillText("Design with care.", 928, 1294);

        ctx.fillStyle = "#64748B";
        ctx.font = "500 20px 'IBM Plex Mono', monospace";
        ctx.textAlign = "left";
        ctx.fillText(">_ Bright.NICE", 92, 1344);
        ctx.textAlign = "right";
        ctx.fillText("CLICK TO FLIP QR ↻", 928, 1344);

        ctx.restore();

        if (active) setFrontUrl(c.toDataURL("image/png"));
      };

      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => draw(img);
      img.onerror = () => draw();
      img.src = PORTFOLIO_CONFIG.owner.portraitMainUrl;
    };

    // 3. Matching Editorial Press-Pass Back Artwork with Crisp Scannable QR Code
    const buildBack = async () => {
      const c = document.createElement("canvas");
      c.width = 1024;
      c.height = 1440;
      const ctx = c.getContext("2d");
      if (!ctx) return;

      ctx.fillStyle = "#0A0D14";
      ctx.fillRect(0, 0, 1024, 1440);

      ctx.save();
      ctx.beginPath();
      ctx.roundRect(42, 42, 940, 1356, 48);
      ctx.clip();

      ctx.fillStyle = "#111A30";
      ctx.fillRect(42, 42, 940, 1356);

      // Subtle architectural grid
      ctx.strokeStyle = "rgba(148, 163, 184, 0.08)";
      ctx.lineWidth = 2;
      for (let x = 42; x < 982; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 42);
        ctx.lineTo(x, 1398);
        ctx.stroke();
      }
      for (let y = 42; y < 1398; y += 64) {
        ctx.beginPath();
        ctx.moveTo(42, y);
        ctx.lineTo(982, y);
        ctx.stroke();
      }

      ctx.fillStyle = "#2C67ED";
      ctx.fillRect(42, 42, 940, 18);

      ctx.textAlign = "center";
      ctx.fillStyle = "#60A5FA";
      ctx.font = "700 28px 'IBM Plex Mono', monospace";
      ctx.fillText("SCAN HERE — CONNECT WITH ME", 512, 232);

      const qrCanvas = document.createElement("canvas");
      await QRCode.toCanvas(qrCanvas, PORTFOLIO_CONFIG.owner.qrTargetUrl, {
        width: 540,
        margin: 2,
        color: { dark: "#0A0D14", light: "#FFFFFF" },
      });

      if (!active) return;
      setQrOnlyUrl(qrCanvas.toDataURL("image/png"));

      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.roundRect(202, 294, 620, 620, 44);
      ctx.fill();
      ctx.drawImage(qrCanvas, 242, 334, 540, 540);

      ctx.fillStyle = "#F8FAFC";
      ctx.font = "800 48px 'Bricolage Grotesque', system-ui, sans-serif";
      ctx.fillText(ownerUpper, 512, 1028, 840);

      ctx.fillStyle = "#94A3B8";
      ctx.font = "500 28px 'IBM Plex Mono', monospace";
      ctx.fillText("Full-Stack Web & UI/UX Engineer", 512, 1094);

      ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
      ctx.beginPath();
      ctx.roundRect(232, 1172, 560, 74, 37);
      ctx.fill();
      ctx.strokeStyle = "rgba(52, 211, 153, 0.5)";
      ctx.lineWidth = 3;
      ctx.stroke();

      ctx.fillStyle = "#34D399";
      ctx.font = "700 26px 'IBM Plex Mono', monospace";
      ctx.fillText("● VERIFIED PORTFOLIO PASS", 512, 1218);

      ctx.restore();

      if (active) setBackUrl(c.toDataURL("image/png"));
    };

    buildStrap();
    buildFront();
    void buildBack();

    return () => {
      active = false;
    };
  }, []);

  return { frontUrl, backUrl, strapUrl, qrOnlyUrl };
}

function LanyardFallbackCard({
  frontUrl,
  qrOnlyUrl,
  flipped,
  onFlip,
}: {
  frontUrl: string;
  qrOnlyUrl: string;
  flipped: boolean;
  onFlip: () => void;
}) {
  return (
    <div className="flex flex-col items-center">
      <div
        aria-hidden="true"
        className="h-14 w-6 rounded-b-sm border-x border-white/15 bg-[#111318]"
      />
      <div
        aria-hidden="true"
        className="h-4 w-9 rounded-md border border-white/30 bg-gradient-to-b from-slate-200 to-slate-400"
      />

      <div className="mt-1 [perspective:1200px]">
        <div
          style={{
            transformStyle: "preserve-3d",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
          className="relative h-[360px] w-[256px] transition-transform duration-500 ease-out"
        >
          <div
            style={{ backfaceVisibility: "hidden" }}
            className="absolute inset-0 overflow-hidden rounded-3xl border border-white/15 bg-[#0A0D14] shadow-2xl"
          >
            {frontUrl ? (
              <img
                src={frontUrl}
                alt={PORTFOLIO_CONFIG.owner.fullName}
                className="h-full w-full object-cover"
              />
            ) : (
              <img
                src={PORTFOLIO_CONFIG.owner.portraitMainUrl}
                alt={PORTFOLIO_CONFIG.owner.fullName}
                className="h-full w-full object-cover"
              />
            )}
          </div>

          <div
            style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg)" }}
            className="absolute inset-0 flex flex-col items-center justify-center rounded-3xl border border-[#2C67ED]/40 bg-[#111A30] p-5 text-center shadow-2xl"
          >
            <p className="font-mono text-[10px] font-semibold tracking-widest text-[#60A5FA]">
              SCAN HERE — CONNECT
            </p>
            <div className="mt-4 rounded-2xl bg-white p-3 shadow-lg">
              {qrOnlyUrl ? (
                <img
                  src={qrOnlyUrl}
                  alt={`QR Code ${PORTFOLIO_CONFIG.owner.fullName}`}
                  className="h-36 w-36"
                />
              ) : (
                <div className="grid h-36 w-36 place-items-center font-mono text-xs text-zinc-900">
                  QR READY
                </div>
              )}
            </div>
            <p className="mt-4 font-display text-sm font-bold text-white">
              {PORTFOLIO_CONFIG.owner.fullName}
            </p>
            <p className="font-mono text-xs text-emerald-400">● VERIFIED PASS</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onFlip}
        className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/90 px-5 py-2 font-mono text-xs font-semibold text-[#60A5FA] transition-colors hover:border-[#2C67ED] hover:text-white"
      >
        <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
        <span>{flipped ? "Lihat Sisi Depan" : "Flip to QR"}</span>
      </button>
    </div>
  );
}

class WebGLErrorBoundary extends Component<
  { fallback: React.ReactNode; children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { fallback: React.ReactNode; children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function hasWebGLSupport(): boolean {
  if (typeof document === "undefined") return false;
  try {
    const c = document.createElement("canvas");
    return Boolean(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Interactive Double-Sided 3D Swinging Lanyard powered by MIT React Bits Lanyard Engine
 * - Full-bleed desktop overlay mode: strap emerges from top: 0 of screen & card swings across entire Hero width with ZERO clipping!
 * - Click card OR click "Flip to QR" button to flip smoothly & lock steady on QR Code
 */
export default function Lanyard3DCanvas({
  layoutMode = "inline",
}: Lanyard3DCanvasProps) {
  const reduced = useReducedMotionPref();
  const [flipped, setFlipped] = useState(false);
  const [flipSignal, setFlipSignal] = useState(0);
  const [interacted, setInteracted] = useState(false);
  const [webglReady] = useState<boolean>(() => hasWebGLSupport());
  const { frontUrl, backUrl, strapUrl, qrOnlyUrl } = useEditorialPassAssets();

  const triggerFlip = () => {
    setInteracted(true);
    setFlipSignal((n) => n + 1);
  };

  const fallback = (
    <LanyardFallbackCard
      frontUrl={frontUrl}
      qrOnlyUrl={qrOnlyUrl}
      flipped={flipped}
      onFlip={() => {
        setInteracted(true);
        setFlipped((f) => !f);
      }}
    />
  );

  // Desktop Full-Bleed Mode (alfari.my.id style: strap from very top edge + full-screen swing arena)
  if (layoutMode === "full-bleed") {
    return (
      <div
        data-testid="lanyard-3d-container"
        className="pointer-events-none absolute inset-0 z-20"
      >
        {reduced || !webglReady ? (
          <div className="pointer-events-auto absolute top-1/2 right-[12%] -translate-y-1/2">
            {fallback}
          </div>
        ) : (
          <WebGLErrorBoundary
            fallback={
              <div className="pointer-events-auto absolute top-1/2 right-[12%] -translate-y-1/2">
                {fallback}
              </div>
            }
          >
            <div className="pointer-events-none h-full w-full">
              {frontUrl && backUrl && strapUrl ? (
                <ReactBitsLanyard
                  frontImage={frontUrl}
                  backImage={backUrl}
                  strapImage={strapUrl}
                  cardColor="#0A0D14"
                  strapColor="#12151C"
                  orientation="portrait"
                  finish="glossy"
                  metal="silver"
                  cornerRadius={0.28}
                  size={0.54}
                  strapLength={0.44}
                  strapWidth={0.78}
                  anchor="right"
                  anchorX={0.785}
                  gravity={1}
                  damping={0.56}
                  elasticity={0.45}
                  breeze={0.22}
                  interactive
                  intro
                  passThrough
                  flipSignal={flipSignal}
                  onFlipChange={(isBack) => {
                    setInteracted(true);
                    setFlipped(isBack);
                  }}
                />
              ) : null}
            </div>

            {/* Flip CTA anchored cleanly below the right-side card without blocking swings */}
            <div className="pointer-events-auto absolute bottom-8 left-[78.5%] z-30 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap">
              <button
                type="button"
                onClick={triggerFlip}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/90 px-5 py-1.5 font-mono text-xs font-semibold text-[#60A5FA] backdrop-blur-md transition-all hover:border-[#2C67ED] hover:bg-[#2C67ED]/15 hover:text-white"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{flipped ? "Front ID" : "Flip to QR"}</span>
              </button>
              {!interacted ? (
                <span className="font-mono text-xs text-[#94A3B8]">
                  Drag anywhere or click to flip ↻
                </span>
              ) : null}
            </div>
          </WebGLErrorBoundary>
        )}
      </div>
    );
  }

  // Mobile / Tablet Inline Stacked Mode
  return (
    <div
      data-testid="lanyard-3d-container"
      className="relative flex w-full flex-col items-center"
    >
      {reduced || !webglReady ? (
        fallback
      ) : (
        <WebGLErrorBoundary fallback={fallback}>
          <div className="h-[440px] w-full sm:h-[520px]">
            {frontUrl && backUrl && strapUrl ? (
              <ReactBitsLanyard
                frontImage={frontUrl}
                backImage={backUrl}
                strapImage={strapUrl}
                cardColor="#0A0D14"
                strapColor="#12151C"
                orientation="portrait"
                finish="glossy"
                metal="silver"
                cornerRadius={0.28}
                size={0.68}
                strapLength={0.34}
                strapWidth={0.72}
                anchor="center"
                gravity={1}
                damping={0.58}
                elasticity={0.45}
                breeze={0.24}
                interactive
                intro
                flipSignal={flipSignal}
                onFlipChange={(isBack) => {
                  setInteracted(true);
                  setFlipped(isBack);
                }}
              />
            ) : (
              <div className="flex h-full items-center justify-center">
                <div className="h-[340px] w-[240px] animate-pulse rounded-3xl border border-white/15 bg-[#0B1120]/80" />
              </div>
            )}
          </div>

          <div className="mt-1 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={triggerFlip}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-full border border-white/15 bg-[#0B1120]/90 px-5 py-1.5 font-mono text-xs font-semibold text-[#60A5FA] backdrop-blur-md transition-all hover:border-[#2C67ED] hover:bg-[#2C67ED]/15 hover:text-white"
            >
              <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{flipped ? "Front ID" : "Flip to QR"}</span>
            </button>
            {!interacted ? (
              <span className="font-mono text-xs text-[#94A3B8]">
                Click or drag badge to swing &amp; flip ↻
              </span>
            ) : null}
          </div>
        </WebGLErrorBoundary>
      )}
    </div>
  );
}
