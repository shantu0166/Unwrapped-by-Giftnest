import type { Occasion } from "./occasions";

export type Motif =
  | "seal"
  | "bow"
  | "letter"
  | "confetti"
  | "garland"
  | "year"
  | "cake"
  | "balloon"
  | "rings"
  | "bouquet"
  | "thanks"
  | "flower"
  | "trophy"
  | "star"
  | "diya"
  | "kite"
  | "knot"
  | "sun"
  | "heart"
  | "rose"
  | "olive"
  | "sunrise"
  | "leaf";

export type Template = {
  id: string;
  occasion: Occasion;
  motif: Motif;
  name: string;
  note: string;
  bg: string;
  fg: string;
  accent: string;
  greeting: string;
  message: string;
};

export const templates: readonly Template[] = [
  { id: "midnight", occasion: "newyear", motif: "seal", name: "Wax seal", note: "A folded letter closed with coral wax", bg: "linear-gradient(165deg,#FFF4E3,#F3D9BE)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "Happy New Year", message: "The first minute of the new year is yours." },
  { id: "champagne", occasion: "newyear", motif: "bow", name: "Ribbon bow", note: "A hand-tied marigold bow", bg: "linear-gradient(170deg,#FFE9C0,#FFB627)", fg: "#3B2A12", accent: "#FFF8EC", greeting: "Cheers to you", message: "Here's to a year that sparkles." },
  { id: "letter", occasion: "newyear", motif: "letter", name: "Love post", note: "A stitched postcard in ribbon coral", bg: "linear-gradient(160deg,#FF8A7F,#FF4B3E)", fg: "#FFF7EE", accent: "#FFE08A", greeting: "Dear you,", message: "Thank you for being part of my year." },
  { id: "fireworks", occasion: "newyear", motif: "confetti", name: "Paper confetti", note: "Hand-cut confetti that tumbles down", bg: "linear-gradient(180deg,#E4F0DE,#BFD8B8)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "Hello, new year", message: "May your year be loud with good news." },
  { id: "arch", occasion: "newyear", motif: "garland", name: "Marigold toran", note: "Swaying paper garlands for elders", bg: "linear-gradient(175deg,#FFD36E,#F5A623)", fg: "#3B2410", accent: "#FF4B3E", greeting: "Naya saal mubarak", message: "Good health and happiness to the whole home." },
  { id: "numeral", occasion: "newyear", motif: "year", name: "Big year", note: "Block-printed new year, bold and warm", bg: "linear-gradient(150deg,#FFECD0,#FFCF8F)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "New year, same us", message: "Another one together. Lucky me." },

  { id: "birthday-cake", occasion: "birthday", motif: "cake", name: "Candle cake", note: "A hand-drawn cake with a wish on top", bg: "linear-gradient(160deg,#FFF0E6,#FFD9C2)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "Happy Birthday", message: "Make a wish — this year is yours." },
  { id: "birthday-balloons", occasion: "birthday", motif: "balloon", name: "Paper balloons", note: "A bunch of balloons floating up", bg: "linear-gradient(165deg,#E7F4F1,#BFD8B8)", fg: "#1B1A17", accent: "#FFB627", greeting: "Many happy returns", message: "Here's to cake, laughter and your kind of year." },

  { id: "anniversary-rings", occasion: "anniversary", motif: "rings", name: "Two rings", note: "Warm gold rings resting together", bg: "linear-gradient(165deg,#FFF1E8,#F4C7B8)", fg: "#1B1A17", accent: "#C4563E", greeting: "Happy Anniversary", message: "Still choosing each other, year after year." },
  { id: "anniversary-bouquet", occasion: "anniversary", motif: "bouquet", name: "Paper bouquet", note: "A hand-tied bouquet in warm ivory", bg: "linear-gradient(160deg,#FFF8EC,#F1D8B5)", fg: "#3B2A12", accent: "#C4563E", greeting: "To many more", message: "Every year with you is my favourite one." },

  { id: "thankyou-note", occasion: "thankyou", motif: "thanks", name: "Thank you note", note: "A small envelope sealed with a heart", bg: "linear-gradient(160deg,#EEF6EA,#CFE3C8)", fg: "#1B1A17", accent: "#4E8C70", greeting: "Thank you", message: "For showing up in the way you always do." },
  { id: "thankyou-bloom", occasion: "thankyou", motif: "flower", name: "Little bloom", note: "A paper flower for a kind person", bg: "linear-gradient(165deg,#FFF6E3,#F3DDB4)", fg: "#3B2A12", accent: "#4E8C70", greeting: "So grateful", message: "Your kindness made all the difference." },

  { id: "congrats-trophy", occasion: "congratulations", motif: "trophy", name: "Little trophy", note: "A golden paper trophy to toast", bg: "linear-gradient(160deg,#FFF4D6,#F4DC9B)", fg: "#3B2A12", accent: "#D69E2E", greeting: "Congratulations", message: "You worked for it — and it shows." },
  { id: "congrats-star", occasion: "congratulations", motif: "star", name: "Gold star", note: "A bright star on deep midnight paper", bg: "linear-gradient(160deg,#22304A,#34456A)", fg: "#FFF7EE", accent: "#FFD166", greeting: "Well done!", message: "The next chapter is lucky to have you." },

  { id: "festival-diya", occasion: "festival", motif: "diya", name: "Clay diya", note: "A little lamp glowing in marigold", bg: "linear-gradient(165deg,#FFF0C9,#F5B84A)", fg: "#3B2410", accent: "#E07A22", greeting: "Happy festivities", message: "May the whole home glow with good news." },
  { id: "festival-kite", occasion: "festival", motif: "kite", name: "Paper kite", note: "A bright kite dancing in the breeze", bg: "linear-gradient(170deg,#DFF1F7,#BFD8B8)", fg: "#1B1A17", accent: "#C43E4E", greeting: "Festive wishes", message: "May your days be bright and your sweets sweeter." },

  { id: "friendship-knot", occasion: "friendship", motif: "knot", name: "Friendship band", note: "A hand-tied thread in sunny colours", bg: "linear-gradient(165deg,#FFF4D9,#F3D9A8)", fg: "#3B2A12", accent: "#3E8E86", greeting: "For my friend", message: "Some people make everything feel easier." },
  { id: "friendship-sun", occasion: "friendship", motif: "sun", name: "Sunny days", note: "A warm paper sun for a good human", bg: "linear-gradient(160deg,#FFF6D8,#FFD987)", fg: "#3B2A12", accent: "#E0A23B", greeting: "Always in my corner", message: "Here's to inside jokes and long overdue plans." },

  { id: "love-heart", occasion: "love", motif: "heart", name: "Sealed with love", note: "A hand-cut heart in soft blush", bg: "linear-gradient(160deg,#FFEDEB,#F8C4C9)", fg: "#4A1E24", accent: "#E14A5C", greeting: "With all my love", message: "You make ordinary days feel like a favourite song." },
  { id: "love-rose", occasion: "love", motif: "rose", name: "One paper rose", note: "A single folded rose in warm coral", bg: "linear-gradient(165deg,#FFE9DD,#F5B7A8)", fg: "#4A1E24", accent: "#E14A5C", greeting: "You and me", message: "Today, tomorrow and all the small moments between." },

  { id: "apology-olive", occasion: "apology", motif: "olive", name: "Olive branch", note: "A quiet olive sprig on soft paper", bg: "linear-gradient(165deg,#F3F1FA,#D9D4EE)", fg: "#2A2640", accent: "#7C6CC4", greeting: "I'm sorry", message: "I'd like to make this right, if you'll let me." },
  { id: "apology-flower", occasion: "apology", motif: "flower", name: "A gentle flower", note: "A soft bloom to say it sincerely", bg: "linear-gradient(160deg,#F7F4FF,#E2DDF4)", fg: "#2A2640", accent: "#7C6CC4", greeting: "Let's start again", message: "I heard you, and I'm sorry. Your move, no rush." },

  { id: "getwell-sunrise", occasion: "getwell", motif: "sunrise", name: "Get well sunrise", note: "A pale sunrise for brighter mornings", bg: "linear-gradient(165deg,#FFF4E6,#F7D9B8)", fg: "#3B2A12", accent: "#F2A83B", greeting: "Sending you strength", message: "Take it slow — brighter days are coming." },
  { id: "getwell-leaf", occasion: "getwell", motif: "leaf", name: "Healing sprig", note: "A soft green sprig for recovery", bg: "linear-gradient(160deg,#EEF6EA,#C9DEC2)", fg: "#1B1A17", accent: "#4E8C70", greeting: "Feel better soon", message: "Wishing you rest, warm soup and better mornings." },
];

export const defaultTemplateFor = (occasion: Occasion): Template =>
  templates.find((t) => t.occasion === occasion) ?? templates[0];

export const templatesForOccasion = (occasion: Occasion): Template[] =>
  templates.filter((t) => t.occasion === occasion);
