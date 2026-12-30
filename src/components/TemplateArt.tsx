import type { CSSProperties } from "react";
import type { Template } from "@/config/templates";

const n = (k: number) => Array.from({ length: k }, (_, i) => i);
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });

function Art({ id, accent }: { id: Template["id"]; accent: string }) {
  if (id === "midnight")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[7%] w-full" fill="none">
        <g className="float">
          <rect x="22" y="18" width="56" height="38" rx="3" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".18" />
          <path d="M22 20l28 20 28-20" stroke="#1B1A17" strokeOpacity=".3" strokeWidth="1" />
          <path d="M27 54c8-2 12-6 14-11M73 54c-8-2-12-6-14-11" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="50" cy="42" r="9" fill={accent} />
          <circle cx="50" cy="42" r="5.5" stroke="#FFF3E8" strokeOpacity=".65" strokeWidth="1" strokeDasharray="1.5 2" />
          <path d="M50 39.5c-2-2.5-5.5-.5-2.5 2.5L50 44l2.5-2c3-3-.5-5-2.5-2.5z" fill="#FFF3E8" />
        </g>
      </svg>
    );
  if (id === "champagne")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[4%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 20px" }}>
          <path d="M50 22C38 6 18 10 24 24c4 9 16 7 26-2z" fill="#FFF8EC" stroke="#1B1A17" strokeOpacity=".22" strokeWidth="1" />
          <path d="M50 22c12-16 32-12 26 2-4 9-16 7-26-2z" fill="#FFF8EC" stroke="#1B1A17" strokeOpacity=".22" strokeWidth="1" />
          <path d="M48 26c-8 6-14 16-16 26M52 26c8 6 14 16 16 26" stroke={accent} strokeWidth="3.4" strokeLinecap="round" />
          <circle cx="50" cy="22" r="6" fill={accent} stroke="#1B1A17" strokeOpacity=".2" />
        </g>
      </svg>
    );
  if (id === "letter")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[7%] w-full" fill="none">
        <g className="float">
          <rect x="24" y="14" width="52" height="40" rx="4" fill="#FFF7EE" />
          <rect x="28" y="18" width="44" height="32" rx="2.5" stroke="#FF4B3E" strokeOpacity=".7" strokeWidth=".9" strokeDasharray="2.2 2.2" />
          <path d="M50 44c-11-6.5-8-16 0-10.5 8-5.5 11 4 0 10.5z" fill={accent} />
          <circle cx="73" cy="15" r="9" stroke="#FFF7EE" strokeWidth="1.4" strokeDasharray="2.5 2" className="spin" style={{ transformOrigin: "73px 15px" }} />
        </g>
      </svg>
    );
  if (id === "fireworks")
    return (
      <>
        {n(22).map((i) => {
          const colors = ["#FF4B3E", "#FFB627", "#FFF6E8", "#1B1A17"];
          return (
            <span key={i} className="float absolute" style={{ left: `${5 + ((i * 23) % 88)}%`, top: `${3 + ((i * 19) % 46)}%`, ...delay(-(i % 7) * 0.45) }}>
              <span className="block" style={{ width: `${2.6 + (i % 3) * 1.2}cqw`, height: `${1.1 + (i % 2) * 0.7}cqw`, borderRadius: i % 4 === 0 ? "999px" : "2px", background: colors[i % colors.length], transform: `rotate(${i * 37}deg)`, opacity: 0.9 }} />
            </span>
          );
        })}
      </>
    );
  if (id === "arch")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-0 w-full" fill="none">
        <path d="M4 4C20 16 34 16 50 6c16 10 30 10 46-2" stroke="#3E5C3A" strokeOpacity=".55" strokeWidth="1" />
        {n(9).map((i) => (
          <g key={i} className="sway" style={{ animationDelay: `${-i * 0.32}s`, transformOrigin: `${10 + i * 10}px 6px` }}>
            <path d={`M${10 + i * 10} 6v${8 + (i % 3) * 5}`} stroke="#3E5C3A" strokeOpacity=".45" strokeWidth=".8" />
            {n(3 + (i % 3)).map((j) => (
              <circle key={j} cx={10 + i * 10} cy={15 + (i % 3) * 5 + j * 4.6} r="3.1" fill={j % 2 ? "#FF4B3E" : "#FFC64A"} stroke="#B86E0B" strokeOpacity=".25" strokeWidth=".4" />
            ))}
            <path d={`M${10 + i * 10} ${20 + (i % 3) * 5} l4 3 l-4 3 l-4 -3z`} fill="#5F8F58" />
          </g>
        ))}
      </svg>
    );
  return (
    <div className="absolute inset-x-0 top-[6%] flex justify-center">
      <div className="relative" style={{ transform: "rotate(-4deg)" }}>
        <span aria-hidden className="absolute inset-0 font-display font-bold leading-none text-accent" style={{ fontSize: "38cqw", transform: "translate(4cqw, 3cqw)" }}>2027</span>
        <span className="relative block font-display font-bold leading-none" style={{ fontSize: "38cqw", color: "var(--tpl-fg)" }}>2027</span>
      </div>
    </div>
  );
}

export default function TemplateArt({ t }: { t: Template }) {
  return (
    <div
      className="card-shine relative mx-auto flex aspect-[4/5] w-full max-w-sm flex-col justify-end overflow-hidden rounded-[1.5rem] p-[8%] text-center shadow-paper ring-1 ring-fg/10"
      style={{ background: t.bg, color: t.fg, "--a": t.accent, "--tpl-fg": t.fg, containerType: "inline-size", fontFamily: "var(--font-sans)" } as CSSProperties}
    >
      <span aria-hidden className="absolute right-[-8%] top-[-9%] h-32 w-32 rounded-full border border-fg/10 opacity-60" />
      <span aria-hidden className="absolute bottom-[-16%] left-[-10%] h-40 w-40 rounded-full border border-fg/10 opacity-50" />
      <div aria-hidden className="pointer-events-none absolute inset-[4.5%] rounded-[1.1rem] border border-dashed border-fg/15" />
      <span aria-hidden className="tape tape-soft left-1/2 top-[-0.7rem] -translate-x-1/2 -rotate-3 !w-20 !h-6" />
      <div aria-hidden><Art id={t.id} accent={t.accent} /></div>
      <p className="relative mt-2 font-display text-[10.5cqw] font-semibold leading-[0.95] tracking-[-0.035em]">{t.greeting}</p>
      <p className="relative mt-2.5 font-sans text-[4.4cqw] leading-relaxed opacity-80">{t.message}</p>
    </div>
  );
}
