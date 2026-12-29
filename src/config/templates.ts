export const templates = [
  { id: "midnight", name: "Wax seal", note: "A folded letter closed with coral wax", bg: "linear-gradient(165deg,#FFF4E3,#F3D9BE)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "Happy New Year", message: "The first minute of 2027 is yours." },
  { id: "champagne", name: "Ribbon bow", note: "A hand-tied marigold bow", bg: "linear-gradient(170deg,#FFE9C0,#FFB627)", fg: "#3B2A12", accent: "#FFF8EC", greeting: "Cheers to you", message: "Here's to a year that sparkles." },
  { id: "letter", name: "Love post", note: "A stitched postcard in ribbon coral", bg: "linear-gradient(160deg,#FF8A7F,#FF4B3E)", fg: "#FFF7EE", accent: "#FFE08A", greeting: "Dear you,", message: "Thank you for being part of my year." },
  { id: "fireworks", name: "Paper confetti", note: "Hand-cut confetti that tumbles down", bg: "linear-gradient(180deg,#E4F0DE,#BFD8B8)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "Hello, 2027", message: "May your year be loud with good news." },
  { id: "arch", name: "Marigold toran", note: "Swaying paper garlands for elders", bg: "linear-gradient(175deg,#FFD36E,#F5A623)", fg: "#3B2410", accent: "#FF4B3E", greeting: "Naya saal mubarak", message: "Good health and happiness to the whole home." },
  { id: "numeral", name: "Big year", note: "Block-printed 2027, bold and warm", bg: "linear-gradient(150deg,#FFECD0,#FFCF8F)", fg: "#1B1A17", accent: "#FF4B3E", greeting: "New year, same us", message: "Another one together. Lucky me." },
] as const;

export type Template = (typeof templates)[number];
