import type { ReactionCounts } from "./extras-types";

export type WrappedStats = {
  year: number;
  totalEvents: number;
  created: number;
  opened: number;
  shared: number;
  reactions: number;
  reactionBreakdown: ReactionCounts;
  planPurchased: number;
  topOccasion: string | null;
  occasions: Array<{ occasion: string; count: number }>;
  plans: Record<string, number>;
  preview: boolean;
};
