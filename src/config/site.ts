export const site = {
  name: "Unwrap",
  parent: "GiftNest",
  tagline: "Wrap a little joy. Send it in a link.",
  description: "Unwrap, by GiftNest. Hand-cut digital gifts you personalise and send on WhatsApp. Free to start.",
};

export const contactEmail = "hello@giftnest.example";

export const paymentsOn = false;

export const plans = [
  {
    id: "free",
    label: "Free",
    price: 0,
    features: ["All 6 designs", "Share on WhatsApp", "Made with Unwrap"],
  },
  {
    id: "clean",
    label: "No branding",
    price: 49,
    features: ["All 6 designs", "Share on WhatsApp", "No Unwrap credit"],
  },
] as const;
