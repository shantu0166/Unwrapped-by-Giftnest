"use client";
import { useEffect } from "react";

export default function SaveExtras({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `giftnest:extras:${slug}`;
    let raw: string | null = null;
    try {
      raw = window.sessionStorage.getItem(key);
    } catch {
      return;
    }
    if (!raw) return;
    try {
      window.sessionStorage.removeItem(key);
    } catch {
      /* storage unavailable */
    }
    try {
      const body = JSON.parse(raw) as object;
      void fetch("/api/extras", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, slug }),
        keepalive: true,
      }).catch(() => undefined);
    } catch {
      /* ignore malformed extras */
    }
  }, [slug]);
  return null;
}
