"use client";
import { useEffect, useRef, useState } from "react";

type Spark = { x: number; y: number; vx: number; vy: number; life: number; max: number; size: number; color: string; spin: number; rot: number };

const COLORS = ["#FFB627", "#FF4B3E", "#FFF3D6", "#BFD8B8"];

export default function SparkleTrail({ paused = false }: { paused?: boolean }) {
  const [active, setActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
  }, []);

  useEffect(() => {
    if (!active || paused) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    const resize = () => {
      dpr = Math.min(1.5, window.devicePixelRatio || 1);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const sparks: Spark[] = [];
    let raf = 0;
    let last = 0;
    let lastSpawn = 0;
    let mx = 0;
    let my = 0;
    let moving = false;

    const drawStar = (size: number, rot: number, alpha: number, color: string) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.translate(0, 0);
      ctx.rotate(rot);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(size * 0.18, -size * 0.18, 0, -size);
        ctx.quadraticCurveTo(-size * 0.18, -size * 0.18, 0, 0);
      }
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      raf = 0;
      const dt = Math.min(2.5, Math.max(0.5, (now - last) / 16.67));
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.life += dt;
        if (p.life >= p.max) {
          sparks.splice(i, 1);
          continue;
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 0.06 * dt;
        p.rot += p.spin * dt;
        const t = p.life / p.max;
        const alpha = (1 - t) * (0.55 + Math.sin(p.life * 0.9) * 0.25);
        ctx.save();
        ctx.translate(p.x, p.y);
        drawStar(p.size * (1 - t * 0.45), p.rot, Math.max(0, alpha), p.color);
        ctx.restore();
      }
      if (sparks.length > 0 || moving) raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf && !document.hidden) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      mx = e.clientX;
      my = e.clientY;
      moving = true;
      const now = performance.now();
      if (now - lastSpawn < 36) return;
      lastSpawn = now;
      if (sparks.length > 22) sparks.shift();
      sparks.push({
        x: mx + (Math.random() - 0.5) * 8,
        y: my + (Math.random() - 0.5) * 8,
        vx: (Math.random() - 0.5) * 0.7,
        vy: -0.25 - Math.random() * 0.55,
        life: 0,
        max: 26 + Math.random() * 16,
        size: 4 + Math.random() * 5.5,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        spin: (Math.random() - 0.5) * 0.08,
        rot: Math.random() * Math.PI,
      });
      kick();
    };
    const onStop = () => {
      moving = false;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onStop);
    window.addEventListener("blur", onStop);
    window.addEventListener("resize", resize, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onStop);
      window.removeEventListener("blur", onStop);
      window.removeEventListener("resize", resize);
      ctx.clearRect(0, 0, w, h);
    };
  }, [active, paused]);

  if (!active) return null;
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[91] hidden lg:block" />;
}
