export type PlanId = "free" | "plus" | "premium";
export type ThemeAccess = "basic" | "all";

export type PlanLimits = {
  gifts: number;
  themes: ThemeAccess;
  text: boolean;
  photo: boolean;
  music: boolean;
  video: boolean;
  customAnimation: boolean;
  password: boolean;
  badge: boolean;
};

export type Plan = {
  id: PlanId;
  name: string;
  price: number;
  features: readonly string[];
  limits: PlanLimits;
  expiryDays: number;
  comingSoon: boolean;
};

export type PlanFeatureKey = "text" | "themes" | "photo" | "music" | "video" | "customAnimation" | "password";

export type PlanFeature = {
  key: PlanFeatureKey;
  label: string;
  minPlan: PlanId;
};

export const basicThemeIds = [
  "midnight",
  "champagne",
  "letter",
  "birthday-cake",
  "anniversary-rings",
  "thankyou-note",
  "congrats-trophy",
  "festival-diya",
  "friendship-knot",
  "love-heart",
  "apology-olive",
  "getwell-sunrise",
] as const;

export function expiryLabel(days: number) {
  if (days === 365) return "1 year";
  if (days > 365 && days % 365 === 0) return `${days / 365} years`;
  return `${days} days`;
}

export function formatPrice(paise: number) {
  if (paise === 0) return "Free";
  return `\u20B9${(paise / 100).toLocaleString("en-IN")}`;
}

export const plans: readonly Plan[] = [
  {
    id: "free",
    name: "Free",
    price: 0,
    features: [
      "1 gift",
      "Basic wrap themes",
      "Text message only",
      `Link valid for ${expiryLabel(7)}`,
      'Small "Made with GiftNest" badge',
    ],
    limits: {
      gifts: 1,
      themes: "basic",
      text: true,
      photo: false,
      music: false,
      video: false,
      customAnimation: false,
      password: false,
      badge: true,
    },
    expiryDays: 7,
    comingSoon: false,
  },
  {
    id: "plus",
    name: "Plus",
    price: 9900,
    features: ["1 gift", "All wrap themes", "Photo + music", `Link valid for ${expiryLabel(90)}`, "No badge"],
    limits: {
      gifts: 1,
      themes: "all",
      text: true,
      photo: true,
      music: true,
      video: false,
      customAnimation: false,
      password: false,
      badge: false,
    },
    expiryDays: 90,
    comingSoon: true,
  },
  {
    id: "premium",
    name: "Premium",
    price: 24900,
    features: [
      "1 gift",
      "Everything in Plus",
      "Video message",
      "Custom unwrap animation",
      `Link valid for ${expiryLabel(365)}`,
      "Password protection",
    ],
    limits: {
      gifts: 1,
      themes: "all",
      text: true,
      photo: true,
      music: true,
      video: true,
      customAnimation: true,
      password: true,
      badge: false,
    },
    expiryDays: 365,
    comingSoon: true,
  },
];

export const planFeatures: readonly PlanFeature[] = [
  { key: "text", label: "Text message", minPlan: "free" },
  { key: "themes", label: "All wrap themes", minPlan: "plus" },
  { key: "photo", label: "Photo message", minPlan: "plus" },
  { key: "music", label: "Music", minPlan: "plus" },
  { key: "video", label: "Video message", minPlan: "premium" },
  { key: "customAnimation", label: "Custom unwrap animation", minPlan: "premium" },
  { key: "password", label: "Password protection", minPlan: "premium" },
];

export function getPlan(id: unknown) {
  return typeof id === "string" ? plans.find((p) => p.id === id) : undefined;
}

export function includedThemeIds(plan: Plan): "all" | readonly string[] {
  return plan.limits.themes === "all" ? "all" : (basicThemeIds as readonly string[]);
}

export function planAllowsTheme(plan: Plan, templateId: string) {
  const included = includedThemeIds(plan);
  return included === "all" || included.includes(templateId);
}

export function planForTheme(templateId: string) {
  return plans.find((p) => planAllowsTheme(p, templateId));
}

export function featureAllowed(plan: Plan, key: PlanFeatureKey) {
  if (key === "themes") return plan.limits.themes === "all";
  return plan.limits[key];
}
