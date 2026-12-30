"use client";
import { useEffect } from "react";
import { playSound } from "@/lib/sound";

export default function SuccessChime() {
  useEffect(() => {
    const id = window.setTimeout(() => playSound("chime"), 280);
    return () => window.clearTimeout(id);
  }, []);
  return null;
}
