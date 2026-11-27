"use client";

import { useEffect, useRef } from "react";
import { useApp, type GalaxyMode } from "@/components/providers/app-providers";

interface Star {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  size: number;
  layer: 0 | 1 | 2; // 0: far (55%), 1: mid (30%), 2: near (15%)
  alpha: number;
  twinklePhase: number;
  twinkleSpeed: number;
  tint: "white" | "ice" | "cyan";
  // Warp 3D coordinates
  wx: number;
  wy: number;
  wz: number;
}

interface Ripple {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

interface Stardust {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  life: number;
  maxLife: number;
  cyan: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const NEBULAE = [
  { rx: 0.22, ry: 0.24, radius: 0.42, color: "rgba(11, 45, 92, 0.22)", phase: 0.0, speed: 0.00018 },
  { rx: 0.78, ry: 0.30, radius: 0.38, color: "rgba(13, 66, 84, 0.18)", phase: 2.1, speed: 0.00014 },
  { rx: 0.52, ry: 0.76, radius: 0.44, color: "rgba(11, 45, 92, 0.18)", phase: 4.2, speed: 0.00012 },
  { rx: 0.68, ry: 0.62, radius: 0.30, color: "rgba(14, 165, 233, 0.09)", phase: 1.3, speed: 0.00020 },
];

const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, select, label, [role="dialog"], [role="tab"], article, form, header, nav, [data-no-galaxy-click]';

/**
 * PRD v2.1 §5.1 & §5.3 — Interactive Galaxy & Starfield Canvas (HTML5 2D, z-0)
 * - Drifting soft nebulae (ocean blue, slate teal, low-opacity cyan)
 * - 3-layer depth parallax starfield (55% far / 30% mid / 15% near) + mouse & scroll parallax
 * - Cursor soft cyan aura, gentle magnetic pull, and glowing constellation lines (~160px)
 * - Empty-space click spawns soft ripple + stardust burst + 1 shooting star (+ rare 5-9s ambient)
 * - Modes: Galaxy (default), Warp (3D forward drift following cursor), Calm (static zero-rAF)
 * - Guards: DPR <= 2, adaptive star count (90-185 desktop, reduced mobile), pauses when document.hidden
 */
export function GalaxyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { bgMode } = useApp();
  const modeRef = useRef<GalaxyMode>(bgMode);

  useEffect(() => {
    modeRef.current = bgMode;
  }, [bgMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isHidden = document.hidden;

    const pointer = {
      x: width * 0.5,
      y: height * 0.5,
      targetX: width * 0.5,
      targetY: height * 0.5,
      active: false,
    };

    let smoothScrollY = window.scrollY;
    let stars: Star[] = [];
    const ripples: Ripple[] = [];
    const dust: Stardust[] = [];
    const meteors: ShootingStar[] = [];
    let nextAmbientMeteorAt = performance.now() + 5500 + Math.random() * 3500;

    function createStars(w: number, h: number): Star[] {
      const isMobile = w < 768;
      const areaCount = Math.round((w * h) / (isMobile ? 9500 : 8800));
      const count = isMobile
        ? Math.max(55, Math.min(90, areaCount))
        : Math.max(95, Math.min(185, areaCount));

      const result: Star[] = [];
      for (let i = 0; i < count; i++) {
        const roll = Math.random();
        const layer: 0 | 1 | 2 = roll < 0.55 ? 0 : roll < 0.85 ? 1 : 2;
        const x = Math.random() * w;
        const y = Math.random() * h;
        const size =
          layer === 0
            ? 0.65 + Math.random() * 0.65
            : layer === 1
            ? 1.0 + Math.random() * 0.8
            : 1.45 + Math.random() * 1.1;

        const tint: Star["tint"] =
          layer === 2 && Math.random() < 0.45
            ? "cyan"
            : layer >= 1 && Math.random() < 0.4
            ? "ice"
            : "white";

        result.push({
          x,
          y,
          baseX: x,
          baseY: y,
          size,
          layer,
          alpha: layer === 0 ? 0.28 + Math.random() * 0.28 : layer === 1 ? 0.48 + Math.random() * 0.3 : 0.72 + Math.random() * 0.25,
          twinklePhase: Math.random() * Math.PI * 2,
          twinkleSpeed: 0.001 + Math.random() * 0.0022,
          tint,
          wx: (Math.random() - 0.5) * w * 1.8,
          wy: (Math.random() - 0.5) * h * 1.8,
          wz: 120 + Math.random() * 1000,
        });
      }
      return result;
    }

    function resize() {
      if (!canvas || !ctx) return;
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = createStars(width, height);
      if (modeRef.current === "calm") {
        drawCalmFrame();
      }
    }

    function spawnShootingStar(originX?: number, originY?: number) {
      const fromClick = typeof originX === "number" && typeof originY === "number";
      const startX = fromClick ? originX : Math.random() * width * 0.85 + width * 0.08;
      const startY = fromClick ? originY : Math.random() * height * 0.42;
      const angle = fromClick
        ? -Math.PI / 6 + (Math.random() - 0.5) * 0.9
        : Math.PI / 5 + (Math.random() - 0.5) * 0.25;
      const speed = fromClick ? 8.5 + Math.random() * 4 : 9 + Math.random() * 4;
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        length: fromClick ? 70 + Math.random() * 40 : 85 + Math.random() * 45,
        life: 0,
        maxLife: 34 + Math.random() * 14,
      });
    }

    function drawNebulae(now: number, animated: boolean) {
      if (!ctx) return;
      for (const n of NEBULAE) {
        const driftX = animated ? Math.sin(now * n.speed + n.phase) * 34 : 0;
        const driftY = animated ? Math.cos(now * n.speed * 0.85 + n.phase) * 26 : 0;
        const cx = width * n.rx + driftX;
        const cy = height * n.ry + driftY;
        const rad = Math.max(width, height) * n.radius;
        const grad = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        grad.addColorStop(0, n.color);
        grad.addColorStop(1, "rgba(5, 8, 20, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }
    }

    function drawCalmFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      drawNebulae(0, false);

      for (const s of stars) {
        ctx.beginPath();
        ctx.arc(s.baseX, s.baseY, s.size, 0, Math.PI * 2);
        const color =
          s.tint === "cyan"
            ? `rgba(56, 189, 248, ${(s.alpha * 0.55).toFixed(2)})`
            : `rgba(248, 250, 252, ${(s.alpha * 0.5).toFixed(2)})`;
        ctx.fillStyle = color;
        ctx.fill();
      }
    }

    function drawGalaxyFrame(now: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      drawNebulae(now, true);

      // Smooth lerp cursor & scroll depth
      pointer.x += (pointer.targetX - pointer.x) * 0.08;
      pointer.y += (pointer.targetY - pointer.y) * 0.08;
      smoothScrollY += (window.scrollY - smoothScrollY) * 0.1;

      const normMouseX = pointer.x / Math.max(width, 1) - 0.5;
      const normMouseY = pointer.y / Math.max(height, 1) - 0.5;

      // Subtle cursor cyan aura
      if (pointer.active) {
        const aura = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          170
        );
        aura.addColorStop(0, "rgba(14, 165, 233, 0.09)");
        aura.addColorStop(0.55, "rgba(14, 165, 233, 0.03)");
        aura.addColorStop(1, "rgba(14, 165, 233, 0)");
        ctx.fillStyle = aura;
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 170, 0, Math.PI * 2);
        ctx.fill();
      }

      const parallaxMouse = [10, 24, 44];
      const parallaxScroll = [0.05, 0.12, 0.22];
      const driftSpeed = [0.008, 0.018, 0.032];
      const constellationRadius = 160;
      const nearCursor: Array<{ x: number; y: number; dist: number }> = [];

      for (const s of stars) {
        // Gentle cosmic drift
        s.baseX = (s.baseX + driftSpeed[s.layer] + width) % width;
        s.baseY = (s.baseY - driftSpeed[s.layer] * 0.45 + height) % height;

        let px = s.baseX - normMouseX * parallaxMouse[s.layer];
        let py =
          ((s.baseY - smoothScrollY * parallaxScroll[s.layer]) % height + height) %
            height -
          normMouseY * parallaxMouse[s.layer];

        // Gentle magnetic pull near cursor
        if (pointer.active) {
          const dx = pointer.x - px;
          const dy = pointer.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < constellationRadius && dist > 1) {
            const pull = (1 - dist / constellationRadius) * (s.layer === 2 ? 12 : s.layer === 1 ? 8 : 4);
            px += (dx / dist) * pull;
            py += (dy / dist) * pull;
            nearCursor.push({ x: px, y: py, dist });
          }
        }

        s.x = px;
        s.y = py;

        const twinkle =
          s.layer === 0
            ? 1
            : 0.78 + 0.22 * Math.sin(now * s.twinkleSpeed + s.twinklePhase);
        const alpha = Math.min(1, s.alpha * twinkle);

        // Soft halo on foreground stars
        if (s.layer === 2) {
          ctx.beginPath();
          ctx.arc(px, py, s.size * 2.8, 0, Math.PI * 2);
          ctx.fillStyle =
            s.tint === "cyan"
              ? `rgba(56, 189, 248, ${(alpha * 0.14).toFixed(3)})`
              : `rgba(224, 242, 254, ${(alpha * 0.1).toFixed(3)})`;
          ctx.fill();
        }

        ctx.beginPath();
        ctx.arc(px, py, s.size, 0, Math.PI * 2);
        ctx.fillStyle =
          s.tint === "cyan"
            ? `rgba(56, 189, 248, ${alpha.toFixed(3)})`
            : s.tint === "ice"
            ? `rgba(224, 242, 254, ${alpha.toFixed(3)})`
            : `rgba(248, 250, 252, ${alpha.toFixed(3)})`;
        ctx.fill();
      }

      // Glowing Constellation Lines around cursor (capped for clean 60 FPS aesthetics)
      if (pointer.active && nearCursor.length > 0) {
        nearCursor.sort((a, b) => a.dist - b.dist);
        const topStars = nearCursor.slice(0, 12);

        ctx.lineWidth = 0.85;
        for (const st of topStars) {
          const lineAlpha = (1 - st.dist / constellationRadius) * 0.34;
          ctx.strokeStyle = `rgba(56, 189, 248, ${lineAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(pointer.x, pointer.y);
          ctx.lineTo(st.x, st.y);
          ctx.stroke();
        }

        ctx.lineWidth = 0.65;
        for (let i = 0; i < topStars.length; i++) {
          for (let j = i + 1; j < topStars.length; j++) {
            const d = Math.hypot(
              topStars[i].x - topStars[j].x,
              topStars[i].y - topStars[j].y
            );
            if (d < 105) {
              const alpha = (1 - d / 105) * 0.2;
              ctx.strokeStyle = `rgba(14, 165, 233, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(topStars[i].x, topStars[i].y);
              ctx.lineTo(topStars[j].x, topStars[j].y);
              ctx.stroke();
            }
          }
        }
      }

      // Rare ambient shooting star every 5-9s
      if (now >= nextAmbientMeteorAt && meteors.length < 2) {
        spawnShootingStar();
        nextAmbientMeteorAt = now + 5200 + Math.random() * 3800;
      }

      drawTransientEffects();
    }

    function drawWarpFrame(now: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);
      drawNebulae(now, true);

      pointer.x += (pointer.targetX - pointer.x) * 0.07;
      pointer.y += (pointer.targetY - pointer.y) * 0.07;

      const vanishX = width * 0.5 + (pointer.x - width * 0.5) * 0.28;
      const vanishY = height * 0.5 + (pointer.y - height * 0.5) * 0.28;
      const focal = 360;

      for (const s of stars) {
        const prevZ = s.wz;
        s.wz -= s.layer === 2 ? 7.2 : s.layer === 1 ? 5.2 : 3.6;
        if (s.wz <= 20) {
          s.wx = (Math.random() - 0.5) * width * 1.8;
          s.wy = (Math.random() - 0.5) * height * 1.8;
          s.wz = 980 + Math.random() * 200;
          continue;
        }

        const x1 = vanishX + (s.wx / prevZ) * focal;
        const y1 = vanishY + (s.wy / prevZ) * focal;
        const x2 = vanishX + (s.wx / s.wz) * focal;
        const y2 = vanishY + (s.wy / s.wz) * focal;

        if (x2 < -40 || x2 > width + 40 || y2 < -40 || y2 > height + 40) continue;

        const depthFactor = Math.max(0.08, Math.min(1, 1 - s.wz / 1100));
        ctx.strokeStyle =
          s.tint === "cyan"
            ? `rgba(56, 189, 248, ${(depthFactor * 0.65).toFixed(3)})`
            : `rgba(224, 242, 254, ${(depthFactor * 0.55).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.7, depthFactor * 2.1);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      drawTransientEffects();
    }

    function drawTransientEffects() {
      if (!ctx) return;

      // Ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        const r = ripples[i];
        r.radius += 2.6;
        r.alpha *= 0.94;
        if (r.radius >= r.maxRadius || r.alpha < 0.015) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(56, 189, 248, ${r.alpha.toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Stardust burst particles
      for (let i = dust.length - 1; i >= 0; i--) {
        const p = dust[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.96;
        p.vy *= 0.96;
        p.life += 1;
        if (p.life >= p.maxLife) {
          dust.splice(i, 1);
          continue;
        }
        const a = (1 - p.life / p.maxLife) * 0.85;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = p.cyan
          ? `rgba(56, 189, 248, ${a.toFixed(3)})`
          : `rgba(248, 250, 252, ${a.toFixed(3)})`;
        ctx.fill();
      }

      // Thin fast-fading shooting stars
      for (let i = meteors.length - 1; i >= 0; i--) {
        const m = meteors[i];
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        if (m.life >= m.maxLife) {
          meteors.splice(i, 1);
          continue;
        }
        const progress = m.life / m.maxLife;
        const alpha = Math.sin(progress * Math.PI) * 0.65;
        const mag = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / mag) * m.length;
        const tailY = m.y - (m.vy / mag) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(224, 242, 254, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.35, `rgba(14, 165, 233, ${(alpha * 0.7).toFixed(3)})`);
        grad.addColorStop(1, "rgba(14, 165, 233, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    }

    function loop(now: number) {
      if (isHidden) {
        rafId = 0;
        return;
      }
      if (modeRef.current === "calm") {
        drawCalmFrame();
        rafId = 0;
        return;
      }
      if (modeRef.current === "warp") {
        drawWarpFrame(now);
      } else {
        drawGalaxyFrame(now);
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function startLoop() {
      if (rafId) return;
      if (modeRef.current === "calm") {
        drawCalmFrame();
        return;
      }
      rafId = window.requestAnimationFrame(loop);
    }

    function onPointerMove(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    }

    function onPointerLeave() {
      pointer.active = false;
    }

    function onPointerDown(e: PointerEvent) {
      if (modeRef.current === "calm") return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest(INTERACTIVE_SELECTOR)) return;

      const cx = e.clientX;
      const cy = e.clientY;
      ripples.push({ x: cx, y: cy, radius: 4, maxRadius: 88, alpha: 0.55 });

      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
        const speed = 1.4 + Math.random() * 2.8;
        dust.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size: 0.9 + Math.random() * 1.4,
          life: 0,
          maxLife: 28 + Math.random() * 16,
          cyan: Math.random() < 0.65,
        });
      }

      spawnShootingStar(cx, cy);
      startLoop();
    }

    function onVisibilityChange() {
      isHidden = document.hidden;
      if (isHidden && rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      } else if (!isHidden) {
        startLoop();
      }
    }

    resize();
    startLoop();

    let resizeTimer: number | null = null;
    function onResizeDebounced() {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resizeTimer = null;
        resize();
      }, 155);
    }

    window.addEventListener("resize", onResizeDebounced, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener("resize", onResizeDebounced);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [bgMode]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="galaxy-canvas"
      data-mode={bgMode}
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
