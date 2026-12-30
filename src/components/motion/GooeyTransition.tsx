"use client";
import { motion, useReducedMotion } from "framer-motion";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

type Phase = "idle" | "cover" | "reveal";
const EASE: [number, number, number, number] = [0.76, 0, 0.24, 1];

const coral = {
  hidden: { y: "112%", borderTopLeftRadius: "52% 34vh", borderTopRightRadius: "52% 34vh" },
  cover: { y: "0%", borderTopLeftRadius: "0% 0vh", borderTopRightRadius: "0% 0vh" },
  reveal: { y: "-114%", borderBottomLeftRadius: "52% 32vh", borderBottomRightRadius: "52% 32vh" },
};
const gold = {
  hidden: { y: "118%", borderTopLeftRadius: "58% 42vh", borderTopRightRadius: "42% 38vh" },
  cover: { y: "0%", borderTopLeftRadius: "0% 0vh", borderTopRightRadius: "0% 0vh" },
  reveal: { y: "-118%", borderBottomLeftRadius: "58% 40vh", borderBottomRightRadius: "42% 36vh" },
};
const veil = {
  hidden: { opacity: 0 },
  cover: { opacity: 1, transition: { delay: 0.3, duration: 0.3 } },
  reveal: { opacity: 0, transition: { delay: 0.04, duration: 0.42 } },
};

export default function GooeyTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>("idle");
  const phaseRef = useRef<Phase>("idle");
  const pendingRef = useRef<string | null>(null);
  const prevPathRef = useRef(pathname);
  const timers = useRef<number[]>([]);

  const setP = (p: Phase) => {
    phaseRef.current = p;
    setPhase(p);
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  useEffect(() => {
    const list = timers.current;
    return () => list.forEach((id) => clearTimeout(id));
  }, []);

  useEffect(() => {
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const target = e.target as Element | null;
      const a = target?.closest("a");
      if (!a) return;
      if (a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:") || href.startsWith("javascript:")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname && url.search === window.location.search) return;
      e.preventDefault();
      if (phaseRef.current !== "idle") return;
      pendingRef.current = url.pathname + url.search + url.hash;
      setP("cover");
      later(() => {
        if (pendingRef.current) router.push(pendingRef.current);
      }, 640);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [reduce, router]);

  useEffect(() => {
    if (reduce) return;
    if (prevPathRef.current === pathname) return;
    prevPathRef.current = pathname;
    if (phaseRef.current === "cover") {
      later(() => setP("reveal"), 80);
      later(() => setP("idle"), 80 + 840);
    } else {
      pendingRef.current = null;
      setP("cover");
      later(() => setP("reveal"), 340);
      later(() => setP("idle"), 340 + 840);
    }
  }, [pathname, reduce]);

  if (reduce || phase === "idle") return null;

  return (
    <motion.div aria-hidden className="pointer-events-none fixed inset-0 z-[95] overflow-hidden" initial="hidden" animate={phase}>
      <motion.div className="absolute inset-[-6%] bg-accent2" variants={gold} transition={{ duration: 0.64, ease: EASE, delay: 0.05 }} />
      <motion.div className="absolute inset-[-6%] bg-accent" variants={coral} transition={{ duration: 0.62, ease: EASE }} />
      <motion.div className="absolute inset-0 bg-accent" variants={veil} />
      <motion.div className="absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-center" variants={{ hidden: { opacity: 0, scale: 0.9 }, cover: { opacity: 1, scale: 1, transition: { delay: 0.34 } }, reveal: { opacity: 0, transition: { duration: 0.2 } } }}>
        <span className="font-display text-2xl font-semibold text-onaccent">GiftNest</span>
      </motion.div>
    </motion.div>
  );
}
