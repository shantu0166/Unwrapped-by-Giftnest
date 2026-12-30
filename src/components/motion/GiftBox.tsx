"use client";
import { motion, useReducedMotion } from "framer-motion";
import { useState, type ReactNode } from "react";
import { themes, type Occasion } from "@/config/themes";
import { burstConfetti } from "@/lib/celebrate";
import { playSound } from "@/lib/sound";

const EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export default function GiftBox({ occasion, children, onOpen }: { occasion: Occasion; children?: ReactNode; onOpen?: () => void }) {
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const t = themes[occasion];

  const paper = `rgb(${t.surface})`;
  const soft = `rgb(${t.soft})`;
  const ribbon = `rgb(${t.accent})`;
  const gold = `rgb(${t.accent2})`;
  const ink = `rgb(${t.fg})`;
  const T = (delay: number, duration: number) => (reduce ? { duration: 0 } : { delay, duration, ease: EASE });

  return (
    <div className="relative grid min-h-[22rem] w-full place-items-center">
      <button
        type="button"
        aria-label={open ? "Gift opened" : "Open the gift"}
        disabled={open}
        onClick={() => {
          if (open) return;
          setOpen(true);
          onOpen?.();
          playSound("swish");
          window.setTimeout(() => playSound("pop"), 560);
          void burstConfetti(t.confetti);
        }}
        className="group relative mt-14 block h-[15.5rem] w-[13rem] [perspective:1000px] sm:h-[16.5rem] sm:w-[14rem]"
      >
        <motion.div
          className="absolute inset-0 [transform-style:preserve-3d]"
          animate={open ? { scale: reduce ? 1 : 0.9, opacity: reduce ? 1 : 0.42, y: reduce ? 0 : 8, rotateX: reduce ? 0 : 10 } : { scale: 1, opacity: 1, y: 0, rotateX: 0 }}
          transition={T(0.5, 0.6)}
        >
          <span aria-hidden className="absolute bottom-[-0.35rem] left-1/2 h-5 w-[11.5rem] -translate-x-1/2 rounded-[50%] bg-fg/20 blur-md" />

          {/* box base */}
          <span
            className="absolute bottom-0 left-1/2 h-[9.2rem] w-[11.6rem] -translate-x-1/2 overflow-hidden rounded-b-[1.15rem] rounded-t-[0.3rem]"
            style={{ background: `linear-gradient(160deg, ${paper}, ${soft})`, border: `1px solid rgb(${t.fg} / .14)`, boxShadow: "0 18px 30px -18px rgb(27 26 23 / .5), inset 0 -10px 18px -14px rgb(27 26 23 / .25)" }}
          >
            <span aria-hidden className="dotted-paper absolute inset-0 opacity-50" />
            <motion.span
              aria-hidden
              className="absolute left-1/2 top-0 h-full w-7"
              style={{ x: "-50%", background: ribbon, transformOrigin: "top center" }}
              animate={open ? { scaleY: 0 } : { scaleY: 1 }}
              transition={T(0.05, 0.5)}
            >
              <span className="absolute inset-y-0 left-1/2 w-[3px] -translate-x-1/2 bg-[#FFB627]" />
            </motion.span>
            <motion.span
              aria-hidden
              className="absolute inset-x-0 top-[2.35rem] h-6"
              style={{ background: ribbon }}
              animate={open ? { scaleX: 0 } : { scaleX: 1 }}
              transition={T(0.1, 0.5)}
            >
              <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 bg-[#FFB627]" />
            </motion.span>
            <span aria-hidden className="absolute inset-x-3 bottom-2 h-px bg-fg/10" />
          </span>

          {/* lid */}
          <motion.span
            aria-hidden
            className="absolute bottom-[8.95rem] left-1/2 flex h-[2.7rem] w-[12.4rem] items-center overflow-hidden rounded-[0.6rem]"
            style={{ x: "-50%", background: `linear-gradient(160deg, #FFF9EF, ${paper})`, border: `1px solid rgb(${t.fg} / .14)`, boxShadow: `0 10px 16px -10px rgb(27 26 23 / .4), inset 0 1px 0 rgb(255 255 255 / .8)` }}
            animate={open ? { y: reduce ? 0 : -92, x: "-34%", rotate: reduce ? 0 : -10, rotateX: reduce ? 0 : -46, rotateZ: reduce ? 0 : -8, opacity: 0 } : { y: 0, x: "-50%", rotate: 0, rotateX: 0, rotateZ: 0, opacity: 1 }}
            transition={T(0.6, 0.85)}
          >
            <span aria-hidden className="dotted-paper absolute inset-0 opacity-40" />
            <motion.span
              className="absolute inset-y-0 left-1/2 w-7"
              style={{ x: "-50%", background: ribbon }}
              animate={open ? { scaleY: 0 } : { scaleY: 1 }}
              transition={T(0.08, 0.45)}
            />
            <motion.span
              className="absolute inset-x-0 top-1/2 h-6"
              style={{ y: "-50%", background: ribbon }}
              animate={open ? { scaleX: 0 } : { scaleX: 1 }}
              transition={T(0.12, 0.45)}
            />
          </motion.span>

          {/* bow */}
          <motion.span
            aria-hidden
            className="absolute bottom-[10.9rem] left-1/2 block h-16 w-36"
            style={{ x: "-50%" }}
            animate={open ? { y: reduce ? 0 : -26, scale: reduce ? 1 : 0.7, opacity: 0 } : { y: 0, scale: 1, opacity: 1 }}
            transition={T(0.32, 0.5)}
          >
            <motion.span
              className="absolute left-0 top-1 h-11 w-[4.6rem] rounded-[100%] border-[7px]"
              style={{ borderColor: ribbon, background: `rgb(${t.accent} / .14)`, rotate: -22, transformOrigin: "right center" }}
              animate={open ? { rotate: -62, x: reduce ? 0 : -18, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.8, opacity: 0 } : { rotate: -22 }}
              transition={T(0.06, 0.55)}
            />
            <motion.span
              className="absolute right-0 top-1 h-11 w-[4.6rem] rounded-[100%] border-[7px]"
              style={{ borderColor: ribbon, background: `rgb(${t.accent} / .14)`, rotate: 22, transformOrigin: "left center" }}
              animate={open ? { rotate: 62, x: reduce ? 0 : 18, y: reduce ? 0 : -6, scale: reduce ? 1 : 0.8, opacity: 0 } : { rotate: 22 }}
              transition={T(0.1, 0.55)}
            />
            <motion.span
              className="absolute left-[3.05rem] top-[1.45rem] h-5 w-5"
              style={{ background: ribbon, rotate: 34, borderRadius: "4px" }}
              animate={open ? { scale: 0, rotate: 120, opacity: 0 } : { scale: 1, rotate: 34 }}
              transition={T(0.05, 0.35)}
            />
            <motion.span
              className="absolute left-[4.15rem] top-[1.2rem] h-7 w-6 rounded-[0.55rem] border border-fg/15"
              style={{ background: gold }}
              animate={open ? { scale: 0, rotate: 50, opacity: 0 } : { scale: 1, rotate: -6 }}
              transition={T(0.3, 0.4)}
            />
            <motion.span
              className="absolute left-[3.2rem] top-[2.6rem] h-10 w-4 rounded-b-[5px]"
              style={{ background: ribbon, rotate: -16, transformOrigin: "top center" }}
              animate={open ? { rotate: -52, x: reduce ? 0 : -8, y: 8, opacity: 0 } : { rotate: -16 }}
              transition={T(0.16, 0.5)}
            />
            <motion.span
              className="absolute left-[4.35rem] top-[2.7rem] h-11 w-4 rounded-b-[5px]"
              style={{ background: gold, rotate: 18, transformOrigin: "top center" }}
              animate={open ? { rotate: 56, x: reduce ? 0 : 8, y: 8, opacity: 0 } : { rotate: 18 }}
              transition={T(0.2, 0.5)}
            />
            <motion.span
              className="absolute left-[5.6rem] top-[2.9rem] flex -rotate-[14deg] items-center gap-1 rounded-[4px] border border-fg/20 bg-surface px-2 py-1 text-[8px] font-bold uppercase tracking-[0.18em] text-fg shadow-sm"
              animate={open ? { y: reduce ? 0 : 26, rotate: 24, opacity: 0 } : { y: 0, rotate: -14, opacity: 1 }}
              transition={T(0.24, 0.5)}
            >
              <span className="size-1.5 rounded-full border border-fg/40 bg-bg" />
              unwrap
            </motion.span>
          </motion.span>

          <span aria-hidden className="absolute bottom-[10.4rem] left-1/2 h-[2px] w-12 -translate-x-1/2 rounded-full bg-accent/40 blur-[1px]" />
        </motion.div>
      </button>

      {open && children && (
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 26, rotate: 0.8 }}
          animate={{ opacity: 1, y: 0, rotate: 0 }}
          transition={{ delay: reduce ? 0 : 0.98, duration: reduce ? 0 : 0.7, ease: EASE }}
          className="relative z-30 mt-8 w-full text-center"
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}
