export const site = {
  name: "GiftNest",
  tagline: "Unwrapped with love",
  title: "GiftNest – Gifts, unwrapped with love",
  description: "GiftNest – Gifts, unwrapped with love. Hand-cut digital gifts you personalise and send on WhatsApp. Free to start.",
};

const fallbackUrl = "https://giftnest.app";

function isLocal(value: string) {
  return /^https?:\/\/(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(value);
}

function resolveSiteUrl() {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "");
  if (raw && /^https?:\/\//i.test(raw) && !isLocal(raw)) return raw;
  return fallbackUrl;
}

export const siteUrl = resolveSiteUrl();

export function absoluteUrl(path = "/") {
  if (!path) return siteUrl;
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}

export const contactEmail = "hello@giftnest.example";
