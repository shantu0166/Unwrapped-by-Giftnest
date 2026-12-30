import type { CSSProperties, ReactNode } from "react";
import { themes, type Occasion } from "@/config/themes";

export default function ThemeScope({ occasion, className = "", ambient = false, children }: { occasion: Occasion; className?: string; ambient?: boolean; children: ReactNode }) {
  const t = themes[occasion];
  const vars = {
    "--bg": t.bg, "--surface": t.surface, "--fg": t.fg, "--muted": t.muted,
    "--accent": t.accent, "--accent2": t.accent2, "--soft": t.soft, "--onaccent": t.onaccent,
    "--display": "var(--font-fraunces), Georgia, serif",
  } as CSSProperties;
  return (
    <div data-theme={occasion} data-ambient-occasion={ambient ? occasion : undefined} style={vars} className={`bg-bg font-sans text-fg antialiased ${className}`}>
      {children}
    </div>
  );
}
