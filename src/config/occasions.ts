export const OCCASION_IDS = [
  "birthday",
  "anniversary",
  "thankyou",
  "congratulations",
  "festival",
  "friendship",
  "love",
  "apology",
  "getwell",
  "newyear",
] as const;

export type Occasion = (typeof OCCASION_IDS)[number];

export const DEFAULT_OCCASION: Occasion = "birthday";

export const OCCASION_LABELS: Record<Occasion, string> = {
  birthday: "Birthday",
  anniversary: "Anniversary",
  thankyou: "Thank You",
  congratulations: "Congratulations",
  festival: "Festival",
  friendship: "Friendship",
  love: "Love",
  apology: "Apology",
  getwell: "Get Well",
  newyear: "New Year",
};

export function isOccasion(value: unknown): value is Occasion {
  return typeof value === "string" && (OCCASION_IDS as readonly string[]).includes(value);
}

export const LOOKING_FORWARD_PROMPTS: Record<Occasion, string> = {
  birthday: "Something they're looking forward to this year",
  anniversary: "Something you're looking forward to together",
  thankyou: "Something they're looking forward to this year",
  congratulations: "Something they're looking forward to next",
  festival: "Something they're looking forward to this festive year",
  friendship: "Something you're both looking forward to this year",
  love: "Something you're looking forward to together this year",
  apology: "Something better you're looking forward to together",
  getwell: "Something they're looking forward to feeling better for",
  newyear: "Something they're looking forward to in the new year",
};

export function wishLine(occasion: Occasion): { before: string; after: string } {
  const prompts: Record<Occasion, string> = {
    birthday: " this year.",
    anniversary: " in all the years ahead.",
    thankyou: " — and all the little things you do.",
    congratulations: " and everything that comes next.",
    festival: " this festive season and beyond.",
    friendship: " this year and always.",
    love: " this year and every one after.",
    apology: " and a fresh start.",
    getwell: " and brighter days ahead.",
    newyear: " in the new year.",
  };
  return { before: "Here's to ", after: prompts[occasion] };
}
