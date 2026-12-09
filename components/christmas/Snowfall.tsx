"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { isChristmasSeason } from "@/lib/season";

type Flake = {
  x: number;
  y: number;
  r: number;
  speed: number;
  drift: number;
  phase: number;
  gold: boolean;
  star: boolean;
  rot: number;
};

// Site-wide falling snow with a few gold sparkles. Client-only, seasonal,
// skipped on /admin and for users who prefer reduced motion.
export default function Snowfall() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setEnabled(isChristmasSeason() && !reduce);
  }, []);

  const active = enabled && !pathname?.startsWith("/admin");

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let flakes: Flake[] = [];
    let raf = 0;
    let running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const make = (initial: boolean): Flake => ({
      x: Math.random() * w,
      y: initial ? Math.random() * h : -10,
      r: 1 + Math.random() * 2.6,
      speed: 0.35 + Math.random() * 0.9,
      drift: 0.3 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      gold: Math.random() < 0.22,
      star: Math.random() < 0.12,
      rot: Math.random() * Math.PI,
    });

    const resize = () => {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = w < 640 ? 40 : w < 1024 ? 70 : 100;
      flakes = Array.from({ length: count }, () => make(true));
    };

    const drawStar = (f: Flake) => {
      const s = f.r * 2.4;
      ctx.save();
      ctx.translate(f.x, f.y);
      ctx.rotate(f.rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.lineTo(0, -s);
        ctx.rotate(Math.PI / 4);
        ctx.lineTo(0, -s * 0.3);
        ctx.rotate(Math.PI / 4);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let t = 0;
    const tick = () => {
      if (!running) return;
      t += 0.01;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.speed;
        f.x += Math.sin(t * f.drift + f.phase) * 0.45;
        f.rot += 0.01;
        if (f.y > h + 10) Object.assign(f, make(false));
        const twinkle = 0.55 + 0.45 * Math.sin(t * 3 + f.phase);
        ctx.fillStyle = f.gold
          ? `rgba(199, 170, 122, ${0.55 + 0.4 * twinkle})`
          : `rgba(255, 255, 255, ${0.75})`;
        ctx.shadowColor = f.gold ? "rgba(199,170,122,0.8)" : "rgba(160,150,140,0.55)";
        ctx.shadowBlur = f.gold ? 6 : 3;
        if (f.star) drawStar(f);
        else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      raf = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      running = !document.hidden;
      if (running) raf = requestAnimationFrame(tick);
      else cancelAnimationFrame(raf);
    };

    resize();
    raf = requestAnimationFrame(tick);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      running = false;
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden
      className="fixed inset-0 z-[45] pointer-events-none"
    />
  );
}
