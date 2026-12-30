"use client";
import { m, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { themes, type Occasion } from "@/config/themes";
import { burstConfetti } from "@/lib/celebrate";
import { useSequence } from "@/lib/sequence";
import { playSound, type SoundName } from "@/lib/sound";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const HEARTS = [
  { x: -74, drift: -26, rise: -110, size: 18, delay: 0, rot: -18 },
  { x: -40, drift: 10, rise: -150, size: 14, delay: 0.08, rot: 14 },
  { x: -12, drift: -30, rise: -128, size: 20, delay: 0.15, rot: 8 },
  { x: 22, drift: 34, rise: -156, size: 13, delay: 0.05, rot: -12 },
  { x: 54, drift: 22, rise: -120, size: 17, delay: 0.18, rot: 20 },
  { x: 78, drift: 30, rise: -138, size: 12, delay: 0.1, rot: -8 },
  { x: -58, drift: -36, rise: -170, size: 11, delay: 0.22, rot: 16 },
  { x: 38, drift: -16, rise: -176, size: 15, delay: 0.26, rot: -20 },
];

export default function GiftBox({
  occasion,
  children,
  onOpen,
  moodSound,
}: {
  occasion: Occasion;
  children?: ReactNode;
  onOpen?: () => void;
  moodSound?: SoundName;
}) {
  const [stage, setStage] = useState<"closed" | "shaking" | "open">("closed");
  const timer = useRef<number | null>(null);
  const extrasTimers = useRef<number[]>([]);
  const queuedRef = useRef(false);
  const autoFinalRef = useRef(false);
  const [queued, setQueued] = useState(false);
  const [heartsDone, setHeartsDone] = useState(false);
  const reduce = useReducedMotion();
  const sequence = useSequence();
  const sequenceActive = Boolean(sequence?.active);
  const sequenceStage = sequence?.stage ?? "extras";
  const t = themes[occasion];
  const open = stage === "open";
  const shaking = stage === "shaking";
  const waiting = sequenceActive && (sequenceStage === "intro" || sequenceStage === "enter");
  const idle = sequenceActive && !reduce && (sequenceStage === "ready" || sequenceStage === "extras");

  const startSequenceOpen = useCallback(() => {
    if (!sequence || !sequence.beginOpen()) return;
    setStage("shaking");
    playSound("swish");
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setStage("open");
      onOpen?.();
      sequence.completeStage("open");
    }, 440);
  }, [sequence, onOpen]);

  const openGift = useCallback(() => {
    if (stage !== "closed") return;
    if (sequenceActive) {
      if (sequenceStage === "intro" || sequenceStage === "enter") {
        if (!queuedRef.current) {
          queuedRef.current = true;
          setQueued(true);
        }
        return;
      }
      if (sequenceStage !== "ready") return;
      queuedRef.current = false;
      setQueued(false);
      startSequenceOpen();
      return;
    }
    if (reduce) {
      setStage("open");
      onOpen?.();
      void burstConfetti(t.confetti);
      return;
    }
    setStage("shaking");
    playSound("swish");
    timer.current = window.setTimeout(() => {
      timer.current = null;
      setStage("open");
      onOpen?.();
      extrasTimers.current.push(window.setTimeout(() => playSound(moodSound ?? "pop"), 520));
      extrasTimers.current.push(window.setTimeout(() => void burstConfetti(t.confetti), 600));
    }, 440);
  }, [stage, reduce, onOpen, t.confetti, moodSound, sequenceActive, sequenceStage, startSequenceOpen]);

  useEffect(
    () => () => {
      if (timer.current) window.clearTimeout(timer.current);
      extrasTimers.current.forEach((id) => window.clearTimeout(id));
      extrasTimers.current = [];
    },
    [],
  );

  useEffect(() => {
    if (!sequenceActive || reduce || sequenceStage !== "ready" || !queuedRef.current || stage !== "closed") return;
    queuedRef.current = false;
    setQueued(false);
    startSequenceOpen();
  }, [sequenceActive, reduce, sequenceStage, stage, startSequenceOpen]);

  useEffect(() => {
    if (!sequenceActive || !reduce || sequenceStage !== "extras" || autoFinalRef.current) return;
    autoFinalRef.current = true;
    if (stage === "closed") {
      setStage("open");
      onOpen?.();
    }
  }, [sequenceActive, reduce, sequenceStage, stage, onOpen]);

  useEffect(() => {
    if (!sequenceActive || sequenceStage !== "reveal") return;
    playSound(moodSound ?? "pop");
    void burstConfetti(t.confetti);
  }, [sequenceActive, sequenceStage, moodSound, t.confetti]);

  useEffect(() => {
    if (!sequenceActive || reduce || sequenceStage !== "reveal" || heartsDone) return;
    const id = window.setTimeout(() => {
      setHeartsDone(true);
      sequence?.completeStage("reveal");
    }, 2800);
    return () => window.clearTimeout(id);
  }, [sequenceActive, reduce, sequenceStage, heartsDone, sequence]);

  useEffect(() => {
    let lx = 0;
    let ly = 0;
    let lz = 0;
    let lt = 0;
    const onMotion = (e: DeviceMotionEvent) => {
      if (stage !== "closed") return;
      const a = e.accelerationIncludingGravity ?? e.acceleration;
      if (!a) return;
      const now = performance.now();
      const x = a.x ?? 0;
      const y = a.y ?? 0;
      const z = a.z ?? 0;
      const dt = Math.max(1, now - lt) / 1000;
      const speed = Math.hypot((x - lx) / dt, (y - ly) / dt, (z - lz) / dt);
      lx = x;
      ly = y;
      lz = z;
      lt = now;
      if (speed > 45 || Math.hypot(x, y, z) > 24) openGift();
    };
    window.addEventListener("devicemotion", onMotion);
    return () => window.removeEventListener("devicemotion", onMotion);
  }, [stage, openGift]);

  const [motionMsg, setMotionMsg] = useState("");
  async function enableShake() {
    const DME = window.DeviceMotionEvent as unknown as { requestPermission?: () => Promise<"granted" | "denied"> };
    if (typeof DME?.requestPermission === "function") {
      try {
        const res = await DME.requestPermission();
        setMotionMsg(res === "granted" ? "Now shake your phone to open the gift." : "Motion was blocked. Tap the box instead.");
      } catch {
        setMotionMsg("Tap the box to open it.");
      }
      return;
    }
    setMotionMsg("Shake your phone to open the gift, or tap the box.");
  }

  const paper = `rgb(${t.surface})`;
  const soft = `rgb(${t.soft})`;
  const ribbon = `rgb(${t.accent})`;
  const gold = `rgb(${t.accent2})`;
  const T = (delay: number, duration: number) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE });
  const showHearts = sequenceActive ? !reduce && (sequenceStage === "reveal" || sequenceStage === "extras") : open && !reduce;
  const showContent = sequenceActive ? sequenceStage === "extras" || (sequenceStage === "reveal" && heartsDone) : open;

  return (
    <div className="relative grid min-h-[22rem] w-full place-items-center">
      <button
        type="button"
        aria-label={open ? "Gift opened" : shaking ? "Unwrapping the gift" : waiting ? "Tying the ribbon, please wait" : "Open the gift"}
        aria-disabled={waiting || undefined}
        aria-busy={waiting || undefined}
        disabled={open || shaking}
        onClick={openGift}
        className={`group relative mt-14 block h-[15.5rem] w-[13rem] [perspective:1000px] sm:h-[16.5rem] sm:w-[14rem] ${waiting ? "cursor-wait" : ""} ${idle ? "float-y" : ""}`}
      >
        <m.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={
            shaking
              ? { scale: 1, opacity: 1, y: 0, rotateX: 0, x: [0, -7, 7, -5, 5, -2, 0], rotate: [0, -1.8, 1.8, -1.2, 1.2, 0, 0] }
              : open
                ? { scale: reduce ? 1 : 0.9, opacity: reduce ? 1 : 0.42, y: reduce ? 0 : 8, rotateX: reduce ? 0 : 10, x: 0, rotate: 0 }
                : { scale: 1, opacity: 1, y: 0, rotateX: 0, x: 0, rotate: 0 }
          }
          transition={
            shaking
              ? { duration: 0.44, ease: "easeInOut" }
              : T(0.5, 0.6)
          }
        >
          <span aria-hidden className="absolute bottom-[-0.35rem] left-1/2 h-5 w-[11.5rem] -translate-x-1/2 rounded-[50%] bg-fg/20 blur-md" />

          {/* box base */}
          <span
            className="absolute bottom-0 left-1/2 h-[9.2rem] w-[11.6rem] -translate-x-1/2 overflow-hidden rounded-b-[1.15rem] rounded-t-[0.3rem]"
            style={{ background: `linear-gradient(160deg, ${paper}, ${soft})`, border: `1px solid rgb(${t.fg} / .14)`, boxShadow: "0 18px 30px -18px rgb(27 26 23 / .5), inset 0 -10px 18px -14px rgb(27 26 23 / .25)" }}
          >
            <span aria-hidden className="dotted-paper absolute inset-0 opacity-50" />
            <m.span
              aria-hidden
              className="absolute left-1/2 top-0 h-full w-7"
              style={{ x: "-50%", background: ribbon, transformOrigin: "top center" }}
              animate={open ? { scaleY: 0 } : { scaleY: 1 }}
              transition={T(0.05, 0.5)}
            >
              <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#FFB627]" />
            </m.span>
            <m.span
              aria-hidden
              className="absolute inset-x-0 top-[2.35rem] h-6"
              style={{ background: ribbon }}
              animate={open ? { scaleX: 0 } : { scaleX: 1 }}
              transition={T(0.1, 0.5)}
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#FFB627]" />
            </m.span>
            <span aria-hidden className="absolute inset-x-3 bottom-2 h-px bg-fg/10" />
          </span>

          {/* lid */}
          <m.span
            aria-hidden
            className="absolute bottom-[8.95rem] left-1/2 flex h-[2.7rem] w-[12.4rem] items-center overflow-hidden rounded-[0.6rem]"
            style={{ x: "-50%", background: `linear-gradient(160deg, #FFF9EF, ${paper})`, border: `1px solid rgb(${t.fg} / .14)`, boxShadow: `0 10px 16px -10px rgb(27 26 23 / .4), inset 0 1px 0 rgb(255 255 255 / .8)` }}
            animate={open ? { y: reduce ? 0 : -92, x: "-34%", rotate: reduce ? 0 : -10, rotateX: reduce ? 0 : -46, rotateZ: reduce ? 0 : -8, opacity: 0 } : { y: 0, x: "-50%", rotate: 0, rotateX: 0, rotateZ: 0, opacity: 1 }}
            transition={T(0.6, 0.85)}
          >
            <span aria-hidden className="dotted-paper absolute inset-0 opacity-40" />
            <m.span
              className="absolute inset-y-0 left-1/2 w-7"
              style={{ x: "-50%", background: ribbon }}
              animate={open ? { scaleY: 0 } : { scaleY: 1 }}
              transition={T(0.08, 0.45)}
            />
            <m.span
              className="absolute inset-x-0 top-1/2 h-6"
              style={{ y: "-50%", background: ribbon }}
              animate={open ? { scaleX: 0 } : { scaleX: 1 }}
              transition={T(0.12, 0.45)}
            />
          </m.span>

          {/* bow */}
          <m.span
            aria-hidden
            className="absolute bottom-[10.9rem] left-1/2 block h-16 w-36"
            style={{ x: "-50%" }}
            animate={open ? { y: reduce ? 0 : -26, scale: reduce ? 1 : 0.7, opacity: 0 } : { y: 0, scale: 1, opacity: 1 }}
            transition={T(0.32, 0.5)}
          >
            <m.span
              className="absolute left-0 top-1 h-11 w-[4.6rem] rounded-[100%] border-[7px]"
              style={{ borderColor: ribbon, background: `rgb(${t.accent} / .14)`, rotate: -22, transformOrigin: "right center" }}
              animate={open ? { rotate: -62, x: reduce ? 0 : -18, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.8, opacity: 0 } : { rotate: -22 }}
              transition={T(0.06, 0.55)}
            />
            <m.span
              className="absolute right-0 top-1 h-11 w-[4.6rem] rounded-[100%] border-[7px]"
              style={{ borderColor: ribbon, background: `rgb(${t.accent} / .14)`, rotate: 22, transformOrigin: "left center" }}
              animate={open ? { rotate: 62, x: reduce ? 0 : 18, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.8, opacity: 0 } : { rotate: 22 }}
              transition={T(0.1, 0.55)}
            />
            <m.span
              className="absolute left-[3.05rem] top-[1.45rem] h-5 w-5"
              style={{ background: ribbon, rotate: 34, borderRadius: "4px" }}
              animate={open ? { scale: 0, rotate: 120, opacity: 0 } : { scale: 1, rotate: 34 }}
              transition={T(0.05, 0.35)}
            />
            <m.span
              className="absolute left-[4.15rem] top-[1.2rem] h-7 w-6 rounded-[0.55rem] border border-fg/15"
              style={{ background: gold }}
              animate={open ? { scale: 0, rotate: 50, opacity: 0 } : { scale: 1, rotate: -6 }}
              transition={T(0.3, 0.4)}
            />
            <m.span
              className="absolute left-[3.2rem] top-[2.6rem] h-10 w-4 rounded-b-[5px]"
              style={{ background: ribbon, rotate: -16, transformOrigin: "top center" }}
              animate={open ? { rotate: -52, x: reduce ? 0 : -8, y: 8, opacity: 0 } : { rotate: -16 }}
              transition={T(0.16, 0.5)}
            />
            <m.span
              className="absolute left-[4.35rem] top-[2.7rem] h-11 w-4 rounded-b-[5px]"
              style={{ background: gold, rotate: 18, transformOrigin: "top center" }}
              animate={open ? { rotate: 56, x: reduce ? 0 : 8, y: 8, opacity: 0 } : { rotate: 18 }}
              transition={T(0.2, 0.5)}
            />
            <m.span
              className="absolute left-[5.6rem] top-[2.9rem] flex -rotate-[14deg] items-center gap-1 rounded-[4px] border border-fg/20 bg-surface px-2 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-fg shadow-sm"
              animate={open ? { y: reduce ? 0 : 26, rotate: 24, opacity: 0 } : { y: 0, rotate: -14, opacity: 1 }}
              transition={T(0.24, 0.5)}
            >
              <span className="size-1.5 rounded-full border border-fg/40 bg-bg" />
              unwrap
            </m.span>
          </m.span>

          <span aria-hidden className="absolute bottom-[10.4rem] left-1/2 h-[2px] w-12 -translate-x-1/2 rounded-full bg-accent/40 blur-[1px]" />
        </m.div>

        {showHearts &&
          HEARTS.map((h, i) => (
            <m.span
              key={i}
              aria-hidden
              className="pointer-events-none absolute left-1/2 top-[42%] z-20 text-accent"
              style={{ color: i % 2 ? `rgb(${t.accent2})` : `rgb(${t.accent})` }}
              initial={{ opacity: 0, x: h.x, y: 0, scale: 0.4, rotate: h.rot }}
              animate={{ opacity: [0, 1, 1, 0], x: [h.x, h.x + h.drift], y: [0, h.rise], scale: [0.4, 1.05, 0.85], rotate: h.rot + 14 }}
              transition={{ duration: 1.7, delay: 0.55 + h.delay, ease: "easeOut" }}
              onAnimationComplete={() => {
                if (sequenceActive && i === HEARTS.length - 1) sequence?.completeStage("reveal");
              }}
            >
              <svg viewBox="0 0 24 24" width={h.size} height={h.size} fill="currentColor">
                <path d="M12 21s-7.5-4.7-7.5-10A4.2 4.2 0 0 1 12 8.2 4.2 4.2 0 0 1 19.5 11c0 5.3-7.5 10-7.5 10Z" />
              </svg>
            </m.span>
          ))}
      </button>

      {waiting && (
        <p role="status" aria-live="polite" className="mt-3 text-center text-[11px] font-medium text-muted">
          {queued ? "Ribbon's tied — opening in a moment." : "Tying the ribbon…"}
        </p>
      )}

      {!open && !shaking && !waiting && (
        <div className="mt-3 flex flex-col items-center gap-1 text-center">
          <button
            type="button"
            onClick={enableShake}
            className="inline-flex min-h-11 items-center text-[11px] font-semibold text-muted underline decoration-dashed underline-offset-4 transition-colors hover:text-accent sm:hidden"
          >
            Shake to open
          </button>
          {motionMsg && <p className="max-w-[15rem] text-[11px] text-muted">{motionMsg}</p>}
        </div>
      )}

      {showContent && children && (
        <m.div
          initial={reduce ? false : { opacity: 0, y: 26, rotate: 0.8 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: reduce || sequenceActive ? 0 : 0.98, duration: reduce ? 0 : 0.7, ease: EASE }}
          className="relative z-30 mt-8 w-full text-center"
        >
          {children}
        </m.div>
      )}
    </div>
  );
}
