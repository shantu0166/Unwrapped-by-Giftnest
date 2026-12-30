import { playSound } from "@/lib/sound";

// A short rising chime made in the browser, so there is no audio file to load.
export function chime() {
  playSound("chime");
}
