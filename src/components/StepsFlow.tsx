"use client";
import {
  AnimatePresence,
  m,
  useInView,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import CountUp from "./motion/CountUp";
import Typewriter from "./motion/Typewriter";
import Reveal from "./Reveal";
import { Card } from "./ui/Card";

const steps = [
  ["01", "Pick a card", "Choose a paper-craft design for the occasion — birthdays, anniversaries, thank-yous and more."],
  ["02", "Make it theirs", "Add their name, your name and a note. The card updates live as you type."],
  ["03", "Send the link", "Share it on WhatsApp. They tap the box, the ribbon slips off and the gift unfolds."],
] as const;

const PAPERS = [
  { name: "coral", bg: "#FFE7D8", ink: "#1B1A17", ribbon: "#FF4B3E", accent: "#FFB627" },
  { name: "mint", bg: "#E8F2E4", ink: "#1B1A17", ribbon: "#3E5C3A", accent: "#FF4B3E" },
  { name: "marigold", bg: "#FFF1CC", ink: "#1B1A17", ribbon: "#D98E04", accent: "#4A7C59" },
  { name: "night", bg: "#252A3D", ink: "#FFF7EE", ribbon: "#FFB627", accent: "#FF4B3E" },
] as const;

const MESSAGES = [
  "Happy Birthday, Aanya!",
  "Thank you for everything.",
  "Here's to so many more!",
] as const;

type Point = { x: number; y: number };

function offsetIn(el: HTMLElement, ancestor: HTMLElement) {
  let x = 0;
  let y = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    x += node.offsetLeft;
    y += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { x, y };
}

function buildPath(pts: Point[]) {
  if (pts.length < 2) return "";
  let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    d += ` C ${(a.x + dx * 0.5).toFixed(1)} ${(a.y + dy * 0.12).toFixed(1)}, ${(a.x + dx * 0.5).toFixed(1)} ${(b.y - dy * 0.12).toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
  }
  return d;
}

function StepIcon({ id }: { id: number }) {
  if (id === 0)
    return (
      <svg viewBox="0 0 24 24" className="icon-wiggle size-7" fill="none" aria-hidden>
        <rect x="4" y="6" width="16" height="13" rx="2.5" stroke="currentColor" strokeWidth="1.6" />
        <path d="M4.5 9.5h15" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 6c-1.6-3-5-2.5-4-.5.6 1.3 2.8 1.2 4 .5Zm0 0c1.6-3 5-2.5 4-.5-.6 1.3-2.8 1.2-4 .5Z" fill="currentColor" fillOpacity=".2" stroke="currentColor" strokeWidth="1.3" />
        <path d="M8 14h5M8 16.5h3" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  if (id === 1)
    return (
      <svg viewBox="0 0 24 24" className="icon-wiggle size-7" fill="none" aria-hidden>
        <path d="M5 19l1.2-4.2L16.5 4.5a2 2 0 0 1 2.8 2.8L9 17.6 5 19Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M14.8 6.2l3 3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className="icon-wiggle size-7" fill="none" aria-hidden>
      <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="12" y="11" width="3" height="9" fill="currentColor" fillOpacity=".25" />
      <g className="gift-lid">
        <rect x="4" y="8" width="16" height="4" rx="1.5" fill="rgb(var(--surface))" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 8c-1.8-3.4-5.4-3-4.4-.8.7 1.5 3.1 1.4 4.4.8Zm0 0c1.8-3.4 5.4-3 4.4-.8-.7 1.5-3.1 1.4-4.4.8Z" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeWidth="1.3" />
      </g>
    </svg>
  );
}

function Sticker({
  kind,
  color,
  className,
  delay,
  reduce,
}: {
  kind: number;
  color: string;
  className: string;
  delay: number;
  reduce: boolean;
}) {
  return (
    <m.span
      aria-hidden
      className={`absolute ${className}`}
      initial={reduce ? false : { scale: 0, rotate: -35, opacity: 0 }}
      animate={{ scale: 1, rotate: reduce ? 0 : kind % 2 ? 12 : -10, opacity: 1 }}
      transition={reduce ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 16, delay }}
    >
      <svg viewBox="0 0 24 24" className="size-7 drop-shadow-[0_2px_2px_rgb(27_26_23_/_0.18)]" fill="none">
        {kind === 0 && (
          <path d="M12 2.6l2.7 6 6.5.6-4.9 4.3 1.5 6.4L12 16.6 6.2 19.9l1.5-6.4L2.8 9.2l6.5-.6L12 2.6Z" fill={color} stroke="#1B1A17" strokeOpacity=".25" strokeWidth=".8" />
        )}
        {kind === 1 && (
          <path d="M12 20.5S4.5 15.8 4.5 10.2A4.2 4.2 0 0 1 12 7.7a4.2 4.2 0 0 1 7.5 2.5c0 5.6-7.5 10.3-7.5 10.3Z" fill={color} stroke="#1B1A17" strokeOpacity=".25" strokeWidth=".8" />
        )}
        {kind === 2 && (
          <>
            <circle cx="12" cy="12" r="8.5" fill={color} stroke="#1B1A17" strokeOpacity=".22" strokeWidth=".8" />
            <circle cx="12" cy="12" r="5" stroke="#FFF7EE" strokeOpacity=".7" strokeWidth="1" strokeDasharray="1.5 2" />
          </>
        )}
      </svg>
    </m.span>
  );
}

function MiniPreview() {
  const reduce = useReducedMotion();
  const hostRef = useRef<HTMLDivElement>(null);
  const inView = useInView(hostRef, { margin: "120px 0px" });
  const startRef = useRef(Date.now());
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || !inView) return;
    const cycle = 3200;
    let timer = 0;
    const sync = () => {
      if (document.hidden) return;
      const elapsed = Date.now() - startRef.current;
      setTick(Math.floor(elapsed / cycle));
      timer = window.setTimeout(sync, cycle - (elapsed % cycle) || cycle);
    };
    const onVisibility = () => {
      if (!document.hidden) {
        window.clearTimeout(timer);
        sync();
      }
    };
    sync();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [reduce, inView]);

  const paper = PAPERS[tick % PAPERS.length];
  const message = MESSAGES[tick % MESSAGES.length];

  return (
    <div ref={hostRef} className="h-full">
    <Card className="group relative flex h-full min-w-0 flex-col overflow-visible p-5 sm:p-6">
      <div className="flex items-center justify-between gap-2">
        <span className="stamp stamp-flat">live preview</span>
        <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">paper · {paper.name}</span>
      </div>

      <div className="relative mt-5 flex flex-1 flex-col overflow-hidden rounded-[1.1rem] border border-fg/10 p-4 shadow-[inset_0_1px_0_rgb(255_255_255_/_0.6)]">
        <m.div
          aria-hidden
          className="absolute inset-0"
          animate={{ backgroundColor: paper.bg }}
          transition={reduce ? { duration: 0 } : { duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        />
        <span aria-hidden className="dotted-paper absolute inset-0 opacity-35" />
        <m.span
          aria-hidden
          className="absolute inset-y-0 left-1/2 w-4 -translate-x-1/2 opacity-80"
          animate={{ backgroundColor: paper.ribbon }}
          transition={{ duration: 0.6 }}
        />
        <m.span
          aria-hidden
          className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 opacity-80"
          animate={{ backgroundColor: paper.ribbon }}
          transition={{ duration: 0.6 }}
        />
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={tick}
            className="relative z-10 flex flex-1 flex-col"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            <Sticker kind={0} color={paper.accent} className="right-1 top-1" delay={0.05} reduce={!!reduce} />
            <Sticker kind={1} color={paper.ribbon} className="bottom-8 left-1" delay={0.15} reduce={!!reduce} />
            <Sticker kind={2} color={paper.accent} className="bottom-2 right-2" delay={0.25} reduce={!!reduce} />
            <m.div
              className="relative rounded-[0.9rem] border border-fg/10 bg-surface/92 p-3.5 shadow-[0_8px_18px_-12px_rgb(27_26_23_/_0.45)]"
              animate={{ color: paper.ink }}
              transition={{ duration: 0.4 }}
            >
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">to · Aanya</p>
              <Typewriter key={tick} text={message} speed={26} className="mt-1.5 min-h-[3.3rem] font-display text-xl font-semibold leading-tight" />
              <p className="mt-2 text-right text-[11px] italic text-muted">— from you</p>
            </m.div>
          </m.div>
        </AnimatePresence>
      </div>

      <div className="mt-4 flex items-center gap-2">
        {PAPERS.map((p, i) => (
          <m.span
            key={p.name}
            aria-hidden
            className="size-6 rounded-full border border-fg/15"
            animate={{
              backgroundColor: p.bg,
              scale: i === tick % PAPERS.length ? 1.12 : 1,
              boxShadow: i === tick % PAPERS.length ? "0 0 0 2px rgb(var(--accent))" : "0 0 0 0 transparent",
            }}
            transition={{ duration: 0.35 }}
          >
            <span className="block h-1.5 w-full translate-y-2 rounded-b-full opacity-80" style={{ background: p.ribbon }} />
          </m.span>
        ))}
        <span className="ml-auto inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
          <span className="size-1.5 animate-pulse rounded-full bg-accent motion-reduce:animate-none" />
          typing live
        </span>
      </div>
    </Card>
    </div>
  );
}

export default function StepsFlow() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pathRef = useRef<SVGPathElement>(null);
  const lenRef = useRef(0);
  const maskId = useId().replace(/:/g, "");
  const reduce = useReducedMotion();
  const [shape, setShape] = useState<{ w: number; h: number; d: string } | null>(null);

  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start 0.86", "end 0.5"] });
  const progress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  const gx = useMotionValue(0);
  const gy = useMotionValue(0);

  const measure = useCallback(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const w = wrap.offsetWidth;
    const h = wrap.offsetHeight;
    if (!w || !h) return;
    const pts = stepRefs.current
      .slice(0, steps.length)
      .map((el) => {
        if (!el) return null;
        const pos = offsetIn(el, wrap);
        return { x: pos.x + el.offsetWidth / 2, y: pos.y + el.offsetHeight / 2 };
      })
      .filter((p): p is Point => !!p);
    if (pts.length === steps.length) setShape({ w, h, d: buildPath(pts) });
  }, []);

  useLayoutEffect(() => {
    measure();
    const wrap = wrapRef.current;
    if (!wrap) return;
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    stepRefs.current.forEach((el) => el && ro.observe(el));
    window.addEventListener("resize", measure);
    const settle = window.setTimeout(measure, 850);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
      window.clearTimeout(settle);
    };
  }, [measure]);

  const placeGift = useCallback(
    (v: number) => {
      const path = pathRef.current;
      if (!path) return;
      const len = lenRef.current || (lenRef.current = path.getTotalLength());
      if (!len) return;
      const pt = path.getPointAtLength(len * Math.max(0, Math.min(1, v)));
      gx.set(pt.x);
      gy.set(pt.y);
    },
    [gx, gy],
  );

  useEffect(() => {
    lenRef.current = pathRef.current?.getTotalLength() ?? 0;
  }, [shape]);

  useEffect(() => {
    if (reduce) return;
    placeGift(progress.get());
  }, [shape, progress, placeGift, reduce]);

  useMotionValueEvent(progress, "change", (v) => {
    if (!reduce) placeGift(v);
  });

  return (
    <div ref={wrapRef} className="relative">
      <div className="steps-grid grid gap-5 sm:grid-cols-2 sm:gap-6">
        {steps.map(([n, title, body], i) => (
          <div
            key={n}
            ref={(el) => {
              stepRefs.current[i] = el;
            }}
            className={
              i === 1
                ? "min-w-0 sm:col-start-1 sm:row-start-2"
                : i === 2
                  ? "min-w-0 sm:col-start-2 sm:row-start-1"
                  : "min-w-0 sm:col-start-1 sm:row-start-1"
            }
          >
            <Reveal variant={i % 2 ? "seal" : "tape"} delay={i * 110} className="h-full">
              <Card className={`group relative h-full min-w-0 ${i % 2 ? "tilt-r" : "tilt-l"}`}>
                <span aria-hidden className={`tape ${i % 2 ? "tape-soft" : ""} -top-3 ${i % 2 ? "right-8 rotate-6" : "left-8 -rotate-6"}`} />
                <div className="flex items-start gap-4">
                  <span
                    aria-label={n}
                    className="grid size-14 shrink-0 place-items-center rounded-full border-2 border-dashed border-accent/60 font-display text-xl font-semibold text-accent"
                  >
                    <span aria-hidden>
                      <CountUp to={Number(n)} pad={2} />
                    </span>
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="text-2xl md:text-3xl">{title}</h3>
                      <span aria-hidden className="icon-badge mt-1 shrink-0 text-accent">
                        <StepIcon id={i} />
                      </span>
                    </div>
                    <p className="mt-2 max-w-md leading-relaxed text-muted">{body}</p>
                  </div>
                </div>
              </Card>
            </Reveal>
          </div>
        ))}
        <div className="min-w-0 sm:col-start-2 sm:row-start-2">
          <Reveal variant="seal" delay={330} className="h-full">
            <MiniPreview />
          </Reveal>
        </div>
      </div>

      {shape && (
        <svg
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 z-20 overflow-visible"
          width={shape.w}
          height={shape.h}
          viewBox={`0 0 ${shape.w} ${shape.h}`}
          fill="none"
        >
          <defs>
            <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={shape.w} height={shape.h}>
              {reduce ? (
                <path d={shape.d} fill="none" stroke="white" strokeWidth="26" strokeLinecap="round" />
              ) : (
                <m.path d={shape.d} fill="none" stroke="white" strokeWidth="26" strokeLinecap="round" style={{ pathLength: progress }} />
              )}
            </mask>
          </defs>
          <g mask={`url(#${maskId})`}>
            <path d={shape.d} fill="none" stroke="rgb(var(--accent))" strokeWidth="3" strokeLinecap="round" strokeDasharray="1 10" opacity=".68" />
            <path d={shape.d} fill="none" stroke="rgb(var(--accent2))" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="1 10" opacity=".8" transform="translate(0 5)" />
          </g>
          <path ref={pathRef} d={shape.d} fill="none" stroke="none" />
        </svg>
      )}

      {shape && !reduce && (
        <m.div aria-hidden className="pointer-events-none absolute left-0 top-0 z-30" style={{ x: gx, y: gy }}>
          <span className="gift-lift group -ml-4 -mt-4 grid size-8 place-items-center rounded-full border border-fg/15 bg-surface text-accent shadow-paper">
            <svg viewBox="0 0 24 24" className="icon-wiggle size-5" fill="none">
              <rect x="5" y="11" width="14" height="9" rx="2" stroke="currentColor" strokeWidth="1.6" />
              <rect x="12" y="11" width="3" height="9" fill="currentColor" fillOpacity=".22" />
              <g className="gift-lid">
                <rect x="4" y="8" width="16" height="4" rx="1.5" fill="rgb(var(--surface))" stroke="currentColor" strokeWidth="1.6" />
                <path d="M12 8c-1.8-3.4-5.4-3-4.4-.8.7 1.5 3.1 1.4 4.4.8Zm0 0c1.8-3.4 5.4-3 4.4-.8-.7 1.5-3.1 1.4-4.4.8Z" fill="currentColor" fillOpacity=".25" stroke="currentColor" strokeWidth="1.3" />
              </g>
            </svg>
          </span>
        </m.div>
      )}
    </div>
  );
}
