export const MOODS = ["birthday", "anniversary", "newyear", "thankyou"] as const;
export type MoodId = (typeof MOODS)[number];

export const MOOD_LABELS: Record<MoodId, string> = {
  birthday: "Birthday",
  anniversary: "Anniversary",
  newyear: "New Year",
  thankyou: "Thank You",
};

export const REACTIONS = ["heart", "clap", "laugh"] as const;
export type Reaction = (typeof REACTIONS)[number];
export type ReactionCounts = Record<Reaction, number>;

export type TimelineItem = {
  date: string;
  title: string;
  note: string;
  photoUrl: string;
};

export type GiftExtras = {
  unlockAt: string | null;
  mood: MoodId | null;
  timeline: TimelineItem[];
};

export const EMPTY_EXTRAS: GiftExtras = { unlockAt: null, mood: null, timeline: [] };

export function emptyReactionCounts(): ReactionCounts {
  return { heart: 0, clap: 0, laugh: 0 };
}

export function isMood(v: unknown): v is MoodId {
  return typeof v === "string" && (MOODS as readonly string[]).includes(v);
}

export function isReaction(v: unknown): v is Reaction {
  return typeof v === "string" && (REACTIONS as readonly string[]).includes(v);
}
