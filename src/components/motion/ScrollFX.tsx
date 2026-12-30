"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function ScrollFX() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const skewTargets = Array.from(document.querySelectorAll<HTMLElement>(".skew-target"));
    const visible = new Map<Element, boolean>();
    const observed = new Set<Element>();
    let raf = 0;
    let lastY = window.scrollY;
    let lastT = performance.now();
    let skew = 0;
    let skewing = false;

    const markSkew = (on: boolean) => {
      if (on === skewing) return;
      skewing = on;
      for (const el of skewTargets) el.classList.toggle("is-skewing", on);
    };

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
        markSkew(false);
        root.style.setProperty("--skew", "0");
        return;
      }
      markSkew(true);
      root.style.setProperty("--skew", skew.toFixed(3));
      raf = requestAnimationFrame(tick);
    };

    const kick = () => {
      if (!raf && !document.hidden) {
        lastT = performance.now();
        raf = requestAnimationFrame(tick);
      }
    };

    const setPlay = (el: Element) => {
      (el as HTMLElement).style.animationPlayState = !document.hidden && visible.get(el) ? "running" : "paused";
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target, entry.isIntersecting);
          setPlay(entry.target);
        }
      },
      { rootMargin: "120px 0px" },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(".float, .sway, .spin, .marquee-track, .float-y, .float-soft, .shimmer").forEach((el) => {
        if (observed.has(el)) return;
        observed.add(el);
        io.observe(el);
      });
    };

    const onVisibility = () => {
      for (const el of observed) setPlay(el);
      if (document.hidden) {
        cancelAnimationFrame(raf);
        raf = 0;
      } else {
        kick();
      }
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
      for (const el of observed) (el as HTMLElement).style.animationPlayState = "";
      markSkew(false);
      root.style.setProperty("--skew", "0");
    };
  }, [pathname]);

  return null;
}
