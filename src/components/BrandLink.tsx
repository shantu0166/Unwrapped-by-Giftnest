"use client";
import Link from "next/link";
import { useRef } from "react";

export default function BrandLink({ className = "", children }: { className?: string; children: React.ReactNode }) {
  const clicks = useRef<number[]>([]);

  return (
    <Link
      href="/"
      className={className}
      aria-label="GiftNest home"
      onClick={(e) => {
        const now = performance.now();
        clicks.current = [...clicks.current.filter((t) => now - t < 700), now];
        if (clicks.current.length >= 3) {
          e.preventDefault();
          clicks.current = [];
          window.dispatchEvent(new Event("giftnest:confetti-storm"));
        }
      }}
    >
      {children}
    </Link>
  );
}
