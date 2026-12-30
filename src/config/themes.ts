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
const coral = "255 75 62";
const marigold = "255 182 39";
const pistachio = "191 216 184";

const t = (name: string, accent: string, accent2: string, confetti: string[], shape: Theme["shape"] = "strip", live = false): Theme =>
  ({ name, ...paper, accent, accent2, soft: pistachio, font: "fraunces", confetti, shape, live });

export const themes = {
  newyear: t("New Year", coral, marigold, ["#FF4B3E", "#FFB627", "#BFD8B8", "#F6EFE4"], "strip", true),
  sankranti: t("Makar Sankranti and Pongal", marigold, coral, ["#FFB627", "#FF4B3E", "#BFD8B8"], "dot"),
  valentine: t("Valentine's Day", coral, "255 138 127", ["#FF4B3E", "#FF8A7F", "#FFE08A", "#F6EFE4"], "petal"),
  holi: t("Holi", coral, marigold, ["#FF4B3E", "#FFB627", "#BFD8B8", "#FFE08A"], "dot"),
  rakhi: t("Raksha Bandhan", "196 86 62", marigold, ["#C4563E", "#FFB627", "#BFD8B8"], "dot"),
  diwali: t("Diwali", marigold, coral, ["#FFB627", "#FF4B3E", "#FFE08A", "#F6EFE4"], "dot"),
  birthday: t("Birthday", "255 75 62", "255 182 39", ["#FF4B3E", "#FFB627", "#BFD8B8", "#FFE08A"], "strip"),
  anniversary: t("Anniversary", "196 86 62", "255 182 39", ["#C4563E", "#FFB627", "#F6EFE4"], "petal"),
  thankyou: t("Thank You", "78 140 112", "242 168 59", ["#4E8C70", "#F2A83B", "#BFD8B8", "#F6EFE4"], "sparkle"),
} satisfies Record<string, Theme>;

export type Occasion = keyof typeof themes;
export type { Theme };
