import type { CSSProperties } from "react";
import type { Motif, Template } from "@/config/templates";

const n = (k: number) => Array.from({ length: k }, (_, i) => i);
const delay = (s: number): CSSProperties => ({ animationDelay: `${s}s` });
const year = new Date().getFullYear();

function Art({ motif, accent }: { motif: Motif; accent: string }) {
  if (motif === "seal")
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
  if (motif === "bow")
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
  if (motif === "letter")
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
  if (motif === "confetti")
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
  if (motif === "garland")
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
  if (motif === "year")
    return (
      <div className="absolute inset-x-0 top-[6%] flex justify-center">
        <div className="relative" style={{ transform: "rotate(-4deg)" }}>
          <span aria-hidden className="absolute inset-0 font-display font-bold leading-none text-accent" style={{ fontSize: "38cqw", transform: "translate(4cqw, 3cqw)" }}>{year}</span>
          <span className="relative block font-display font-bold leading-none" style={{ fontSize: "38cqw", color: "var(--tpl-fg)" }}>{year}</span>
        </div>
      </div>
    );
  if (motif === "cake")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[7%] w-full" fill="none">
        <g className="float">
          <rect x="24" y="36" width="52" height="24" rx="6" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".18" />
          <path d="M24 42c8 5 12-4 20 0s12 5 20 0 8 4 12 1v6c-8 4-12-4-20 0s-12 5-20 0-8 4-12 1z" fill={accent} opacity=".85" />
          <path d="M50 36V22" stroke="#1B1A17" strokeOpacity=".45" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 22c-4-4 0-8 0-8s4 4 0 8z" fill={accent} />
          <circle cx="36" cy="50" r="2" fill={accent} />
          <circle cx="50" cy="52" r="2" fill={accent} />
          <circle cx="64" cy="50" r="2" fill={accent} />
        </g>
      </svg>
    );
  if (motif === "balloon")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 8px" }}>
          <ellipse cx="34" cy="27" rx="13" ry="17" fill={accent} stroke="#1B1A17" strokeOpacity=".18" />
          <ellipse cx="66" cy="31" rx="11" ry="15" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".18" />
          <path d="M34 44c-3 8-2 12 5 18M66 46c2 7 0 10-5 16" stroke="#1B1A17" strokeOpacity=".3" strokeWidth="1.2" strokeLinecap="round" />
          <circle cx="30" cy="21" r="3" fill="#FFF9EF" opacity=".5" />
        </g>
      </svg>
    );
  if (motif === "rings")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[8%] w-full" fill="none">
        <g className="float">
          <circle cx="39" cy="37" r="15" stroke={accent} strokeWidth="5" />
          <circle cx="61" cy="39" r="15" stroke="#D9A441" strokeWidth="5" />
          <path d="M39 20l4-7 4 7z" fill={accent} stroke="#1B1A17" strokeOpacity=".15" strokeWidth="1" />
        </g>
      </svg>
    );
  if (motif === "bouquet")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[6%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 62px" }}>
          <path d="M50 58C46 46 38 40 34 28M50 58c4-12 12-18 16-30M50 58V31" stroke="#4E8C70" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="34" cy="24" r="7" fill={accent} />
          <circle cx="66" cy="24" r="7" fill="#F2A83B" />
          <circle cx="50" cy="22" r="8" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".18" />
          <path d="M42 56h16l-4 10h-8z" fill="#F6EFE4" stroke="#1B1A17" strokeOpacity=".18" />
        </g>
      </svg>
    );
  if (motif === "thanks")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[7%] w-full" fill="none">
        <g className="float">
          <rect x="24" y="16" width="52" height="38" rx="5" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".18" />
          <path d="M34 29h32M34 37h24" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity=".7" />
          <path d="M50 48c-9-5-6-13 0-8.5 6-4.5 9 3.5 0 8.5z" fill={accent} />
        </g>
      </svg>
    );
  if (motif === "flower")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 62px" }}>
          <path d="M50 60V32" stroke="#4E8C70" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 46c-10-2-14-8-14-8 8-1 12 3 14 8z" fill="#7AA874" />
          {n(6).map((i) => (
            <ellipse key={i} cx="50" cy="22" rx="5" ry="10" fill={accent} opacity=".85" transform={`rotate(${i * 60} 50 28)`} />
          ))}
          <circle cx="50" cy="28" r="5" fill="#F2A83B" />
        </g>
      </svg>
    );
  if (motif === "trophy")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="float">
          <path d="M36 16h28v16c0 10-6 15-14 15s-14-5-14-15V16z" fill={accent} />
          <path d="M36 21H26c0 9 4 13 10 13M64 21h10c0 9-4 13-10 13" stroke="#D9A441" strokeWidth="3" />
          <rect x="46" y="47" width="8" height="8" fill="#D9A441" />
          <rect x="38" y="55" width="24" height="5" rx="2" fill="#1B1A17" opacity=".35" />
        </g>
      </svg>
    );
  if (motif === "star")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="float">
          <path d="M50 10l7.5 16 17.5 2.2-12.8 12 3.3 17.3L50 49.2 34.5 57.5l3.3-17.3L25 28.2 42.5 26 50 10z" fill={accent} stroke="#FFF7EE" strokeOpacity=".4" />
          <circle cx="24" cy="16" r="2.5" fill={accent} opacity=".7" />
          <circle cx="78" cy="48" r="2" fill={accent} opacity=".7" />
        </g>
      </svg>
    );
  if (motif === "diya")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[8%] w-full" fill="none">
        <g className="float">
          <path d="M24 38c0 12 10 20 26 20s26-8 26-20c-8 4-16 6-26 6s-18-2-26-6z" fill={accent} />
          <path d="M20 38c6 4 14 6 30 6s24-2 30-6" stroke="#1B1A17" strokeOpacity=".25" strokeWidth="1.5" />
          <path d="M50 32c-5-6 0-12 0-16 0 4 5 10 0 16z" fill="#FFB627" />
          <path d="M30 44c4 6 10 8 20 8s16-2 20-8" stroke="#FFF9EF" strokeOpacity=".5" strokeWidth="1.5" strokeDasharray="2 3" />
        </g>
      </svg>
    );
  if (motif === "kite")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[4%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 8px" }}>
          <path d="M50 8l20 20-20 26-20-26z" fill={accent} stroke="#1B1A17" strokeOpacity=".25" />
          <path d="M50 8v46M30 28h40" stroke="#FFF9EF" strokeOpacity=".55" strokeWidth="1" />
          <path d="M50 54c4 4-4 6 0 10" stroke="#1B1A17" strokeOpacity=".35" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    );
  if (motif === "knot")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[8%] w-full" fill="none">
        <g className="float">
          <path d="M22 46c10-18 46-18 56 0" stroke={accent} strokeWidth="6" strokeLinecap="round" />
          <path d="M22 46c10 8 20 8 28 0s18-8 28 0" stroke="#F2A83B" strokeWidth="4" strokeLinecap="round" opacity=".9" />
          <circle cx="50" cy="38" r="6" fill="#FFF9EF" stroke="#1B1A17" strokeOpacity=".2" />
          <path d="M48 36c-3-3-6 0-3 3l3 2 3-2c3-3 0-6-3-3z" fill={accent} />
        </g>
      </svg>
    );
  if (motif === "sun")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="float">
          <circle cx="50" cy="34" r="13" fill={accent} />
          {n(8).map((i) => (
            <path key={i} d="M50 10v8" stroke={accent} strokeWidth="3" strokeLinecap="round" transform={`rotate(${i * 45} 50 34)`} />
          ))}
          <path d="M30 56c10 4 30 4 40 0" stroke="#1B1A17" strokeOpacity=".25" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  if (motif === "heart")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[6%] w-full" fill="none">
        <g className="float">
          <path d="M50 56C30 42 24 30 32 22c6-6 15-3 18 4 3-7 12-10 18-4 8 8 2 20-18 34z" fill={accent} />
          <path d="M50 56C30 42 24 30 32 22c6-6 15-3 18 4 3-7 12-10 18-4 8 8 2 20-18 34z" stroke="#FFF9EF" strokeOpacity=".45" strokeWidth="1.2" />
        </g>
      </svg>
    );
  if (motif === "rose")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 62px" }}>
          <path d="M50 60V31" stroke="#4E8C70" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M50 45c-8 0-12-4-12-4 8-2 12 1 12 4z" fill="#7AA874" />
          <circle cx="50" cy="24" r="11" fill={accent} />
          <path d="M44 22c3-4 9-4 12 0M45 28c3 3 7 3 10 0M50 15c5 4 5 14 0 18" stroke="#FFF9EF" strokeOpacity=".55" strokeWidth="1.2" />
        </g>
      </svg>
    );
  if (motif === "olive")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[6%] w-full" fill="none">
        <g className="sway" style={{ transformOrigin: "50px 60px" }}>
          <path d="M50 58C44 42 36 32 26 24M50 58c6-14 14-24 24-32" stroke="#4E8C70" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 34c-4-6-2-10 0-12 4 3 5 8 0 12zM68 34c4-6 2-10 0-12-4 3-5 8 0 12z" fill="#7AA874" />
          <path d="M42 46c-4-4-4-9-3-11 4 2 6 6 3 11zM58 46c4-4 4-9 3-11-4 2-6 6-3 11z" fill={accent} opacity=".85" />
          <circle cx="38" cy="26" r="2.5" fill={accent} />
          <circle cx="62" cy="26" r="2.5" fill={accent} />
        </g>
      </svg>
    );
  if (motif === "sunrise")
    return (
      <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[5%] w-full" fill="none">
        <g className="float">
          <path d="M22 50h56" stroke="#1B1A17" strokeOpacity=".2" strokeWidth="1.5" />
          <path d="M30 50c0-12 9-20 20-20s20 8 20 20" fill={accent} opacity=".9" />
          <path d="M50 12v8M28 20l5 6M72 20l-5 6" stroke={accent} strokeWidth="2.6" strokeLinecap="round" />
          <path d="M18 56h64" stroke="#4E8C70" strokeOpacity=".55" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    );
  return (
    <svg viewBox="0 0 100 70" className="absolute inset-x-0 top-[6%] w-full" fill="none">
      <g className="sway" style={{ transformOrigin: "50px 60px" }}>
        <path d="M50 60V22" stroke="#4E8C70" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M50 42c-12-2-18-10-18-18 12 0 18 6 18 18z" fill={accent} />
        <path d="M50 34c12-2 18-10 18-18-12 0-18 6-18 18z" fill="#7AA874" />
        <path d="M50 52c-8-1-12-5-12-5 8-1 12 2 12 5z" fill="#7AA874" opacity=".8" />
      </g>
    </svg>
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
      <div aria-hidden><Art motif={t.motif} accent={t.accent} /></div>
      <p className="relative mt-2 font-display text-[10.5cqw] font-semibold leading-[0.95] tracking-[-0.035em]">{t.greeting}</p>
      <p className="relative mt-2.5 font-sans text-[4.4cqw] leading-relaxed opacity-80">{t.message}</p>
    </div>
  );
}
