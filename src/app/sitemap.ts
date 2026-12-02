import type { MetadataRoute } from "next";
import { routes } from "@/config/pages";
import { siteConfig } from "@/config/site";

const PRIORITY: Partial<Record<keyof typeof routes, number>> = { home: 1, privacidade: 0.3 };

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.entries(routes).map(([key, path]) => ({
    url: `${siteConfig.url}${path}`,
    changeFrequency: key === "privacidade" ? "yearly" : "monthly",
    priority: PRIORITY[key as keyof typeof routes] ?? 0.9,
  }));
}
