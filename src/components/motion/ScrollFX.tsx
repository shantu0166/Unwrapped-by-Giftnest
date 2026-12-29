"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let skew = 0;

    const tick = (now: number) => {
      raf = 0;
      if (document.hidden) return;
      const y = window.scrollY;
      const dt = Math.max(8, now - lastT);
      lastT = now;
      const velocity = ((y - lastY) / dt) * 16.67;
      lastY = y;
      const target = Math.max(-1.9, Math.min(1.9, velocity * 0.085));
      skew += (target - skew) * 0.16;
      if (Math.abs(skew) < 0.008 && Math.abs(target) < 0.008) {
        skew = 0;
        root.style.setProperty("--skew", "0");
        return;
      }
      root.style.setProperty("--skew", skew.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf && !document.hidden) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const onVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          (entry.target as HTMLElement).style.animationPlayState = entry.isIntersecting ? "running" : "paused";
        }
      },
      { rootMargin: "120px 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".float, .sway, .spin, .rise, .drift, .wiggle, .marquee-track, .float-y").forEach((el) => io.observe(el));
    };

    window.addEventListener("scroll", kick, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    scan();
    const delayed = window.setTimeout(scan, 450);
    const later = window.setTimeout(scan, 1300);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(delayed);
      clearTimeout(later);
      window.removeEventListener("scroll", kick);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      root.style.setProperty("--skew", "0");
    };
  }, [pathname]);

  return null;
}
