import { OCCASION_LABELS, type Occasion } from "./occasions";

type Theme = {
  name: string;
  bg: string; surface: string; fg: string; muted: string;
  accent: string; accent2: string; soft: string; onaccent: string;
  font: "fraunces";
  confetti: string[];
  shape: "dot" | "strip" | "petal" | "sparkle";
  live: boolean;
};

const paper = { bg: "246 239 228", surface: "251 247 239", fg: "27 26 23", muted: "107 98 88", onaccent: "255 250 243" };
const pistachio = "191 216 184";

const t = (name: string, accent: string, accent2: string, confetti: string[], shape: Theme["shape"] = "strip", live = false): Theme =>
  ({ name, ...paper, accent, accent2, soft: pistachio, font: "fraunces", confetti, shape, live });

export const themes: Record<Occasion, Theme> = {
  birthday: t(OCCASION_LABELS.birthday, "255 75 62", "255 182 39", ["#FF4B3E", "#FFB627", "#BFD8B8", "#FFE08A"], "strip", true),
  anniversary: t(OCCASION_LABELS.anniversary, "196 86 62", "214 158 46", ["#C4563E", "#D69E2E", "#F6EFE4", "#F4C7B8"], "petal", true),
  thankyou: t(OCCASION_LABELS.thankyou, "78 140 112", "242 168 59", ["#4E8C70", "#F2A83B", "#BFD8B8", "#F6EFE4"], "sparkle", true),
  congratulations: t(OCCASION_LABELS.congratulations, "44 82 130", "224 162 59", ["#2C5282", "#E0A23B", "#BFD8B8", "#F6EFE4"], "sparkle", true),
  festival: t(OCCASION_LABELS.festival, "224 122 34", "196 62 78", ["#E07A22", "#C43E4E", "#FFB627", "#BFD8B8"], "dot", true),
  friendship: t(OCCASION_LABELS.friendship, "224 162 59", "62 142 134", ["#E0A23B", "#3E8E86", "#BFD8B8", "#F6EFE4"], "strip", true),
  love: t(OCCASION_LABELS.love, "225 74 92", "247 160 170", ["#E14A5C", "#F7A0AA", "#FFE08A", "#F6EFE4"], "petal", true),
  apology: t(OCCASION_LABELS.apology, "124 108 196", "122 154 132", ["#7C6CC4", "#7A9A84", "#DDD8F2", "#F6EFE4"], "dot", true),
  getwell: t(OCCASION_LABELS.getwell, "78 140 112", "242 168 59", ["#4E8C70", "#F2A83B", "#BFD8B8", "#F6EFE4"], "sparkle", true),
  newyear: t(OCCASION_LABELS.newyear, "255 75 62", "255 182 39", ["#FF4B3E", "#FFB627", "#BFD8B8", "#F6EFE4"], "strip", true),
};

export type { Theme, Occasion };
