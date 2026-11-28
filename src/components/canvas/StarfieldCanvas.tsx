import { useEffect, useRef } from "react";
import { useReducedMotionPref } from "@/hooks/useReducedMotion";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface Meteor {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

/**
 * Lightweight 2D Cosmic Starfield + Diagonal Shooting Stars Canvas (PRDPortofolio.md §4.4 & §8.1)
 * - Strictly 1 single 2D canvas, DPR capped <= 2
 * - Automatically pauses RAF when offscreen (IntersectionObserver) or tab hidden (Page Visibility)
 */
export function StarfieldCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduced = useReducedMotionPref();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let rafId = 0;
    let inView = true;
    let nextMeteorAt = performance.now() + 2600;

    const initStars = () => {
      const count = width < 768 ? 72 : 112;
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.45 + 0.35,
        alpha: Math.random() * 0.65 + 0.25,
        twinkleSpeed: Math.random() * 0.0018 + 0.0007,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initStars();
    };

    const spawnMeteor = () => {
      meteors.push({
        x: width * (0.35 + Math.random() * 0.6),
        y: height * (0.04 + Math.random() * 0.28),
        vx: -8.5 - Math.random() * 4.5,
        vy: 4.5 + Math.random() * 2.8,
        length: 95 + Math.random() * 65,
        life: 0,
        maxLife: 48,
      });
    };

    const drawStaticOrFrame = (now: number) => {
      ctx.clearRect(0, 0, width, height);

      // Soft cobalt radial nebula orbs (2 ambient glows)
      const g1 = ctx.createRadialGradient(
        width * 0.16,
        height * 0.22,
        10,
        width * 0.16,
        height * 0.22,
        width * 0.45
      );
      g1.addColorStop(0, "rgba(29, 78, 216, 0.18)");
      g1.addColorStop(1, "rgba(5, 5, 16, 0)");
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.84,
        height * 0.68,
        10,
        width * 0.84,
        height * 0.68,
        width * 0.36
      );
      g2.addColorStop(0, "rgba(14, 165, 233, 0.13)");
      g2.addColorStop(1, "rgba(5, 5, 16, 0)");
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Twinkling stars
      for (const s of stars) {
        const a = reduced
          ? s.alpha * 0.8
          : s.alpha * (0.55 + 0.45 * Math.sin(now * s.twinkleSpeed + s.phase));
        ctx.fillStyle = `rgba(226, 232, 240, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (reduced) return;

      // Diagonal shooting stars every 3-5s
      if (now >= nextMeteorAt && meteors.length < 2) {
        spawnMeteor();
        nextMeteorAt = now + 3000 + Math.random() * 2200;
      }

      meteors = meteors.filter((m) => m.life < m.maxLife);
      for (const m of meteors) {
        m.x += m.vx;
        m.y += m.vy;
        m.life += 1;
        const opacity = Math.sin((m.life / m.maxLife) * Math.PI);
        const norm = Math.hypot(m.vx, m.vy) || 1;
        const tailX = m.x - (m.vx / norm) * m.length;
        const tailY = m.y - (m.vy / norm) * m.length;

        const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
        grad.addColorStop(0, `rgba(255, 255, 255, ${(opacity * 0.95).toFixed(2)})`);
        grad.addColorStop(0.35, `rgba(96, 165, 250, ${(opacity * 0.65).toFixed(2)})`);
        grad.addColorStop(1, "rgba(44, 103, 237, 0)");

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.8;
        ctx.beginPath();
        ctx.moveTo(m.x, m.y);
        ctx.lineTo(tailX, tailY);
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (!inView || document.hidden) {
        rafId = 0;
        return;
      }
      drawStaticOrFrame(now);
      if (!reduced) {
        rafId = requestAnimationFrame(loop);
      }
    };

    const startLoop = () => {
      if (rafId) return;
      drawStaticOrFrame(performance.now());
      if (!reduced && inView && !document.hidden) {
        rafId = requestAnimationFrame(loop);
      }
    };

    resize();
    startLoop();

    let resizeTimer = 0;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        drawStaticOrFrame(performance.now());
      }, 150);
    };

    const onVisChange = () => {
      if (!document.hidden && inView) startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
        if (inView && !document.hidden) startLoop();
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.clearTimeout(resizeTimer);
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisChange);
    };
  }, [reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      data-testid="starfield-canvas"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}
