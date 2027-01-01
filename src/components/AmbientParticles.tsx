"use client";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { DEFAULT_OCCASION, OCCASION_IDS } from "@/config/occasions";
import { themes, type Occasion } from "@/config/themes";

type Particle = { x: number; y: number; vx: number; vy: number; size: number; rot: number; vr: number; phase: number; kind: number; color: string };

function stylesFor(occasion: Occasion) {
  switch (occasion) {
    case "anniversary":
    case "love":
      return { kind: "petal" as const, count: 16 };
    case "festival":
    case "friendship":
      return { kind: "dot" as const, count: 18 };
    case "birthday":
    case "thankyou":
    case "congratulations":
    case "getwell":
      return { kind: "sparkle" as const, count: 18 };
    case "apology":
      return { kind: "petal" as const, count: 14 };
    default:
      return { kind: "snow" as const, count: 16 };
  }
}

export default function AmbientParticles({ paused = false }: { paused?: boolean }) {
  const pathname = usePathname();
  const match = pathname.match(/^\/occasions\/([^/]+)/);
  const [mood, setMood] = useState<Occasion>(DEFAULT_OCCASION);
  const occasion = (match && (OCCASION_IDS as readonly string[]).includes(match[1]) ? (match[1] as Occasion) : mood) as Occasion;
  const [active, setActive] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pausedRef = useRef(paused);
  const kickRef = useRef<() => void>(() => {});

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setActive(true);
  }, []);

  useEffect(() => {
    pausedRef.current = paused;
    if (!paused) kickRef.current();
  }, [paused]);

  useEffect(() => {
    const read = () => {
      const v = document.querySelector("[data-ambient-occasion]")?.getAttribute("data-ambient-occasion");
      setMood(v && (OCCASION_IDS as readonly string[]).includes(v) ? (v as Occasion) : DEFAULT_OCCASION);
    };
    read();
    const id = window.setTimeout(read, 60);
    return () => window.clearTimeout(id);
  }, [pathname]);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const theme = themes[occasion];
    const style = stylesFor(occasion);
    const palette = theme.confetti.length ? theme.confetti : ["#FFB627", "#FF4B3E", "#F6EFE4"];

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

    const reduceCount = w < 640 ? Math.ceil(style.count * 0.55) : style.count;
    const particles: Particle[] = Array.from({ length: reduceCount }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.12,
      vy: 0.1 + Math.random() * 0.25,
      size: 3 + Math.random() * (style.kind === "petal" ? 6 : 4.5),
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.012,
      phase: i * 0.7 + Math.random() * 2,
      kind: style.kind === "dot" ? 0 : style.kind === "sparkle" ? 1 : style.kind === "petal" ? 2 : 3,
      color: palette[i % palette.length],
    }));

    let raf = 0;
    let last = performance.now();

    const drawPetal = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 1.1, -p.size * 0.5, p.size * 0.9, p.size * 0.7, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.9, p.size * 0.7, -p.size * 1.1, -p.size * 0.5, 0, -p.size);
      ctx.fill();
      ctx.restore();
    };

    const drawSparkle = (p: Particle) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.globalAlpha = 0.45 + Math.sin(p.phase) * 0.25;
      ctx.fillStyle = p.color;
      const s = p.size * (0.8 + Math.sin(p.phase) * 0.18);
      ctx.beginPath();
      for (let i = 0; i < 4; i++) {
        ctx.rotate(Math.PI / 2);
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(s * 0.18, -s * 0.18, 0, -s);
        ctx.quadraticCurveTo(-s * 0.18, -s * 0.18, 0, 0);
      }
      ctx.fill();
      ctx.restore();
    };

    const tick = (now: number) => {
      raf = 0;
      if (document.hidden || pausedRef.current) return;
      const dt = Math.min(2.5, Math.max(0.5, (now - last) / 16.67));
      last = now;
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.phase += 0.018 * dt;
        p.x += (p.vx + Math.sin(p.phase) * 0.14) * dt;
        p.y += p.vy * dt;
        p.rot += p.vr * dt;
        if (p.y > h + 20) {
          p.y = -20;
          p.x = Math.random() * w;
        }
        if (p.x < -20) p.x = w + 20;
        if (p.x > w + 20) p.x = -20;
        if (p.kind === 0) {
          ctx.globalAlpha = 0.38;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        } else if (p.kind === 1) drawSparkle(p);
        else if (p.kind === 2) drawPetal(p);
        else {
          ctx.globalAlpha = 0.42;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf && !document.hidden && !pausedRef.current) {
        last = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };
    kickRef.current = kick;

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        kick();
      }
    };

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    kick();

    return () => {
      kickRef.current = () => {};
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVisibility);
      ctx.clearRect(0, 0, w, h);
    };
  }, [active, occasion]);

  if (!active) return null;
  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[45] opacity-80" />;
}
