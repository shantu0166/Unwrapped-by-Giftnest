import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { themes } from "@/config/themes";

const pages: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/occasions", priority: 0.8 },
  { path: "/occasions/newyear", priority: 0.8 },
  { path: "/pricing", priority: 0.7 },
  { path: "/wrapped", priority: 0.6 },
  { path: "/about", priority: 0.4 },
  { path: "/faq", priority: 0.5 },
  { path: "/contact", priority: 0.4 },
  { path: "/privacy", priority: 0.3 },
  { path: "/terms", priority: 0.3 },
  { path: "/refund-policy", priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();
  const occasionPages = Object.keys(themes)
    .filter((id) => themes[id as keyof typeof themes].live)
    .map((id) => ({ path: `/occasions/${id}`, priority: 0.7 }));
  return [...pages, ...occasionPages].map(({ path, priority }) => ({
    url: absoluteUrl(path),
    lastModified,
    changeFrequency: "weekly",
    priority,
  }));
}
